"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { COUNTRIES } from "@/lib/data/countries";
import { t } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/paths";
import { journalBase, type Locale } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString() ? `?${searchParams.toString()}` : "";

  return (
    <header className="border-b border-line bg-parchment">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link href={`/${locale}`} className="no-underline">
          <div className="text-lg font-semibold tracking-[0.18em] text-charcoal">
            ANDEAN STAYS
          </div>
          <div className="mt-1 text-xs text-sage">{t("tagline", locale)}</div>
        </Link>

        <div
          className="flex flex-wrap items-center gap-2"
          aria-label={t("country", locale)}
        >
          {COUNTRIES.map((country) => {
            const active = country.status === "live";
            const label = `${country.name[locale]}${active ? "" : ` · ${t("soon", locale)}`}`;
            if (!active) {
              return (
                <span
                  key={country.slug}
                  className="rounded-full border border-line px-3 py-1.5 text-sm text-sage"
                >
                  {label}
                </span>
              );
            }
            return (
              <Link
                key={country.slug}
                href={`/${locale}/peru`}
                className="rounded-full border border-charcoal bg-charcoal px-3 py-1.5 text-sm text-parchment no-underline"
              >
                {label}
              </Link>
            );
          })}
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm">
          <Link href={`/${locale}#stays`} className="text-charcoal no-underline">
            {t("stays", locale)}
          </Link>
          <Link href={`/${locale}/peru`} className="text-charcoal no-underline">
            {t("regions", locale)}
          </Link>
          <Link
            href={`/${locale}/${journalBase(locale)}`}
            className="text-charcoal no-underline"
          >
            {t("journal", locale)}
          </Link>
          <Link href={`/${locale}#phase2`} className="text-sage no-underline">
            {t("guides", locale)}
          </Link>
          <div
            className="flex overflow-hidden rounded-full border border-line"
            aria-label={t("language", locale)}
          >
            <Link
              href={switchLocalePath(pathname, "en", search)}
              hrefLang="en"
              className={`px-2.5 py-1.5 text-xs tracking-[0.08em] no-underline ${
                locale === "en" ? "bg-charcoal text-parchment" : "text-charcoal"
              }`}
              aria-current={locale === "en" ? "true" : undefined}
            >
              EN
            </Link>
            <Link
              href={switchLocalePath(pathname, "es", search)}
              hrefLang="es"
              className={`px-2.5 py-1.5 text-xs tracking-[0.08em] no-underline ${
                locale === "es" ? "bg-charcoal text-parchment" : "text-charcoal"
              }`}
              aria-current={locale === "es" ? "true" : undefined}
            >
              ES
            </Link>
          </div>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-3 text-sm text-sage">
        {t("soonNote", locale)}
      </p>
    </header>
  );
}
