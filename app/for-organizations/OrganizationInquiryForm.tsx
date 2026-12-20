"use client";

import { getInquiryAttributionPayload } from "../lib/campaign-attribution";
import { trackMetaLead } from "../lib/meta-pixel";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  PHONE_PATTERN,
  useAccessibleFormValidation,
  useFormDraft,
  type FormDraft,
} from "../components/formEnhancements";
import SemanticIcon from "../components/SemanticIcon";

const organizationTypes = [
  "Company or corporate team",
  "Startup or entrepreneur network",
  "School",
  "College or university",
  "NGO",
  "Foundation or trust",
  "Healthcare organization",
  "Cultural institution",
  "Association or professional network",
  "Government or civic body",
  "Housing society or community",
  "Other",
];

const experienceFormats = [
  "A few-hour experience",
  "Half-day program",
  "Full-day program",
  "Multi-day program",
  "Recurring series",
  "Retreat or off-site",
  "Not sure yet",
];

const interestOptions = [
  "Creativity and hands-on making",
  "Team connection and organizational culture",
  "Learning and skill-building",
  "Wellbeing and reflection",
  "Heritage and cultural exploration",
  "Food and sensory experiences",
  "Outdoor experiences",
  "Social impact and volunteering",
  "Entrepreneurship and innovation",
  "Something custom",
];

const budgetRanges = [
  "Under ₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1 lakh",
  "₹1–₹3 lakh",
  "Above ₹3 lakh",
  "Budget not decided",
];

const referralOptions = [
  "Instagram",
  "Google search",
  "LinkedIn",
  "Friend or colleague",
  "Previous KultureKatta experience",
  "Organization or institutional referral",
  "Media or publication",
  "Other",
];

const inputClass =
  "mt-2 w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-base text-[var(--kk-text)] outline-none transition placeholder:text-black/40 focus:border-[var(--kk-accent)] focus:ring-2 focus:ring-[var(--kk-accent)]/15";

const labelClass =
  "block text-base font-semibold leading-7 text-[var(--kk-text)] md:text-[1.05rem]";

const sectionHeadingClass =
  "text-xl font-semibold tracking-[-0.02em] text-[var(--kk-text)] md:text-2xl";

type FormStatus = "idle" | "submitting" | "success" | "error";
const ORGANIZATION_DRAFT_KEY =
  "kuka-organization-inquiry-form-draft-v1";

function mergePlanningDraft(draft: FormDraft): FormDraft {
  const goal = draft.controls.find(({ name }) => name === "experienceGoal")?.value;
  if (!goal) return draft;

  const details = draft.controls.find(({ name }) => name === "details")?.value;
  return {
    controls: [
      ...draft.controls.filter(({ name }) => name !== "details" && name !== "experienceGoal"),
      { name: "details", ordinal: 0, value: [goal, details].filter(Boolean).join("\n\n") },
    ],
  };
}

