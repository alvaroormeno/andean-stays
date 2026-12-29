import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Directory } from "@/components/directory";
import { JsonLd } from "@/components/json-ld";
import { getRegion, REGIONS } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { isLocale, LOCALES, SITE_URL } from "@/lib/site";
import type { RegionSlug } from "@/lib/types";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    REGIONS.map((region) => ({ locale, region: region.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/peru/[region]">) {
  const { locale, region } = await params;
  if (!isLocale(locale)) return {};
  const record = getRegion(region);
  if (!record) return {};
  const title =
    locale === "es"
      ? `Estancias en ${record.name.es}`
      : `Stays in ${record.name.en}`;
  const description =
    locale === "es"
      ? `Directorio curado de estancias en ${record.name.es}, Perú.`
      : `A curated directory of stays in ${record.name.en}, Peru.`;
  return pageMetadata({
    locale,
    title,
    description,
    path: `/${locale}/peru/${record.slug}`,
    alternates: {
      en: `/en/peru/${record.slug}`,
      es: `/es/peru/${record.slug}`,
    },
  });
}

export default async function RegionPage({
  params,
  searchParams,
}: PageProps<"/[locale]/peru/[region]">) {
  const { locale, region } = await params;
  if (!isLocale(locale)) notFound();
  const record = getRegion(region);
  if (!record) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: record.name[locale],
          url: `${SITE_URL}/${locale}/peru/${record.slug}`,
          inLanguage: locale,
        }}
      />
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
          {locale === "es" ? "Perú" : "Peru"}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">{record.name[locale]}</h1>
      </section>
      <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-8 text-sage">…</div>}>
        <Directory
          locale={locale}
          searchParams={searchParams}
          lockedRegion={record.slug as RegionSlug}
        />
      </Suspense>
    </>
  );
}
