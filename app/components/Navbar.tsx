"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Search } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { EmailIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./ContactIcons";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/experiences/upcoming", label: "Upcoming Experiences" },
  { href: "/moods-and-moments", label: "Moods & Moments" },
  { href: "/private-experiences", label: "Private Experiences" },
  { href: "/for-organizations", label: "For Organizations" },
  { href: "/about", label: "About" },
];

const contactLinks = [
  { label: "Call +91 97302 44996", href: "tel:+919730244996", icon: Phone },
  {
    label: "WhatsApp",
    text: "+91 97302 44996",
    href: "https://wa.me/919730244996",
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "Email",
    text: "hey@kulturekatta.com",
    href: "mailto:hey@kulturekatta.com",
    icon: EmailIcon,
  },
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
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const mobileMenuSummaryRef = useRef<HTMLElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const lastMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const previousBodyOverflowRef = useRef<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const lockBodyScroll = () => {
    if (previousBodyOverflowRef.current === null) {
      previousBodyOverflowRef.current = document.body.style.overflow;
    }

    document.body.style.overflow = "hidden";
  };

  const unlockBodyScroll = () => {
    if (previousBodyOverflowRef.current === null) {
      return;
    }

    document.body.style.overflow = previousBodyOverflowRef.current;
    previousBodyOverflowRef.current = null;
  };

  const closeMobileMenu = (restoreFocus = false) => {
    if (!mobileMenuRef.current) {
      return;
    }

    mobileMenuRef.current.open = false;
    setIsMobileMenuOpen(false);
    unlockBodyScroll();

    if (restoreFocus) {
      mobileMenuSummaryRef.current?.focus();
    }
  };

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const details = mobileMenuRef.current;

      if (!details?.open) {
        return;
      }

      const target = event.target;

      if (target instanceof Node && details.contains(target)) {
        return;
      }

      // Prevent links/buttons behind the open mobile menu from activating.
      event.preventDefault();
      event.stopPropagation();

      details.open = false;
      setIsMobileMenuOpen(false);

      if (previousBodyOverflowRef.current !== null) {
        document.body.style.overflow = previousBodyOverflowRef.current;
        previousBodyOverflowRef.current = null;
      }

      mobileMenuSummaryRef.current?.focus();
    };

    document.addEventListener("click", handleDocumentClick, true);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);

      if (previousBodyOverflowRef.current !== null) {
        document.body.style.overflow = previousBodyOverflowRef.current;
        previousBodyOverflowRef.current = null;
      }
    };
  }, []);

  const handleMobileMenuToggle = () => {
    const details = mobileMenuRef.current;

    if (!details) {
      return;
    }

    if (!details.open) {
      setIsMobileMenuOpen(false);
      unlockBodyScroll();
      return;
    }

    setIsMobileMenuOpen(true);
    lockBodyScroll();

    window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });
  };

  const handleMobileMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!mobileMenuRef.current?.open) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeMobileMenu(true);
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const firstLink = firstMobileLinkRef.current;
    const lastLink = lastMobileLinkRef.current;

    if (!firstLink || !lastLink) {
      return;
    }

    if (event.shiftKey && document.activeElement === firstLink) {
      event.preventDefault();
      lastLink.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === lastLink) {
      event.preventDefault();
      firstLink.focus();
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <div
            role="group"
            aria-label="Contact and social links"
            className={styles.contactDetails}
          >
            {contactLinks.map(({ label, text, href, icon: Icon, external }) => (
              <a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={text ? `${label} ${text}` : label}
                title={label}
              >
                <Icon aria-hidden="true" />
                {text && <span className={styles.contactText}>{text}</span>}
              </a>
            ))}
          </div>

          <form
            action="/search"
            role="search"
            className={styles.searchForm}
          >
            <label htmlFor="site-search" className={styles.searchFieldLabel}>
              <Search size={16} aria-hidden="true" />
              <span className={styles.srOnly}>Search KultureKatta</span>
            </label>

            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="Search workshops, walks, music..."
            />

            <button type="submit">Search</button>
          </form>
        </div>
      </div>

      {/* MAIN NAVIGATION ROW */}
      <div className={styles.headerInner}>
        <Link
          href="/"
          aria-label="KultureKatta home"
          className={styles.logoLink}
          onClick={() => closeMobileMenu()}
        >
          <Image
            src="/logo.png"
            alt="KultureKatta"
            width={140}
            height={40}
            className={styles.logo}
            priority
          />
        </Link>

        <form
          action="/search"
          role="search"
          className={styles.mobileSearchForm}
        >
          <label htmlFor="mobile-site-search" className={styles.searchFieldLabel}>
            <Search size={16} aria-hidden="true" />
            <span className={styles.srOnly}>Search KultureKatta</span>
          </label>

          <input
            id="mobile-site-search"
            name="q"
            type="search"
            inputMode="search"
            autoComplete="off"
            placeholder="Search"
          />
        </form>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Primary navigation"
          className={styles.desktopNavigation}
        >
          {navLinks.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? styles.desktopLinkActive
                    : styles.desktopLink
                }
              >
                {item.label}
              </Link>
            );
          })}

        </nav>

        {/* NATIVE MOBILE MENU */}
        <details
          ref={mobileMenuRef}
          className={styles.mobileMenuDetails}
          onToggle={handleMobileMenuToggle}
          onKeyDown={handleMobileMenuKeyDown}
        >
          <summary
            ref={mobileMenuSummaryRef}
            className={styles.mobileMenuSummary}
            aria-label="Open or close navigation menu"
            aria-controls="mobile-navigation-menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={styles.menuIcon}
              aria-hidden="true"
            >
              ☰
            </span>

            <span
              className={styles.closeIcon}
              aria-hidden="true"
            >
              ×
            </span>
          </summary>

          <div id="mobile-navigation-menu" className={styles.mobileMenu}>
            <nav aria-label="Mobile navigation">
              <ul className={styles.mobileMenuList}>
                {navLinks.map((item, index) => {
                  const active = isActive(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        ref={
                          index === 0
                            ? firstMobileLinkRef
                            : index === navLinks.length - 1
                              ? lastMobileLinkRef
                              : undefined
                        }
                        href={item.href}
                        aria-current={
                          active ? "page" : undefined
                        }
                        className={
                          active
                            ? styles.mobileLinkActive
                            : styles.mobileLink
                        }
                        onClick={() => closeMobileMenu()}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}

              </ul>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
