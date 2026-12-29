import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { LegacyPeruRedirect } from "@/components/legacy-peru-redirect";
import { PhotoCreditLine } from "@/components/photo-credit";
import { StayImage } from "@/components/stay-image";
import { getStays, REGIONS } from "@/lib/data";
import { hotelCountLabel, REGION_GUIDE, t } from "@/lib/i18n";
import { PHOTOS, REGION_PHOTOS } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { isLocale, SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/peru">) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    title: t("regionsMetaTitle", locale),
    description: t("regionsMetaDescription", locale),
    path: `/${locale}/peru`,
    alternates: { en: "/en/peru", es: "/es/peru" },
    image: PHOTOS.barranco.src,
  });
}

export default async function PeruPage({
  params,
  searchParams,
}: PageProps<"/[locale]/peru">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const stays = getStays("peru");

  return (
    <>
      <Suspense fallback={null}>
        <LegacyPeruRedirect locale={locale} searchParams={searchParams} />
      </Suspense>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t("regionsTitle", locale),
          description: t("regionsMetaDescription", locale),
          url: `${SITE_URL}/${locale}/peru`,
          inLanguage: locale,
        }}
      />
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
          {t("regionsEyebrow", locale)}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium leading-tight md:text-5xl">
          {t("regionsTitle", locale)}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-sage">
          {t("regionsIntro", locale)}
        </p>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:gap-10">
        {REGIONS.map((region) => {
          const photo =
            region.slug === "lima" ? PHOTOS.barranco : REGION_PHOTOS[region.slug];
          const guide = REGION_GUIDE[region.slug];
          const count = stays.filter((stay) => stay.region === region.slug).length;
          const href = `/${locale}/peru/${region.slug}`;

          return (
            <article
              key={region.slug}
              className="rounded-2xl border border-line bg-cream"
            >
              <Link
                href={href}
                className="group grid grid-cols-1 rounded-t-2xl no-underline md:rounded-tl-2xl md:rounded-tr-2xl md:rounded-br-none md:rounded-bl-none md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
              >
                <StayImage
                  src={photo.src}
                  alt={photo.alt[locale]}
                  className="aspect-[4/3] w-full rounded-t-2xl object-cover md:aspect-auto md:h-full md:min-h-[340px] md:rounded-none md:rounded-tl-2xl"
                />
                <div className="flex flex-col justify-center px-5 py-6 md:px-8 md:py-10">
                  <h2 className="font-serif text-3xl font-medium text-charcoal md:text-4xl">
                    {region.name[locale]}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-charcoal">
                    {guide.body[locale]}
                  </p>
                  <p className="mt-4 text-sm leading-6">
                    <span className="font-medium text-terracotta">
                      {t("goodFor", locale)}
                    </span>
                    <span className="text-charcoal"> {guide.goodFor[locale]}</span>
                  </p>
                  <p className="mt-4 text-sm text-sage">
                    {hotelCountLabel(count, locale)}
                  </p>
                  <p className="mt-4 text-sm text-terracotta underline underline-offset-3 group-hover:text-charcoal">
                    {guide.seeHotels[locale]}
                  </p>
                </div>
              </Link>
              <div className="border-t border-line px-5 py-3 md:px-8">
                <PhotoCreditLine photo={photo} locale={locale} />
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
