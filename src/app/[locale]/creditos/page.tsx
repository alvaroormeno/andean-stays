import { notFound, redirect } from "next/navigation";
import { CreditsPage } from "@/components/credits-page";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/creditos">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "es") return {};
  return pageMetadata({
    locale,
    title: t("photoCredits", locale),
    description: "Fuentes, autores y licencias de las fotos de destino en Andean Stays.",
    path: "/es/creditos",
    alternates: { en: "/en/credits", es: "/es/creditos" },
  });
}

export default async function SpanishCreditsPage({
  params,
}: PageProps<"/[locale]/creditos">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") redirect("/en/credits");
  return <CreditsPage locale="es" />;
}
