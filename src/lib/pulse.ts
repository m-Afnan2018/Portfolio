/**
 * Pulse analytics (self-hosted, https://pulse.dexploit.space). No cookies, no
 * fingerprinting; Do Not Track and `localStorage._pulse_optout = "1"` are respected.
 */
export const pulse = {
  src: process.env.NEXT_PUBLIC_PULSE_SRC ?? "https://pulse.dexploit.space/t.js",
  siteId: process.env.NEXT_PUBLIC_PULSE_SITE_ID ?? "wRHzUA3dln-6",
  /** only production builds report visits */
  enabled: process.env.NODE_ENV === "production",
};

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    pulse?: (cmd: "event", name: string, props?: Props) => void;
  }
}

/** Records a custom event. A no-op until the tracker has loaded (or when disabled). */
export function trackEvent(name: string, props?: Props) {
  if (typeof window !== "undefined") window.pulse?.("event", name, props);
}
