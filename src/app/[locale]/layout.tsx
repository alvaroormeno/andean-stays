import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LangSync } from "@/components/lang-sync";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { t } from "@/lib/i18n";
import { isLocale, LOCALES } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <LangSync locale={locale} />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-cream focus:px-3 focus:py-2"
      >
        {t("skip", locale)}
      </a>
      <Suspense fallback={<div className="h-24 border-b border-line bg-parchment" />}>
        <SiteHeader locale={locale} />
      </Suspense>
      <div id="content" className="flex-1">
        {children}
      </div>
      <SiteFooter locale={locale} />
    </>
  );
}
