import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { StayImage } from "@/components/stay-image";
import { getAffiliateUrl } from "@/lib/affiliates";
import {
  getBudget,
  getNeighborhood,
  getRegion,
  getStay,
  getVibe,
  STAYS,
  stayPath,
} from "@/lib/data";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale, LOCALES, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    STAYS.map((stay) => ({
      locale,
      region: stay.region,
      slug: stay.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/peru/[region]/stays/[slug]">) {
  const { locale, region, slug } = await params;
  if (!isLocale(locale)) return {};
  const stay = getStay("peru", region, slug);
  if (!stay) return {};
  const description = stay.why[locale];
  return pageMetadata({
    locale,
    title: stay.name,
    description,
    path: stayPath(locale, stay),
    alternates: {
      en: stayPath("en", stay),
      es: stayPath("es", stay),
    },
    image: stay.image,
  });
}

export default async function StayPage({
  params,
}: PageProps<"/[locale]/peru/[region]/stays/[slug]">) {
  const { locale, region, slug } = await params;
  if (!isLocale(locale)) notFound();
  const stay = getStay("peru", region, slug);
  if (!stay) notFound();

  const regionRecord = getRegion(stay.region);
  const neighborhood = getNeighborhood(stay.neighborhood);
  const budget = getBudget(stay.budget);
  const affiliateUrl = getAffiliateUrl(stay.slug);

  return (
    <article className="mx-auto max-w-6xl px-5 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: stay.name,
          description: stay.why[locale],
          url: `${SITE_URL}${stayPath(locale, stay)}`,
          image: `${SITE_URL}${stay.image}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: neighborhood?.name.en,
            addressRegion: regionRecord?.name.en,
            addressCountry: "PE",
          },
        }}
      />
      <p className="text-sm text-sage">
        <Link href={`/${locale}/peru/${stay.region}`} className="text-sage">
          {regionRecord?.name[locale]}
        </Link>
        {" · "}
        {neighborhood?.name[locale]}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium">{stay.name}</h1>
      <p className="mt-2 text-terracotta">
        {budget?.tier} {budget?.name[locale]}
        <span className="text-sage"> · {budget?.range[locale]}</span>
      </p>
      <p className="mt-1 text-sm text-sage">{t("budgetNote", locale)}</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-cream">
        <StayImage
          src={stay.image}
          alt={
            locale === "es"
              ? `Marcador visual de ${stay.name}, no es una fotografía del hotel`
              : `Placeholder image for ${stay.name}, not a photograph of the hotel`
          }
          className="aspect-[16/8] w-full object-cover"
          priority
        />
        <div className="grid gap-8 p-6 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="text-xs uppercase tracking-[0.12em] text-sage">
              {t("why", locale)}
            </h2>
            <p className="mt-2 text-lg leading-8">{stay.why[locale]}</p>
            <h2 className="mt-8 text-xs uppercase tracking-[0.12em] text-sage">
              {t("goodToKnow", locale)}
            </h2>
            <p className="mt-2 leading-7">{stay.tip[locale]}</p>
          </div>
          <aside className="space-y-4 text-sm">
            <p>
              <span className="block text-xs uppercase tracking-[0.12em] text-sage">
                {t("neighborhood", locale)}
              </span>
              {neighborhood?.name[locale]}
            </p>
            <p>
              <span className="block text-xs uppercase tracking-[0.12em] text-sage">
                {t("budget", locale)}
              </span>
              {budget?.tier} {budget?.name[locale]}
            </p>
            {stay.vibes.length > 0 ? (
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-sage">
                  {t("vibe", locale)}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {stay.vibes.map((vibe) => (
                    <li
                      key={vibe}
                      className="rounded-full border border-line px-2 py-0.5 text-[11px] text-sage"
                    >
                      {getVibe(vibe)?.name[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {affiliateUrl ? (
              <a
                href={affiliateUrl}
                rel="sponsored nofollow"
                className="inline-flex rounded-full bg-terracotta px-4 py-2.5 text-sm text-parchment no-underline"
              >
                {t("checkRates", locale)}
              </a>
            ) : null}
          </aside>
        </div>
      </div>
      <p className="mt-6">
        <Link href={`/${locale}/peru/${stay.region}`} className="text-sm">
          {t("backToDirectory", locale)}
        </Link>
      </p>
    </article>
  );
}
