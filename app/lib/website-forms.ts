import "server-only";

import { createHash } from "node:crypto";
import { Resend } from "resend";

export type WebsiteFormField = {
  label: string;
  value: string | string[];
};

type WebsiteFormSubmission = {
  formName: string;
  internalSubject: string;
  submitterName: string;
  submitterEmail: string;
  acknowledgementMessage: string;
  fields: WebsiteFormField[];
  sourceTag: string;
  routingEmail?: string;
};

type WebsiteFormConfig = {
  apiKey: string;
  recipientEmail: string;
  senderEmail: string;
  publicContactEmail: string;
};

type SendWebsiteFormResult = {
  internalEmailId: string;
  acknowledgementEmailId: string | null;
};

type RateLimitEntry = {
  count: number;
  windowStartedAt: number;
};

type GlobalFormState = typeof globalThis & {
  __kukaFormRateLimits?: Map<string, RateLimitEntry>;
};

type WebsiteFormRequestFailure = {
  status: number;
  message: string;
};

const MAX_WEBSITE_FORM_BODY_BYTES = 32 * 1024;
const SAFE_WEBSITE_FORM_FAILURE_CODES = new Set([
  "FORM_CONFIGURATION_MISSING",
  "FORM_RECIPIENT_INVALID",
  "PUBLIC_CONTACT_INVALID",
  "INTERNAL_EMAIL_FAILED",
]);

class WebsiteFormRequestError extends Error {
  constructor(
    code: string,
    readonly status: number,
    readonly clientMessage: string,
  ) {
    super(code);
    this.name = "WebsiteFormRequestError";
  }
}

const globalFormState = globalThis as GlobalFormState;

function requestError(
  code: string,
  status: number,
  clientMessage: string,
): WebsiteFormRequestError {
  return new WebsiteFormRequestError(code, status, clientMessage);
}

export async function readWebsiteFormJson<T extends object>(
  request: Request,
  maxBytes = MAX_WEBSITE_FORM_BODY_BYTES,
): Promise<T> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/(?:[a-z0-9.+-]+\+)?json(?:\s*;|$)/i.test(contentType)) {
    throw requestError(
      "UNSUPPORTED_CONTENT_TYPE",
      415,
      "Invalid submission format.",
    );
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength) {
    const length = Number(declaredLength);
    if (!Number.isSafeInteger(length) || length < 0) {
      throw requestError("INVALID_CONTENT_LENGTH", 400, "Invalid submission data.");
    }
    if (length > maxBytes) {
      throw requestError("REQUEST_BODY_TOO_LARGE", 413, "Submission is too large.");
    }
  }

  if (!request.body) {
    throw requestError("EMPTY_REQUEST_BODY", 400, "Invalid submission data.");
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let receivedBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    receivedBytes += value.byteLength;
    if (receivedBytes > maxBytes) {
      await reader.cancel();
      throw requestError("REQUEST_BODY_TOO_LARGE", 413, "Submission is too large.");
    }

    body += decoder.decode(value, { stream: true });
  }
  body += decoder.decode();

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw requestError("INVALID_JSON", 400, "Invalid submission data.");
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw requestError("INVALID_JSON_OBJECT", 400, "Invalid submission data.");
  }

  return parsed as T;
}

export function getWebsiteFormRequestFailure(
  error: unknown,
): WebsiteFormRequestFailure | null {
  if (!(error instanceof WebsiteFormRequestError)) {
    return null;
  }

  return {
    status: error.status,
    message: error.clientMessage,
  };
}

export function logWebsiteFormFailure(scope: string, error: unknown): void {
  const code =
    error instanceof Error && SAFE_WEBSITE_FORM_FAILURE_CODES.has(error.message)
      ? error.message
      : "UNEXPECTED_ERROR";

  console.error(`[${scope}] Submission failed`, { code });
}

function getSafeProviderFailure(error: unknown) {
  if (!error || typeof error !== "object") {
    return { statusCode: null };
  }

  const candidate = error as { statusCode?: unknown };
  const statusCode =
    typeof candidate.statusCode === "number" && Number.isInteger(candidate.statusCode)
      ? candidate.statusCode
      : null;

  return { statusCode };
}

export function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/\0/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function cleanEmail(value: unknown): string {
  return cleanText(value, 160).toLowerCase();
}

export function cleanList(value: unknown, maxItems = 20): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => cleanText(item, 160))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function hasValidConsent(value: unknown): boolean {
  return value === true;
}

export function isHoneypotTriggered(value: unknown): boolean {
  return Boolean(cleanText(value, 250));
}


