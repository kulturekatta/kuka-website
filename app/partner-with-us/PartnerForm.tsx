"use client";

import { getInquiryAttributionPayload } from "../lib/campaign-attribution";
import { trackMetaLead } from "../lib/meta-pixel";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  InquiryFieldset,
  inquiryCheckboxClass,
  inquiryGridClass,
  inquiryInputClass,
  inquiryLabelClass,
  inquiryPanelClass,
} from "../components/InquiryFormLayout";

const categories = [
  "Artist/maker/facilitator",
  "Venue",
  "Institution/community",
  "Brand/sponsor",
  "Storyteller/creator",
  "Other",
];

const interests = [
  "Facilitate",
  "Provide a space",
  "Co-create a program",
  "Sponsor/fund",
  "Showcase or sell work",
  "Content/storytelling",
  "Reach new audiences",
  "Long-term partnership",
  "Other",
];

export default function PartnerForm() {
  const startedAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const get = (name: string) => String(fd.get(name) ?? "").trim();
    setStatus("sending"); setMessage("");
    try {
      const response = await fetch("/api/partner-with-us", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getInquiryAttributionPayload(),
          fullName: get("fullName"), email: get("email"), phone: get("phone"),
          city: get("city"), organization: get("organization"),
          partnerType: get("partnerType"), interests: fd.getAll("interests").map(String),
          portfolioLink: get("portfolioLink"), message: get("message"),
          consent: fd.get("consent") === "on", formGuard: get("formGuard"),
          startedAt: startedAt.current, sourcePage: "/partner-with-us",
        }),
      });
      const result: { success?: boolean; message?: string } = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to submit your inquiry.");
      trackMetaLead({
        formId: "partner-with-us",
        contentName: "Partner Inquiry",
        contentCategory: "Website Inquiry",
      });
      setStatus("success"); setMessage("Thank you for introducing yourself. We’ve received your inquiry.");
      form.reset(); startedAt.current = Date.now();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again later.");
    }
  }

  return (
    <form onSubmit={submit} className={inquiryPanelClass} aria-labelledby="partner-enquiry-heading">
      <div className="space-y-8">
        <InquiryFieldset icon="👤" title="Your contact details">
          <div className={inquiryGridClass}>
            <label className={inquiryLabelClass}>
              Name *<input className={inquiryInputClass} name="fullName" maxLength={100} autoComplete="name" required />
            </label>
            <label className={inquiryLabelClass}>
              Email *<input className={inquiryInputClass} type="email" name="email" maxLength={160} autoComplete="email" required />
            </label>
            <label className={inquiryLabelClass}>
              City / location *<input className={inquiryInputClass} name="city" maxLength={120} required />
            </label>
            <label className={inquiryLabelClass}>
              Phone / WhatsApp<input className={inquiryInputClass} name="phone" type="tel" maxLength={40} autoComplete="tel" />
            </label>
          </div>
        </InquiryFieldset>

        <InquiryFieldset icon="🤝" title="About your collaboration">
          <div className={inquiryGridClass}>
            <label className={inquiryLabelClass}>
              Your organization / practice<input className={inquiryInputClass} name="organization" maxLength={120} />
            </label>
            <label className={inquiryLabelClass}>
              Which best describes you? *
              <select className={inquiryInputClass} name="partnerType" defaultValue="" required>
                <option value="" disabled>Select one</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
          </div>
          <fieldset className="mt-6 min-w-0">
            <legend className={inquiryLabelClass}>Interested in (select all that apply)</legend>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {interests.map((interest) => (
                <label key={interest} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-black/10 bg-[var(--kk-background)] px-4 py-3">
                  <input className={inquiryCheckboxClass} type="checkbox" name="interests" value={interest} />
                  <span>{interest}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className={`${inquiryLabelClass} mt-6`}>
            Portfolio, website or social profile (optional)
            <input className={inquiryInputClass} name="portfolioLink" type="url" maxLength={500} placeholder="https://" />
          </label>
          <label className={`${inquiryLabelClass} mt-6`}>
            Tell us about your idea (optional)
            <textarea
              className={`${inquiryInputClass} resize-y`}
              name="message"
              rows={3}
              maxLength={1800}
              placeholder="Have something specific in mind? Tell us about it. If you’re just exploring possibilities, that’s fine too."
            />
          </label>
        </InquiryFieldset>

        <InquiryFieldset icon="🛡️" title="Privacy and consent">
          <label className="flex cursor-pointer items-start gap-3 text-base leading-7 text-black/65">
            <input className={inquiryCheckboxClass} type="checkbox" name="consent" required />
            <span>
              I agree to KultureKatta using these details to respond to my inquiry, as described in the{" "}
              <Link className="font-semibold underline underline-offset-4 hover:text-[var(--kk-accent)]" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>. *
            </span>
          </label>
        </InquiryFieldset>
      </div>

      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>Leave this empty<input name="formGuard" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={status === "sending"} className="kk-button-dark mt-6 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send collaboration inquiry"}
      </button>

      {message && <p role={status === "error" ? "alert" : "status"} className={`mt-4 text-sm ${status === "error" ? "text-red-700" : "text-green-800"}`}>{message}</p>}
    </form>
  );
}
