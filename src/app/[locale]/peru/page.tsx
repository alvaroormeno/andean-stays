import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Directory } from "@/components/directory";
import { JsonLd } from "@/components/json-ld";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale, SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/peru">) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    title: t("peruTitle", locale),
    description: t("peruLead", locale),
    path: `/${locale}/peru`,
    alternates: { en: "/en/peru", es: "/es/peru" },
  });
}

export default async function PeruPage({
  params,
  searchParams,
}: PageProps<"/[locale]/peru">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t("peruTitle", locale),
          url: `${SITE_URL}/${locale}/peru`,
          inLanguage: locale,
        }}
      />
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
          {locale === "es" ? "Perú" : "Peru"}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">{t("peruTitle", locale)}</h1>
        <p className="mt-3 max-w-2xl text-sage">{t("peruLead", locale)}</p>
      </section>
      <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-8 text-sage">…</div>}>
        <Directory locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
