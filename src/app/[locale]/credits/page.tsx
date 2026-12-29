import { notFound, redirect } from "next/navigation";
import { CreditsPage } from "@/components/credits-page";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/credits">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "en") return {};
  return pageMetadata({
    locale,
    title: t("photoCredits", locale),
    description: "Sources, photographers, and licenses for destination photographs on Andean Stays.",
    path: "/en/credits",
    alternates: { en: "/en/credits", es: "/es/creditos" },
  });
}

export default async function EnglishCreditsPage({
  params,
}: PageProps<"/[locale]/credits">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "es") redirect("/es/creditos");
  return <CreditsPage locale="en" />;
}
