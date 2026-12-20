"use client";

import { getInquiryAttributionPayload } from "../lib/campaign-attribution";
import { trackMetaLead } from "../lib/meta-pixel";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  InquiryFieldset,
  inquiryCheckboxClass,
  inquiryGridClass,
  inquiryInputClass,
  inquiryLabelClass,
  inquiryPanelClass,
} from "../components/InquiryFormLayout";
import IconLead from "../components/IconLead";

const experienceTypes = [
  "Art, craft or creative workshop", "Food and drink", "Music or performing arts",
  "Walk, trail or exploration", "Wellness and mindful experiences",
  "Games, stories or conversation", "A combination of experiences", "Help me choose", "Something custom",
];
const venueOptions = ["At my location", "Please suggest a venue", "Outdoors", "Not sure yet"];
type Status = "idle" | "submitting" | "success" | "error";

export default function PrivateExperiencesForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const startedAt = useRef(0);
  const submitting = useRef(false);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    submitting.current = true;
    setStatus("submitting"); setFeedback("");
    try {
      const response = await fetch("/api/private-experiences", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getInquiryAttributionPayload(),
          fullName: value("fullName"), email: value("email"), phone: value("phone"),
          city: value("city"), experienceType: value("experienceType"), occasion: value("occasion"),
          preferredDate: value("preferredDate"), participants: value("participants"),
          venuePreference: value("venuePreference"), budget: value("budget"),
          message: value("message"), consent: data.get("consent") === "on",
          formGuard: value("formGuard"), startedAt: startedAt.current,
          sourcePage: "/private-experiences",
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your inquiry.");
      form.reset(); startedAt.current = Date.now();
      trackMetaLead({
        formId: "private-experiences",
        contentName: "Private Experience Inquiry",
        contentCategory: "Website Inquiry",
      });
      setStatus("success"); setFeedback("Thank you! Your inquiry has been sent. Please check your email for a confirmation.");
    } catch (error) {
      setStatus("error"); setFeedback(error instanceof Error ? error.message : "Please try again.");
    } finally { submitting.current = false; }
  }

  return (
    <section id="private-enquiry" className="kk-section-cream kk-section-padding scroll-mt-24" aria-labelledby="private-enquiry-heading">
      <div className="kk-container">
        <div className="mx-auto max-w-5xl text-left">
          <IconLead icon="✉️" label="Private experience inquiry" size="page" />
          <p className="kk-section-label">Plan With Us</p>
          <h2 id="private-enquiry-heading" className="kk-section-heading mt-3">Tell us what you have in mind.</h2>
          <p className="kk-body-large mt-5 max-w-2xl">You don&apos;t need a fully formed plan. Share a few details and we will help you shape the rest.</p>
        </div>
        <form onSubmit={submit} className={inquiryPanelClass} aria-label="Private experiences inquiry form">
          <p className="kk-card-body mb-7">Fields marked * are required. All others are optional.</p>
          <div className="space-y-8">
            <InquiryFieldset icon="👤" title="Your contact details">
              <div className={inquiryGridClass}>
                <label className={inquiryLabelClass}>
                  Full name *<input name="fullName" className={inquiryInputClass} maxLength={100} autoComplete="name" required />
                </label>
                <label className={inquiryLabelClass}>
                  Email *<input type="email" name="email" className={inquiryInputClass} maxLength={160} autoComplete="email" required />
                </label>
                <label className={inquiryLabelClass}>
                  Phone / WhatsApp<input type="tel" name="phone" className={inquiryInputClass} maxLength={40} autoComplete="tel" />
                </label>
              </div>
            </InquiryFieldset>

            <InquiryFieldset icon="🗓️" title="Your experience">
              <div className={inquiryGridClass}>
                <label className={inquiryLabelClass}>
                  City / location *<input name="city" className={inquiryInputClass} maxLength={120} required />
                </label>
                <label className={inquiryLabelClass}>
                  Type of experience *
                  <select name="experienceType" defaultValue="" className={inquiryInputClass} required>
                    <option value="" disabled>Select an experience</option>
                    {experienceTypes.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
                <label className={inquiryLabelClass}>
                  Occasion / purpose
                  <input name="occasion" className={inquiryInputClass} maxLength={160} placeholder="Birthday, family gathering, just because…" />
                </label>
                <label className={inquiryLabelClass}>
                  Preferred date (if known)<input name="preferredDate" className={inquiryInputClass} type="date" />
                </label>
                <label className={inquiryLabelClass}>
                  Approximate number of participants
                  <input name="participants" className={inquiryInputClass} type="number" min={1} max={10000} placeholder="For example, 12" />
                </label>
                <label className={inquiryLabelClass}>
                  Venue preference (if known)
                  <select name="venuePreference" defaultValue="" className={inquiryInputClass}>
                    <option value="">Select if known</option>
                    {venueOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
                <label className={inquiryLabelClass}>
                  Approximate total budget (₹)
                  <input name="budget" className={inquiryInputClass} maxLength={100} placeholder="Optional — total budget or range" />
                </label>
              </div>
              <label className={`${inquiryLabelClass} mt-6`}>
                Anything else we should know?
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1800}
                  className={`${inquiryInputClass} resize-y`}
                  placeholder="Your ideas, group preferences, accessibility needs, anything helpful…"
                />
              </label>
            </InquiryFieldset>

            <InquiryFieldset icon="🛡️" title="Privacy and consent">
              <label className="flex cursor-pointer items-start gap-3 text-base leading-7 text-black/65">
                <input type="checkbox" name="consent" required className={inquiryCheckboxClass} />
                <span>
                  I agree to KultureKatta using these details to respond to my inquiry, as described in the{" "}
                  <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Privacy Policy</Link>. *
                </span>
              </label>
              <p className="mt-3 text-sm leading-6 text-[var(--kk-text-muted)]">
                Experience details and availability are confirmed separately. Read our{" "}
                <Link href="/terms-of-use" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Terms of Use</Link> and{" "}
                <Link href="/disclaimer" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Disclaimer</Link>.
              </p>
            </InquiryFieldset>
          </div>
          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="private-form-guard">Leave empty</label>
            <input id="private-form-guard" name="formGuard" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={status === "submitting"} className="kk-button-dark mt-6 disabled:opacity-60">
            {status === "submitting" ? "Sending inquiry…" : "Send inquiry"}
          </button>
          {feedback && <p tabIndex={-1} role={status === "error" ? "alert" : "status"} aria-live="polite" className={`mt-5 rounded-xl p-4 text-sm ${status === "error" ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"}`}>{feedback}</p>}
          <p className="kk-small-text mt-5">Trouble submitting? Email <a href="mailto:tailored@kulturekatta.com" className="underline">tailored@kulturekatta.com</a>.</p>
        </form>
      </div>
    </section>
  );
}
