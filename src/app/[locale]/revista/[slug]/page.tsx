import { notFound, redirect } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getJournalArticleBySlug, getJournalArticles } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export function generateStaticParams() {
  return getJournalArticles().map((article) => ({
    locale: "es",
    slug: article.slugs.es,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/revista/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || locale !== "es") return {};
  const article = getJournalArticleBySlug("es", slug);
  if (!article) return {};
  return pageMetadata({
    locale: "es",
    title: article.title.es,
    description: article.description.es,
    path: `/es/revista/${article.slugs.es}`,
    alternates: {
      en: `/en/journal/${article.slugs.en}`,
      es: `/es/revista/${article.slugs.es}`,
    },
    image: article.image,
  });
}

export default async function RevistaArticlePage({
  params,
}: PageProps<"/[locale]/revista/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") {
    const article = getJournalArticleBySlug("es", slug);
    redirect(article ? `/en/journal/${article.slugs.en}` : "/en/journal");
  }
  return <ArticlePage locale="es" slug={slug} />;
}
