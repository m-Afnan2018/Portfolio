import Script from "next/script";

/** Google Tag Manager container. Override with NEXT_PUBLIC_GTM_ID; production builds only. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-WNF6BWX6";
const enabled = process.env.NODE_ENV === "production" && /^GTM-[A-Z0-9]+$/.test(GTM_ID);

export function GoogleTagManager() {
  if (!enabled) return null;
  return (
    <>
      {/* dataLayer + gtag() first, so anything pushed before gtm.js loads is kept */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      <Script
        id="gtm"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
