"use client";

import { getInquiryAttributionPayload } from "../lib/campaign-attribution";
import { trackMetaLead } from "../lib/meta-pixel";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  PHONE_PATTERN,
  useAccessibleFormValidation,
} from "../components/formEnhancements";
import SemanticIcon from "../components/SemanticIcon";
import IconLead from "../components/IconLead";
import {
  InquiryFieldset,
  inquiryCheckboxClass,
  inquiryGridClass,
  inquiryInputClass,
  inquiryLabelClass,
  inquiryPanelClass,
} from "../components/InquiryFormLayout";

const contactOptions = [
  { icon: "🏢", title: "Organizations", text: "Plan an experience for your team or institution.", buttonText: "For Organizations", href: "/for-organizations" },
  { icon: "🎉", title: "Private groups", text: "Plan a celebration or shared experience.", buttonText: "Private Experiences", href: "/private-experiences" },
  { icon: "🤝", title: "Collaborators", text: "Share a skill, offer a space or propose a partnership.", buttonText: "Partner With Us", href: "/partner-with-us" },
  { icon: "💬", title: "General questions, feedback or media", text: "Use the form below.", buttonText: "Send an inquiry", href: "#contact-inquiry" },
];

const quickLinks = [
  {
    icon: "✉️",
    title: "Email",
    value: "hey@kulturekatta.com",
    href: "mailto:hey@kulturekatta.com",
  },
  {
    icon: "📱",
    title: "WhatsApp / Call",
    value: "+91 97302 44996",
    href: "tel:+919730244996",
  },
  {
    icon: "📸",
    title: "Instagram",
    value: "@kulturekatta",
    href: "https://www.instagram.com/kulturekatta",
  },
];

type FormStatus = "idle" | "submitting" | "success" | "error";
const CONTACT_DRAFT_KEY = "kuka-contact-form-draft-v1";

const subscribeToClientReady = () => () => {};
const getClientReadySnapshot = () => true;
const getServerReadySnapshot = () => false;

type ContactDraft = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  consent: boolean;
};

