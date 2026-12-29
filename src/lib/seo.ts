import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, type Locale } from "@/lib/site";

type AlternatePaths = {
  en: string;
  es: string;
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function pageMetadata({
  locale,
  title,
  description,
  path,
  alternates,
  image = "/images/destinations/hero-sacred-valley.jpg",
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  alternates: AlternatePaths;
  image?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const ogLocale = locale === "es" ? "es_PE" : "en_US";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl(alternates.en),
        es: absoluteUrl(alternates.es),
        "x-default": absoluteUrl(alternates.en),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: ogLocale,
      type: "website",
      images: [{ url: absoluteUrl(image), alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