export function isRateLimited(
  request: Request,
  bucket: string,
  limit = 8,
  windowMs = 10 * 60 * 1000,
): boolean {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0];
  const realIp = request.headers.get("x-real-ip");
  const clientIdentifier = cleanText(forwardedFor || realIp, 120);

  if (!clientIdentifier) {
    return false;
  }

  if (!globalFormState.__kukaFormRateLimits) {
    globalFormState.__kukaFormRateLimits = new Map<string, RateLimitEntry>();
  }

  const now = Date.now();
  const key = createHash("sha256")
    .update(`${bucket}|${clientIdentifier}`)
    .digest("hex");
  const current = globalFormState.__kukaFormRateLimits.get(key);

  if (!current || now - current.windowStartedAt > windowMs) {
    globalFormState.__kukaFormRateLimits.set(key, {
      count: 1,
      windowStartedAt: now,
    });
    return false;
  }

  current.count += 1;
  globalFormState.__kukaFormRateLimits.set(key, current);
  return current.count > limit;
}

export function isSubmissionTooFast(value: unknown): boolean {
  const startedAt = Number(value);

  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return false;
  }

  return Date.now() - startedAt < 1_000;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeFieldValue(value: string | string[]): string {
  if (Array.isArray(value)) {
    return value.length > 0 ? value.join(", ") : "Not provided";
  }

  return value || "Not provided";
}

function emailRow(field: WebsiteFormField): string {
  const value = normalizeFieldValue(field.value);

  return `
    <tr>
      <td
        style="
          width: 34%;
          padding: 11px 14px;
          border-bottom: 1px solid #ece7df;
          vertical-align: top;
          font-size: 13px;
          font-weight: 700;
          color: #4b4038;
        "
      >
        ${escapeHtml(field.label)}
      </td>
      <td
        style="
          padding: 11px 14px;
          border-bottom: 1px solid #ece7df;
          vertical-align: top;
          font-size: 14px;
          line-height: 1.6;
          color: #201d1b;
          white-space: pre-wrap;
        "
      >
        ${escapeHtml(value)}
      </td>
    </tr>
  `;
}

function getConfig(): WebsiteFormConfig {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const recipientEmail =
    process.env.WEBSITE_FORMS_TO_EMAIL?.trim() ||
    process.env.ORGANIZATION_INQUIRY_TO_EMAIL?.trim() ||
    "";
  const senderEmail =
    process.env.WEBSITE_FORMS_FROM_EMAIL?.trim() ||
    process.env.ORGANIZATION_INQUIRY_FROM_EMAIL?.trim() ||
    "";
  const publicContactEmail =
    process.env.PUBLIC_CONTACT_EMAIL?.trim() ||
    "hey@kulturekatta.com";

  if (!apiKey || !recipientEmail || !senderEmail) {
    throw new Error("FORM_CONFIGURATION_MISSING");
  }

  if (!isValidEmail(recipientEmail)) {
    throw new Error("FORM_RECIPIENT_INVALID");
  }

  if (!isValidEmail(publicContactEmail)) {
    throw new Error("PUBLIC_CONTACT_INVALID");
  }

  return {
    apiKey,
    recipientEmail,
    senderEmail,
    publicContactEmail,
  };
}