export default function ContactPage() {
  const isClientReady = useSyncExternalStore(
    subscribeToClientReady,
    getClientReadySnapshot,
    getServerReadySnapshot,
  );
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const startedAtRef = useRef(0);
  const statusMessageRef = useRef<HTMLParagraphElement>(null);
  const isSubmittingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { handleInvalid, handleValidationInput } =
    useAccessibleFormValidation();

  useEffect(() => {
    startedAtRef.current = Date.now();

    const savedDraft = window.sessionStorage.getItem(CONTACT_DRAFT_KEY);

    if (!savedDraft || !formRef.current) {
      return;
    }

    try {
      const draft = JSON.parse(savedDraft) as Partial<ContactDraft>;
      const form = formRef.current;
      const setValue = (name: keyof Omit<ContactDraft, "consent">) => {
        const control = form.elements.namedItem(name);

        if (
          control instanceof HTMLInputElement ||
          control instanceof HTMLSelectElement ||
          control instanceof HTMLTextAreaElement
        ) {
          control.value = typeof draft[name] === "string" ? draft[name] : "";
          if (control instanceof HTMLSelectElement && control.selectedIndex < 0) control.value = "";
        }
      };

      setValue("name");
      setValue("email");
      setValue("phone");
      setValue("interest");
      setValue("message");

      const consent = form.elements.namedItem("consent");
      if (consent instanceof HTMLInputElement) {
        consent.checked = draft.consent === true;
      }
    } catch {
      window.sessionStorage.removeItem(CONTACT_DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") {
      statusMessageRef.current?.focus();
    }
  }, [status]);

  const saveContactDraft = () => {
    const form = formRef.current;

    if (!form) {
      return;
    }

    const formData = new FormData(form);
    const draft: ContactDraft = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
    };

    window.sessionStorage.setItem(CONTACT_DRAFT_KEY, JSON.stringify(draft));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      formGuard: String(formData.get("formGuard") ?? ""),
      startedAt: startedAtRef.current,
      sourcePage: "/contact",
    };

    isSubmittingRef.current = true;
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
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
      window.sessionStorage.removeItem(CONTACT_DRAFT_KEY);
      startedAtRef.current = Date.now();
      trackMetaLead({
        formId: "general-contact",
        contentName: "General Contact Inquiry",
        contentCategory: "Website Inquiry",
      });
      setStatus("success");
      setStatusMessage(
        "Thank you for getting in touch. We’ve received your inquiry.",
      );
    } catch {
      setStatus("error");
      setStatusMessage("We couldn’t send your inquiry. Please try again or contact us by email or WhatsApp.");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <div className="kk-page-root kk-contact-page kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="💬" label="Contact KultureKatta" size="page" align="center" />
          <h1 className="kk-page-heading mt-6">It all begins with a hello.</h1>
          <p className="kk-body-large mx-auto mt-5 max-w-3xl">A question, a plan, a collaboration or a wonderfully half-formed idea? We’re listening.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919730244996" className="kk-button-dark">WhatsApp us</a>
            <a href="mailto:hey@kulturekatta.com" className="kk-button-dark-outline">Email us</a>
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
            {quickLinks.map(({ icon, title, value, href }) => (
              <div key={title} className="rounded-3xl border border-black/10 bg-white px-4 py-5">
                <div className="flex items-center justify-center gap-2">
                  <SemanticIcon icon={icon} label={title} size="compact" />
                  <p className="font-semibold">{title}</p>
                </div>
                <a href={href} className="kk-link-dark mt-2 inline-block break-words">{value}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">What would you like to talk about?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {contactOptions.map(({ icon, title, text, buttonText, href }) => (
              <article key={title} className="rounded-3xl border border-black/10 bg-white p-6">
                <SemanticIcon icon={icon} label={title} size="card" />
                <h3 className="kk-card-title mt-4">{title}</h3>
                <p className="kk-body mt-2">{text}</p>
                <Link href={href} className="kk-link-dark mt-4 inline-block">{buttonText}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact-inquiry" className="kk-section-light kk-section-padding scroll-mt-24" aria-labelledby="contact-inquiry-heading">
        <div className="kk-container">
          <div className="mx-auto max-w-5xl text-left">
            <IconLead icon="✉️" label="Contact inquiry" size="page" />
            <h2 id="contact-inquiry-heading" className="kk-section-heading mt-3">Tell us what’s on your mind</h2>
            <p className="kk-body-large mt-5 max-w-2xl">A rough idea is perfectly fine. Fields marked * are required.</p>
          </div>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            onInvalid={handleInvalid}
            onInput={(event) => {
              handleValidationInput(event);
              saveContactDraft();
            }}
            className={inquiryPanelClass}
            aria-labelledby="contact-inquiry-heading"
          >
            <div className="space-y-8">
              <InquiryFieldset icon="👤" title="Your contact details">
                <div className={inquiryGridClass}>
                  <div>
                    <label htmlFor="name" className={inquiryLabelClass}>
                      Name <span className="text-[var(--kk-accent)]">*</span>
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      className={inquiryInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={inquiryLabelClass}>
                      Email <span className="text-[var(--kk-accent)]">*</span>
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      className={inquiryInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={inquiryLabelClass}>
                      Phone / WhatsApp
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      pattern={PHONE_PATTERN}
                      title="Use 7–20 digits with an optional +, spaces, parentheses, or hyphens."
                      placeholder="+91 98765 43210"
                      className={inquiryInputClass}
                    />
                  </div>
                </div>
              </InquiryFieldset>

              <InquiryFieldset icon="💬" title="Your inquiry">
                <div className={inquiryGridClass}>
                  <div>
                    <label htmlFor="interest" className={inquiryLabelClass}>
                      Inquiry type{" "}
                      <span className="text-[var(--kk-accent)]">*</span>
                    </label>

                    <select
                      id="interest"
                      name="interest"
                      className={`${inquiryInputClass} cursor-pointer`}
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      <option value="general">General question</option>
                      <option value="booking">Existing booking or event</option>
                      <option value="feedback">Feedback</option>
                      <option value="media">Press/media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="message" className={inquiryLabelClass}>
                      Your message{" "}
                      <span className="text-[var(--kk-accent)]">*</span>
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="What would you like to talk about?"
                      required
                      className={`${inquiryInputClass} resize-y`}
                    />
                  </div>
                </div>
              </InquiryFieldset>

              <InquiryFieldset icon="🛡️" title="Privacy and consent">
                <label className="flex cursor-pointer items-start gap-3 text-base leading-7 text-black/65">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className={inquiryCheckboxClass}
                  />
                  <span>
                    I agree that KultureKatta may use the information submitted
                    here to respond to this inquiry as described in the{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-black/30 underline-offset-2 hover:decoration-black"
                    >
                      Privacy Policy
                    </Link>.{" "}
                    <span className="text-[var(--kk-accent)]" aria-hidden="true">
                      *
                    </span>
                  </span>
                </label>
              </InquiryFieldset>
            </div>
            <div
              className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="contact-form-guard">
                Leave this field empty
              </label>
              <input
                id="contact-form-guard"
                name="formGuard"
                type="text"
                tabIndex={-1}
                autoComplete="new-password"
              />
            </div>

            {statusMessage && (
              <p
                ref={statusMessageRef}
                tabIndex={-1}
                role={status === "error" ? "alert" : "status"}
                aria-live={status === "error" ? "assertive" : "polite"}
                className={`kk-small-text mt-6 rounded-2xl px-5 py-4 font-semibold ${
                  status === "error"
                    ? "border border-red-200 bg-red-50 text-red-800"
                    : "border border-green-200 bg-green-50 text-green-800"
                }`}
              >
                {statusMessage}
              </p>
            )}
            <button type="submit" disabled={!isClientReady || status === "submitting"} className="kk-button-dark mt-6 disabled:opacity-60">
              {status === "submitting" ? "Sending inquiry…" : "Send inquiry"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