export default function OrganizationInquiryForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const startedAtRef = useRef(0);
  const successMessageRef = useRef<HTMLParagraphElement>(null);
  const statusMessageRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);
  const { formRef, saveDraft, clearDraft } = useFormDraft(
    ORGANIZATION_DRAFT_KEY,
    true,
    mergePlanningDraft,
  );
  const { handleInvalid, handleValidationInput } =
    useAccessibleFormValidation();

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") {
      successMessageRef.current?.focus();
    }

    if (status === "error") {
      statusMessageRef.current?.focus();
    }
  }, [status, errorMessage]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const selectedInterests = formData
      .getAll("interests")
      .map((item) => String(item));

    const hasConsent = formData.get("consent") === "on";

    if (!hasConsent) {
      setStatus("error");
      setErrorMessage("Please agree to the Privacy Policy before submitting.");
      return;
    }

    const payload = {
      inquiryType: "organization",

      fullName: String(formData.get("fullName") ?? ""),
      designation: String(formData.get("designation") ?? ""),
      workEmail: String(formData.get("workEmail") ?? ""),
      phone: String(formData.get("phone") ?? ""),

      organizationName: String(formData.get("organizationName") ?? ""),
      organizationType: String(formData.get("organizationType") ?? ""),
      organizationWebsite: String(
        formData.get("organizationWebsite") ?? "",
      ),

      city: String(formData.get("city") ?? ""),
      participantCount: String(formData.get("participantCount") ?? ""),
      participantProfile: String(
        formData.get("participantProfile") ?? "",
      ),
      preferredTimeline: String(
        formData.get("preferredTimeline") ?? "",
      ),
      experienceFormat: String(
        formData.get("experienceFormat") ?? "",
      ),

      interests: selectedInterests,
      budget: String(formData.get("budget") ?? ""),
      details: String(formData.get("details") ?? ""),
      referralSource: String(formData.get("referralSource") ?? ""),

      consent: hasConsent,

      // Hidden anti-spam fields.
      formGuard: String(formData.get("formGuard") ?? ""),
      startedAt: startedAtRef.current,
      sourcePage: "/for-organizations#organization-inquiry",
    };

    isSubmittingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/organization-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...payload, ...getInquiryAttributionPayload() }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Your inquiry could not be sent. Please try again.",
        );
      }

      form.reset();
      clearDraft();
      startedAtRef.current = Date.now();
      trackMetaLead({
        formId: "organization-inquiry",
        contentName: "Organization Inquiry",
        contentCategory: "Website Inquiry",
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      isSubmittingRef.current = false;
    }
  }

  return (
    <section
      id="organization-inquiry"
      className="kk-section-light scroll-mt-24 py-16 md:py-24"
    >
      <div className="kk-container">
        {/* FORM INTRODUCTION */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <SemanticIcon
              icon="📝"
              label="Organization inquiry form"
              size="page"
            />
          </div>

          <p className="kk-section-label">Plan with KuKa</p>

          <h2 className="kk-section-heading mt-3">
            Let’s design something for your organization.
          </h2>

          <p className="kk-body-large mx-auto mt-5 max-w-2xl">
            An early idea is enough. Share the essentials below and we will recommend a direction.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_24px_70px_rgba(0,0,0,0.07)] sm:p-8 md:mt-14 md:p-10">
          {status === "success" ? (
            <div
              className="rounded-[1.75rem] border border-green-200 bg-green-50 px-6 py-10 text-center md:px-10"
              role="status"
              aria-live="polite"
            >
              <div
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-sm"
                aria-hidden="true"
              >
                ✓
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-[var(--kk-text)] md:text-3xl">
                Your Inquiry Has Been Received
              </h3>

              <p
                ref={successMessageRef}
                tabIndex={-1}
                className="mx-auto mt-4 max-w-xl text-base leading-7 text-black/65 md:text-lg"
              >
                Thank you for telling us about your organization and
                what you are planning. A confirmation email is on its way,
                and the KultureKatta team will review the requirements.
              </p>

              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setErrorMessage("");
                  startedAtRef.current = Date.now();
                }}
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-[var(--kk-text)] transition hover:-translate-y-0.5 hover:border-black/30 hover:bg-black/[0.03] hover:shadow-md"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              onInvalid={handleInvalid}
              onInput={(event) => {
                handleValidationInput(event);
                saveDraft();
              }}
            >
              <p className="kk-small-text mb-6">Fields marked * are required. All others are optional.</p>

              {/* Hidden inquiry classification */}
              <input
                type="hidden"
                name="inquiryType"
                value="organization"
              />

              {/* Honeypot field — genuine visitors must leave this empty */}
                <div
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="formGuard">
                    Leave this field empty
                  </label>

                  <input
                    id="formGuard"
                    name="formGuard"
                    type="text"
                    defaultValue=""
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-1p-ignore="true"
                    data-lpignore="true"
                    aria-hidden="true"
                  />
                </div>

              {/* ABOUT YOU */}
              <fieldset>
                <div className="flex items-start gap-4">
                  <SemanticIcon icon="👤" label="About you" size="card" />

                  <div>
                    <legend className={sectionHeadingClass}>
                      Your contact details
                    </legend>

                    <p className="mt-1 text-base leading-7 text-black/55">
                      Who should we contact about this inquiry?
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full name <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="designation" className={labelClass}>
                      Role / designation
                    </label>

                    <input
                      id="designation"
                      name="designation"
                      type="text"
                      maxLength={120}
                      autoComplete="organization-title"
                      placeholder="Founder, HR lead, program manager..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="workEmail" className={labelClass}>
                      Work email <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="workEmail"
                      name="workEmail"
                      type="email"
                      inputMode="email"
                      required
                      maxLength={160}
                      autoComplete="email"
                      placeholder="name@organization.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone or WhatsApp number{" "}
                      <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      pattern={PHONE_PATTERN}
                      title="Use 7–20 digits with an optional +, spaces, parentheses, or hyphens."
                      placeholder="+91..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>

              <div className="my-10 border-t border-black/10 md:my-12" />

              {/* ABOUT YOUR ORGANIZATION */}
              <fieldset>
                <div className="flex items-start gap-4">
                  <SemanticIcon
                    icon="📇"
                    label="About your organization"
                    size="card"
                  />

                  <div>
                    <legend className={sectionHeadingClass}>
                      About Your Organization
                    </legend>

                    <p className="mt-1 text-base leading-7 text-black/55">
                      This helps us understand the setting and audience.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="organizationName"
                      className={labelClass}
                    >
                      Organization name{" "}
                      <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="organizationName"
                      name="organizationName"
                      type="text"
                      required
                      maxLength={160}
                      autoComplete="organization"
                      placeholder="Name of your organization"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="organizationType"
                      className={labelClass}
                    >
                      Organization type{" "}
                      <span aria-hidden="true">*</span>
                    </label>

                    <select
                      id="organizationType"
                      name="organizationType"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select organization type
                      </option>

                      {organizationTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="organizationWebsite"
                      className={labelClass}
                    >
                      Organization website
                    </label>

                    <input
                      id="organizationWebsite"
                      name="organizationWebsite"
                      type="url"
                      inputMode="url"
                      maxLength={250}
                      autoComplete="url"
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className={labelClass}>
                      City or location{" "}
                      <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="address-level2"
                      placeholder="Pune, Mumbai, Bengaluru..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>

              <div className="my-10 border-t border-black/10 md:my-12" />

              {/* WHAT ARE YOU PLANNING */}
              <fieldset>
                <div className="flex items-start gap-4">
                  <SemanticIcon
                    icon="🗓️"
                    label="What you are planning"
                    size="card"
                  />

                  <div>
                    <legend className={sectionHeadingClass}>
                      Your experience
                    </legend>

                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="participantCount"
                      className={labelClass}
                    >
                      Approximate participant count{" "}
                      <span aria-hidden="true">*</span>
                    </label>

                    <input
                      id="participantCount"
                      name="participantCount"
                      type="text"
                      required
                      maxLength={60}
                      placeholder="For example: 25–30"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="participantProfile"
                      className={labelClass}
                    >
                      Participant profile / age group
                    </label>

                    <input
                      id="participantProfile"
                      name="participantProfile"
                      type="text"
                      maxLength={180}
                      placeholder="Leadership team, students aged 12–15..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTimeline"
                      className={labelClass}
                    >
                      Preferred date or timeline
                    </label>

                    <input
                      id="preferredTimeline"
                      name="preferredTimeline"
                      type="text"
                      maxLength={120}
                      placeholder="Next quarter or flexible"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="experienceFormat"
                      className={labelClass}
                    >
                      Preferred duration / format
                    </label>

                    <select
                      id="experienceFormat"
                      name="experienceFormat"
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="">
                        Select a format
                      </option>

                      {experienceFormats.map((format) => (
                        <option key={format} value={format}>
                          {format}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              <div className="my-10 border-t border-black/10 md:my-12" />

              {/* AREAS OF INTEREST */}
              <fieldset>
                <legend className="sr-only">
                  Areas of Interest
                </legend>

                <div className="flex items-start gap-4">
                  <SemanticIcon
                    icon="🎯"
                    label="Areas of interest"
                    size="card"
                  />

                  <div>
                    <h3 className={sectionHeadingClass}>
                      Areas of Interest
                    </h3>

                    <p className="mt-1 text-base leading-7 text-black/55">
                      Optional. Select all that apply.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 md:grid-cols-2">
                  {interestOptions.map((interest) => (
                    <label
                      key={interest === "Something custom" ? "Custom / unsure" : interest}
                      className="flex cursor-pointer items-start gap-3 rounded-2xl border border-black/10 bg-[var(--kk-site-bg,#faf8f4)] px-4 py-4 transition hover:border-black/20 hover:bg-white"
                    >
                      <input
                        type="checkbox"
                        name="interests"
                        value={interest}
                        className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--kk-accent)]"
                      />

                      <span className="text-base font-medium leading-7 text-[var(--kk-text)]">
                        {interest}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="my-10 border-t border-black/10 md:my-12" />

              {/* PRACTICAL DETAILS */}
              <fieldset>
                <div className="flex items-start gap-4">
                  <SemanticIcon
                    icon="📋"
                    label="Practical details"
                    size="card"
                  />

                  <div>
                    <legend className={sectionHeadingClass}>
                      Practical Details
                    </legend>

                    <p className="mt-1 text-base leading-7 text-black/55">
                      A broad budget and a little context help us propose
                      something realistic.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="budget" className={labelClass}>
                      Approximate total budget
                    </label>

                    <select
                      id="budget"
                      name="budget"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="">
                        Select a budget range
                      </option>

                      {budgetRanges.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget === "Budget not decided" ? "Not decided yet" : budget}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="referralSource"
                      className={labelClass}
                    >
                      How did you hear about KultureKatta?
                    </label>

                    <select
                      id="referralSource"
                      name="referralSource"
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="">Select an option</option>

                      {referralOptions.map((source) => (
                        <option key={source} value={source}>
                          {source}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="details" className={labelClass}>
                    Tell us what you are planning{" "}
                    <span aria-hidden="true">*</span>
                  </label>

                  <textarea
                    id="details"
                    name="details"
                    required
                    maxLength={3500}
                    rows={6}
                    placeholder="Occasion, desired outcome, ideas, venue or accessibility requirements"
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </fieldset>

              <div className="my-10 border-t border-black/10 md:my-12" />

              {/* CONSENT */}
              <fieldset>
                <legend className="sr-only">Privacy and consent</legend>

                <div className="flex items-start gap-4">
                  <SemanticIcon
                    icon="🛡️"
                    label="Privacy and consent"
                    size="card"
                  />

                  <div>
                    <h3 className={sectionHeadingClass}>Privacy and Consent</h3>
                    <p className="mt-1 text-base leading-7 text-black/55">
                      Please confirm that we may respond to your inquiry.
                    </p>
                  </div>
                </div>

                <label className="mt-7 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--kk-accent)]"
                  />

                  <span className="text-base leading-7 text-black/65">
                    I agree that KultureKatta may use the information
                    submitted here to respond to this inquiry as described in the{" "}
                    <Link
                      href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                      className="font-semibold underline decoration-black/30 underline-offset-2 hover:decoration-black"
                    >
                      Privacy Policy
                    </Link>.{" "}
                    <span aria-hidden="true">*</span>
                  </span>
                </label>
              </fieldset>
              <p className="mt-4 text-sm leading-6 text-black/65">Experience details, pricing and participation arrangements are confirmed separately. See our <Link href="/terms-of-use" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Terms of Use</Link> and <Link href="/disclaimer" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Disclaimer</Link>.</p>

              {/* ERROR MESSAGE */}
              {status === "error" && errorMessage ? (
                <div
                  ref={statusMessageRef}
                  tabIndex={-1}
                  className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-base leading-7 text-red-800"
                  role="alert"
                  aria-live="assertive"
                >
                  {errorMessage}
                </div>
              ) : null}

              <button type="submit" disabled={status === "submitting"} className="kk-button-dark mt-6 disabled:opacity-60">
                {status === "submitting" ? "Sending inquiry…" : "Send inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
