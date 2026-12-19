import type { ReactNode } from "react";
import SemanticIcon from "./SemanticIcon";

export const inquiryPanelClass =
  "mx-auto mt-10 max-w-5xl rounded-[2rem] border border-black/10 bg-white p-5 text-left shadow-[0_24px_70px_rgba(0,0,0,0.07)] sm:p-8 md:mt-14 md:p-10";

export const inquiryGridClass = "grid gap-6 md:grid-cols-2";

export const inquiryLabelClass =
  "block min-w-0 text-base font-semibold leading-7 text-[var(--kk-text)] md:text-[1.05rem]";

export const inquiryInputClass =
  "mt-2 block w-full min-w-0 rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-base text-[var(--kk-text)] outline-none transition placeholder:text-black/40 focus:border-[var(--kk-accent)] focus:ring-2 focus:ring-[var(--kk-accent)]/15";

export const inquiryCheckboxClass =
  "mt-1.5 h-5 w-5 shrink-0 accent-[var(--kk-accent)]";

export function InquiryFieldset({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-black/10 pt-8 first:border-0 first:pt-0">
      <fieldset className="min-w-0">
        <legend className="mb-6 max-w-full">
          <span className="flex items-center gap-4">
            <span className="shrink-0" aria-hidden="true">
              <SemanticIcon icon={icon} label={title} size="card" />
            </span>
            <span className="text-xl font-semibold tracking-[-0.02em] text-[var(--kk-text)] md:text-2xl">
              {title}
            </span>
          </span>
        </legend>
        {children}
      </fieldset>
    </div>
  );
}
