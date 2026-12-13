"use client";

import Script from "next/script";
import { useEffect } from "react";
import { profile } from "@/data/profile";
import { pulse, trackEvent } from "@/lib/pulse";

/**
 * Loads the Pulse tracker and records resume downloads from every link to the PDF
 * (hero, contact, mobile nav, IDE tabs, /hr), so no individual button needs wiring.
 */
export function PulseAnalytics() {
  useEffect(() => {
    if (!pulse.enabled) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (new URL(a.href, location.href).pathname === profile.resume) {
        trackEvent("resume_download", { file: profile.resume.slice(1), from: location.pathname });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!pulse.enabled) return null;
  return <Script src={pulse.src} data-site={pulse.siteId} strategy="afterInteractive" />;
}
