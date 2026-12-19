"use client";

import { EmailIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./ContactIcons";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/kulturekatta",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/kulturekatta/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919730244996",
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:hey@kulturekatta.com",
    icon: EmailIcon,
    external: false,
  },
];

export default function FloatingSocialBar() {
  return (
    <nav
      aria-label="KultureKatta social and contact links"
      className="fixed left-0 top-1/2 z-[70] hidden -translate-y-1/2 flex-col overflow-visible rounded-r-2xl border border-white/10 bg-[var(--kk-text)] px-1.5 py-2 text-white shadow-[0_14px_40px_rgba(0,0,0,0.22)] md:flex"
    >
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="group relative flex h-11 w-11 items-center justify-center rounded-xl text-white/75 transition duration-200 hover:bg-white/10 hover:text-[var(--kk-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kk-accent)]"
          >
            <Icon className="h-5 w-5" />

            <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-[var(--kk-text)] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