// A route may supply its own submission page and the attribution helper may
// add it again. Keep the first non-empty occurrence in internal notifications.
function getInternalEmailFields(submission: WebsiteFormSubmission): WebsiteFormField[] {
  const seen = new Set<string>();
  return submission.fields.filter((field) => {
    const key = field.label.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildInternalEmailHtml(
  submission: WebsiteFormSubmission,
  submittedAt: string,
): string {
  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${escapeHtml(submission.formName)}</title>
      </head>
      <body style="margin:0;padding:0;background:#f7f3ed;font-family:Arial,Helvetica,sans-serif;color:#201d1b;">
        <div style="padding:30px 14px;">
          <div style="max-width:760px;margin:0 auto;overflow:hidden;border:1px solid #e4ddd4;border-radius:22px;background:#ffffff;">
            <div style="padding:28px 28px 24px;background:#201d1b;color:#ffffff;">
              <div style="margin-bottom:8px;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;opacity:0.72;">
                KultureKatta website
              </div>
              <h1 style="margin:0;font-size:28px;line-height:1.2;">
                ${escapeHtml(submission.formName)}
              </h1>
              <p style="margin:10px 0 0;font-size:14px;line-height:1.6;opacity:0.8;">
                Submitted by ${escapeHtml(submission.submitterName)}
              </p>
            </div>
            <div style="padding:26px 22px 30px;">
              <div style="margin-bottom:22px;padding:15px 17px;border-radius:14px;background:#f7f3ed;font-size:13px;line-height:1.6;color:#4b4038;">
                Submitted on ${escapeHtml(submittedAt)}
              </div>
              <table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #ece7df;">
                ${getInternalEmailFields(submission).map(emailRow).join("")}
              </table>
              <p style="margin:28px 0 0;font-size:12px;line-height:1.6;color:#746a62;">
                Reply directly to this email to contact ${escapeHtml(submission.submitterName)} at ${escapeHtml(submission.submitterEmail)}.
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

function buildInternalEmailText(
  submission: WebsiteFormSubmission,
  submittedAt: string,
): string {
  const rows = getInternalEmailFields(submission)
    .map(
      (field) =>
        `${field.label}: ${normalizeFieldValue(field.value)}`,
    )
    .join("\n\n");

  return `${submission.formName.toUpperCase()}
KultureKatta Website

Submitted: ${submittedAt}

${rows}`;
}

function hasFieldValue(field: WebsiteFormField): boolean {
  if (Array.isArray(field.value)) {
    return field.value.length > 0;
  }

  return Boolean(field.value.trim());
}

function getAcknowledgementFields(
  submission: WebsiteFormSubmission,
): WebsiteFormField[] {
  // Campaign attribution and routing details belong in the internal email only.
  const internalOnlyLabels = new Set([
    "source page",
    "internal form id",
    "form identifier",
    "submission page",
    "original landing page",
    "original campaign landing page",
    "referring page",
    "referrer",
    "original recorded referrer",
    "first visit",
    "first visit at",
    "campaign attribution first recorded",
    "submission date and time",
    "utm source",
    "utm medium",
    "utm campaign",
    "utm content",
    "utm term",
    "meta click id",
    "fbclid",
  ]);

  return submission.fields.filter((field) => {
    const label = field.label.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
    return !internalOnlyLabels.has(label) && hasFieldValue(field);
  });
}

type AcknowledgementCopy = {
  subject: string;
  heading: string;
};

function getAcknowledgementCopy(
  submission: WebsiteFormSubmission,
): AcknowledgementCopy {
  // Classify by the actual form, not the recipient address: multiple forms
  // can share a mailbox without sharing an email subject.
  const copies: Record<string, AcknowledgementCopy> = {
    upcoming_experience_kirigami: {
      subject: "Kirigami workshop enquiry received | KultureKatta",
      heading: "We received your Kirigami workshop enquiry (not yet a confirmed booking).",
    },
    artist_collaborations: {
      subject: "Artist collaboration introduction received | KultureKatta",
      heading: "We've received your artist collaboration introduction.",
    },
    space_collaborations: {
      subject: "Space collaboration enquiry received | KultureKatta",
      heading: "We've received your space collaboration enquiry.",
    },
    partner_with_us: {
      subject: "Partnership inquiry received | KultureKatta",
      heading: "We've received your partnership inquiry.",
    },
    work_with_us: {
      subject: "Work With KuKa application received | KultureKatta",
      heading: "We've received your Work With KuKa application.",
    },
    organization_form: {
      subject: "Organization experience inquiry received | KultureKatta",
      heading: "We've received your organization inquiry.",
    },
    private_experiences: {
      subject: "Private Experiences inquiry received | KultureKatta",
      heading: "We've received your private experience inquiry.",
    },
    floating_contact: {
      subject: "Quick Website inquiry received | KultureKatta",
      heading: "We've received your quick website inquiry.",
    },
    contact_form: {
      subject: "Contact page inquiry received | KultureKatta",
      heading: "We've received your contact inquiry.",
    },
  };
  return copies[submission.sourceTag] ?? {
    subject: "Website inquiry received | KultureKatta",
    heading: "We've received your inquiry.",
  };
}

function buildAcknowledgementHtml(
  submission: WebsiteFormSubmission,
  contactEmail: string,
  submittedAt: string,
  heading: string,
): string {
  const acknowledgementFields = getAcknowledgementFields(submission);

  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${escapeHtml(heading)}</title>
      </head>
      <body style="margin:0;padding:0;background:#f7f3ed;font-family:Arial,Helvetica,sans-serif;color:#201d1b;">
        <div style="padding:30px 14px;">
          <div style="max-width:680px;margin:0 auto;overflow:hidden;border:1px solid #e4ddd4;border-radius:22px;background:#ffffff;">
            <div style="padding:28px;background:#201d1b;color:#ffffff;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#f6a44c;">
                KultureKatta
              </div>
              <h1 style="margin:10px 0 0;font-size:28px;line-height:1.2;">
                ${escapeHtml(heading)}
              </h1>
            </div>
            <div style="padding:28px;">
              <p style="margin:0;font-size:16px;line-height:1.7;">
                Hello ${escapeHtml(submission.submitterName)},
              </p>
              <p style="margin:18px 0 0;font-size:16px;line-height:1.7;">
                ${escapeHtml(submission.acknowledgementMessage)}
              </p>
              <p style="margin:18px 0 0;font-size:16px;line-height:1.7;">
                We will get back to you using the contact details you provided. If you would like to add anything, simply reply to this email or write to <a href="mailto:${escapeHtml(contactEmail)}" style="color:#7a4a23;text-decoration:underline;">${escapeHtml(contactEmail)}</a>.
              </p>

              <div style="margin:26px 0 14px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7a4a23;">
                Copy of your submission
              </div>
              <div style="margin-bottom:16px;padding:13px 15px;border-radius:12px;background:#f7f3ed;font-size:13px;line-height:1.6;color:#4b4038;">
                Submitted on ${escapeHtml(submittedAt)}
              </div>
              <table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #ece7df;">
                ${acknowledgementFields.map(emailRow).join("")}
              </table>

              <p style="margin:26px 0 0;font-size:15px;line-height:1.7;color:#5f554d;">
                Warmly,<br />
                Team KultureKatta<br />
                <span style="font-size:13px;">Come. Hang. Play. Learn.</span>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

function buildAcknowledgementText(
  submission: WebsiteFormSubmission,
  contactEmail: string,
  submittedAt: string,
): string {
  const submissionCopy = getAcknowledgementFields(submission)
    .map(
      (field) =>
        `${field.label}: ${normalizeFieldValue(field.value)}`,
    )
    .join("\n\n");

  return `Hello ${submission.submitterName},

${submission.acknowledgementMessage}

We will get back to you using the contact details you provided. If you would like to add anything, simply reply to this email or write to ${contactEmail}.

COPY OF YOUR SUBMISSION
Submitted on ${submittedAt}

${submissionCopy}

Warmly,
Team KultureKatta
Come. Hang. Play. Learn.`;
}

export async function sendWebsiteForm(
  submission: WebsiteFormSubmission,
): Promise<SendWebsiteFormResult> {
  const config = getConfig();
  const resend = new Resend(config.apiKey);
  const routingEmail = submission.routingEmail?.trim() || "";
  if (routingEmail && !isValidEmail(routingEmail)) {
    throw new Error("FORM_RECIPIENT_INVALID");
  }
  const contactEmail = routingEmail || config.publicContactEmail;
  const acknowledgementCopy = getAcknowledgementCopy(submission);
  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const internalResult = await resend.emails.send({
    from: config.senderEmail,
    to: routingEmail
      ? [routingEmail]
      : [...new Set([config.recipientEmail, config.publicContactEmail])],
    replyTo: submission.submitterEmail,
    subject: submission.internalSubject,
    html: buildInternalEmailHtml(submission, submittedAt),
    text: buildInternalEmailText(submission, submittedAt),
    tags: [
      {
        name: "source",
        value: submission.sourceTag,
      },
    ],
  });

  if (internalResult.error || !internalResult.data?.id) {
    console.error("[website-forms] Internal email failed", {
      formName: submission.formName,
      provider: getSafeProviderFailure(internalResult.error),
    });

    throw new Error("INTERNAL_EMAIL_FAILED");
  }

  const acknowledgementResult = await resend.emails.send({
    from: config.senderEmail,
    to: [submission.submitterEmail],
    replyTo: contactEmail,
    subject: acknowledgementCopy.subject,
    html: buildAcknowledgementHtml(
      submission,
      contactEmail,
      submittedAt,
      acknowledgementCopy.heading,
    ),
    text: buildAcknowledgementText(
      submission,
      contactEmail,
      submittedAt,
    ),
    tags: [
      {
        name: "source",
        value: `${submission.sourceTag}_ack`,
      },
    ],
  });

  if (acknowledgementResult.error || !acknowledgementResult.data?.id) {
    console.error("[website-forms] Acknowledgement email failed", {
      formName: submission.formName,
      provider: getSafeProviderFailure(acknowledgementResult.error),
    });
  }

  return {
    internalEmailId: internalResult.data.id,
    acknowledgementEmailId:
      acknowledgementResult.data?.id ?? null,
  };
}
