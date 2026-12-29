import Link from "next/link";
import { PhotoCreditLine } from "@/components/photo-credit";
import { StayImage } from "@/components/stay-image";
import { photoBySrc } from "@/lib/photos";
import { getJournalArticles } from "@/lib/data";
import { t } from "@/lib/i18n";
import { journalBase, type Locale } from "@/lib/site";

export function JournalPreview({
  locale,
  heading = "h2",
}: {
  locale: Locale;
  heading?: "h1" | "h2";
}) {
  const articles = getJournalArticles();

  return (
    <section id="journal" className="mx-auto max-w-6xl px-5 py-8">
      <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
        {t("journalKicker", locale)}
      </p>
      {heading === "h1" ? (
        <h1 className="mt-2 font-serif text-3xl font-medium">{t("journalTitle", locale)}</h1>
      ) : (
        <h2 className="mt-2 font-serif text-3xl font-medium">{t("journalTitle", locale)}</h2>
      )}
      <p className="mt-2 max-w-2xl text-sage">{t("journalLead", locale)}</p>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="overflow-hidden rounded-2xl border border-line bg-cream"
          >
            <StayImage
              src={article.image}
              alt={article.imageAlt[locale]}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-4">
              {photoBySrc(article.image) ? (
                <PhotoCreditLine photo={photoBySrc(article.image)!} locale={locale} />
              ) : null}
              <h3 className="font-serif text-xl font-medium leading-snug">
                {article.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-6 text-sage">{article.dek[locale]}</p>
              <Link
                href={`/${locale}/${journalBase(locale)}/${article.slugs[locale]}`}
                className="mt-3 inline-block text-sm text-charcoal"
              >
                {t("read", locale)}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
