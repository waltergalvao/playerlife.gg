import type { MetadataRoute } from "next";

import { LANGS, LOCALE_OF } from "@/i18n/locales";
import { PRIVACY_UPDATED, SITE_URL } from "@/lib/site";

/** One page in every language, each entry naming the others. */
function inEveryLang(path: string, lastModified?: string): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LANGS.map((lang) => [LOCALE_OF[lang], `${SITE_URL}/${lang}${path}`]),
  );
  return LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}${path}`,
    lastModified,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...inEveryLang(""), ...inEveryLang("/privacy", PRIVACY_UPDATED)];
}
