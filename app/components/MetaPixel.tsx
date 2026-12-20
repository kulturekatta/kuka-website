"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  COOKIE_CONSENT_EVENT,
} from "./CookieBanner";
import { trackMetaPageView } from "../lib/meta-pixel";

export default function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    trackMetaPageView();

    const handleConsentChange = () => {
      trackMetaPageView();
    };

    window.addEventListener(
      COOKIE_CONSENT_EVENT,
      handleConsentChange,
    );

    return () => {
      window.removeEventListener(
        COOKIE_CONSENT_EVENT,
        handleConsentChange,
      );
    };
  }, [pathname]);

  return null;
}
