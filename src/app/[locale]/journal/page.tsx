import { notFound, redirect } from "next/navigation";
import { JournalPreview } from "@/components/journal-preview";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "en") return {};
  return pageMetadata({
    locale,
    title: t("journal", locale),
    description: t("journalLead", locale),
    path: "/en/journal",
    alternates: { en: "/en/journal", es: "/es/revista" },
    image: "/images/destinations/san-blas-street.jpg",
  });
}

export default async function JournalIndexPage({
  params,
}: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "es") redirect("/es/revista");
  return (
    <div className="pt-6">
      <JournalPreview locale={locale} heading="h1" />
    </div>
  );
}
