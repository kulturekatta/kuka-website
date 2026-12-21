import { attributionEmailFields } from "@/app/lib/website-attribution-email";
import { NextResponse } from "next/server";
import {
  cleanEmail,
  cleanList,
  cleanText,
  getWebsiteFormRequestFailure,
  hasValidConsent,
  isHoneypotTriggered,
  isRateLimited,
  isSubmissionTooFast,
  isValidEmail,
  logWebsiteFormFailure,
  readWebsiteFormJson,
  sendWebsiteForm,
} from "@/app/lib/website-forms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type OrganizationInquiryBody = {
  inquiryType?: unknown;
  fullName?: unknown;
  designation?: unknown;
  workEmail?: unknown;
  phone?: unknown;
  organizationName?: unknown;
  organizationType?: unknown;
  organizationWebsite?: unknown;
  city?: unknown;
  experienceGoal?: unknown;
  participantCount?: unknown;
  participantProfile?: unknown;
  preferredTimeline?: unknown;
  experienceFormat?: unknown;
  interests?: unknown;
  budget?: unknown;
  details?: unknown;
  referralSource?: unknown;
  consent?: unknown;
  formGuard?: unknown;
  startedAt?: unknown;
  sourcePage?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = await readWebsiteFormJson<OrganizationInquiryBody>(request);

    if (isHoneypotTriggered(body.formGuard)) {
      return NextResponse.json({ success: true, message: "Inquiry received." });
    }

    if (isRateLimited(request, "organization-inquiry")) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions were received. Please wait a few minutes and try again.",
        },
        { status: 429 },
      );
    }

    if (isSubmissionTooFast(body.startedAt)) {
      return NextResponse.json(
        { success: false, message: "Please wait a moment and try again." },
        { status: 400 },
      );
    }

    const inquiryType = cleanText(body.inquiryType, 50);
    const fullName = cleanText(body.fullName, 100);
    const designation = cleanText(body.designation, 120);
    const workEmail = cleanEmail(body.workEmail);
    const phone = cleanText(body.phone, 40);
    const organizationName = cleanText(body.organizationName, 160);
    const organizationType = cleanText(body.organizationType, 120);
    const organizationWebsite = cleanText(body.organizationWebsite, 500);
    const city = cleanText(body.city, 120);
    const experienceGoal = cleanText(body.experienceGoal, 1600);
    const participantCount = cleanText(body.participantCount, 80);
    const participantProfile = cleanText(body.participantProfile, 240);
    const preferredTimeline = cleanText(body.preferredTimeline, 160);
    const experienceFormat = cleanText(body.experienceFormat, 160);
    const interests = cleanList(body.interests);
    const budget = cleanText(body.budget, 120);
    const details = cleanText(body.details, 3500);
    const referralSource = cleanText(body.referralSource, 160);


    if (inquiryType !== "organization") {
      return NextResponse.json(
        { success: false, message: "The inquiry type is invalid." },
        { status: 400 },
      );
    }

    if (
      !fullName ||
      !workEmail ||
      !phone ||
      !organizationName ||
      !organizationType ||
      !city ||
      !participantCount ||
      !(details || experienceGoal)
    ) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!isValidEmail(workEmail)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!hasValidConsent(body.consent)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide consent before submitting the inquiry.",
        },
        { status: 400 },
      );
    }

    const subjectOrganizationName = organizationName
      .replace(/[\r\n]+/g, " ")
      .slice(0, 100);

    await sendWebsiteForm({
      formName: "Organization Inquiry",
      internalSubject: `[KuKa Organizations] New Inquiry — ${subjectOrganizationName}`,
      submitterName: fullName,
      submitterEmail: workEmail,
      acknowledgementMessage:
        "Thank you for contacting KuKa for Organizations. We have received your inquiry and the experience requirements you shared.",
      sourceTag: "organization_form",
      routingEmail: "organizations@kulturekatta.com",
      fields: [
        { label: "Full name", value: fullName },
        { label: "Designation", value: designation },
        { label: "Work email", value: workEmail },
        { label: "Phone / WhatsApp", value: phone },
        { label: "Organization", value: organizationName },
        { label: "Organization type", value: organizationType },
        { label: "Organization website", value: organizationWebsite },
        { label: "City / location", value: city },
        ...(experienceGoal && details ? [{ label: "Desired outcome", value: experienceGoal }] : []),
        { label: "Participant count", value: participantCount },
        { label: "Participant profile", value: participantProfile },
        { label: "Preferred timeline", value: preferredTimeline },
        { label: "Preferred format", value: experienceFormat },
        { label: "Areas of interest", value: interests },
        { label: "Approximate budget", value: budget },
        { label: "What you are planning", value: details || experienceGoal },
        { label: "Referral source", value: referralSource },
        ...attributionEmailFields(body),
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been sent.",
    });
  } catch (error) {
    const requestFailure = getWebsiteFormRequestFailure(error);
    if (requestFailure) {
      return NextResponse.json(
        { success: false, message: requestFailure.message },
        { status: requestFailure.status },
      );
    }

    logWebsiteFormFailure("organization-inquiry", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Your inquiry could not be sent. Please try again or email organizations@kulturekatta.com.",
      },
      { status: 500 },
    );
  }
}
