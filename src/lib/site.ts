const PRODUCTION_URL = "https://www.goscript.app";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  // On Vercel, always advertise the stable production domain in canonical/OG URLs
  // rather than the per-deployment VERCEL_URL (which would leak preview URLs).
  if (process.env.VERCEL) return PRODUCTION_URL;

  return (process.env.APP_URL ?? PRODUCTION_URL).replace(/\/$/, "");
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "GoScript";

/** Primary market: United States. Drives lang, hreflang, og:locale and schema. */
export const SITE_LANG = "en-US";
export const SITE_LOCALE = "en_US";
export const SITE_REGION = "United States";
export const SITE_COUNTRY_CODE = "US";

export const SITE_DESCRIPTION =
  "Analyze YouTube channels, extract their script methodology, and write videos built on patterns that actually work.";

export const BLOG_DESCRIPTION =
  "Field notes from the script lab: hooks, retention curves, pattern extraction, and the repeatable workflows behind videos that perform.";
