import { notFound, redirect } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getJournalArticleBySlug, getJournalArticles } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export function generateStaticParams() {
  return getJournalArticles().map((article) => ({
    locale: "en",
    slug: article.slugs.en,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || locale !== "en") return {};
  const article = getJournalArticleBySlug("en", slug);
  if (!article) return {};
  return pageMetadata({
    locale: "en",
    title: article.title.en,
    description: article.description.en,
    path: `/en/journal/${article.slugs.en}`,
    alternates: {
      en: `/en/journal/${article.slugs.en}`,
      es: `/es/revista/${article.slugs.es}`,
    },
    image: article.image,
  });
}

export default async function JournalArticlePage({
  params,
}: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "es") {
    const article = getJournalArticleBySlug("en", slug);
    redirect(article ? `/es/revista/${article.slugs.es}` : "/es/revista");
  }
  return <ArticlePage locale="en" slug={slug} />;
}
