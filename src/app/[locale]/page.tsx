import Link from "next/link";
import { Suspense } from "react";
import { Directory } from "@/components/directory";
import { JsonLd } from "@/components/json-ld";
import { JournalPreview } from "@/components/journal-preview";
import { PhaseTwo } from "@/components/phase-two";
import { StayImage } from "@/components/stay-image";
import { REGIONS } from "@/lib/data";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale, SITE_NAME, SITE_URL } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    title:
      locale === "es"
        ? "Estancias curadas en los Andes"
        : "Curated stays across the Andes",
    description: t("heroLead", locale),
    path: `/${locale}`,
    alternates: { en: "/en", es: "/es" },
    image: "/images/placeholders/hero.svg",
  });
}

export default async function HomePage({
  params,
  searchParams,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          inLanguage: locale,
        }}
      />
      <section className="relative min-h-[420px]">
        <StayImage
          src="/images/placeholders/hero.svg"
          alt={
            locale === "es"
              ? "Marcador editorial de un valle andino al atardecer"
              : "Editorial placeholder of an Andean valley at golden hour"
          }
          className="absolute inset-0 h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(31,29,26,0.18)] to-[rgba(31,29,26,0.62)]" />
        <div className="relative mx-auto flex min-h-[420px] max-w-6xl flex-col justify-end px-5 py-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#F3E6D4]">
            {t("heroKicker", locale)}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-medium leading-tight text-cream md:text-5xl">
            {t("heroTitle", locale)}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-parchment">
            {t("heroLead", locale)}
          </p>
          <div id="regions" className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/${locale}/peru`}
              className="rounded-full bg-parchment px-3 py-2 text-sm text-charcoal no-underline"
            >
              {t("allPeru", locale)}
            </Link>
            {REGIONS.map((region) => (
              <Link
                key={region.slug}
                href={`/${locale}/peru/${region.slug}`}
                className="rounded-full bg-parchment px-3 py-2 text-sm text-charcoal no-underline"
              >
                {region.name[locale]}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-8 text-sage">…</div>}>
        <Directory locale={locale} searchParams={searchParams} />
      </Suspense>
      <JournalPreview locale={locale} />
      <PhaseTwo locale={locale} />
    </>
  );
}
