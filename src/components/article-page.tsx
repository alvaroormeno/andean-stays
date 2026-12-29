import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PhotoCreditLine } from "@/components/photo-credit";
import { StayCard } from "@/components/stay-card";
import { StayImage } from "@/components/stay-image";
import { getJournalArticleBySlug, getStayBySlug } from "@/lib/data";
import { t } from "@/lib/i18n";
import { loadJournalContent } from "@/lib/journal-content";
import { photoBySrc } from "@/lib/photos";
import { journalBase, SITE_URL, type Locale } from "@/lib/site";

export async function ArticlePage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const article = getJournalArticleBySlug(locale, slug);
  if (!article) notFound();
  const Content = await loadJournalContent(locale, article.id);
  if (!Content) notFound();

  const featured = article.featuredStaySlugs
    .map((staySlug) => getStayBySlug(staySlug))
    .filter((stay) => stay !== undefined);

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title[locale],
          description: article.description[locale],
          inLanguage: locale,
          url: `${SITE_URL}/${locale}/${journalBase(locale)}/${article.slugs[locale]}`,
          image: `${SITE_URL}${article.image}`,
        }}
      />
      <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
        {t("journalKicker", locale)}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium leading-tight">
        {article.title[locale]}
      </h1>
      <p className="mt-3 text-lg text-sage">{article.dek[locale]}</p>
      <StayImage
        src={article.image}
        alt={article.imageAlt[locale]}
        className="mt-6 aspect-[16/8] w-full rounded-2xl object-cover"
      />
      {photoBySrc(article.image) ? (
        <PhotoCreditLine photo={photoBySrc(article.image)!} locale={locale} />
      ) : null}
      <div className="mt-4">
        <Content />
      </div>
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-medium">{t("featuredStays", locale)}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featured.map((stay) => (
            <StayCard key={stay.slug} stay={stay} locale={locale} />
          ))}
        </div>
        <p className="mt-6">
          <Link href={article.directoryPath[locale]} className="text-terracotta">
            {t("openDirectory", locale)}
          </Link>
        </p>
      </section>
    </article>
  );
}
