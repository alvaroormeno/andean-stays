"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { COUNTRIES } from "@/lib/data/countries";
import { t } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/paths";
import { journalBase, type Locale } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString() ? `?${searchParams.toString()}` : "";
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const menuId = useId();

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname, search]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="border-b border-line bg-parchment">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-5">
        <Link href={`/${locale}`} className="min-w-0 no-underline">
          <div className="text-base font-semibold tracking-[0.16em] text-charcoal md:text-lg">
            ANDEAN STAYS
          </div>
          <div className="mt-0.5 hidden text-xs text-sage sm:block">{t("tagline", locale)}</div>
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch
            locale={locale}
            pathname={pathname}
            search={`${search}${hash}`}
          />
          <button
            type="button"
            className="rounded-full border border-line px-3 py-1.5 text-sm text-charcoal"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (locale === "es" ? "Cerrar" : "Close") : locale === "es" ? "Menú" : "Menu"}
          </button>
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <CountryPills locale={locale} />
          <NavLinks locale={locale} />
          <LanguageSwitch
            locale={locale}
            pathname={pathname}
            search={`${search}${hash}`}
          />
        </div>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-line px-4 py-3 md:hidden"
        onClick={() => setOpen(false)}
      >
        <CountryPills locale={locale} />
        <div className="mt-3">
          <NavLinks locale={locale} />
        </div>
      </div>
    </header>
  );
}

function LanguageSwitch({
  locale,
  pathname,
  search,
}: {
  locale: Locale;
  pathname: string;
  search: string;
}) {
  return (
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
  );
}

function CountryPills({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={t("country", locale)}>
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
  );
}

function NavLinks({ locale }: { locale: Locale }) {
  return (
    <nav className="flex flex-wrap items-center gap-4 text-sm">
      <Link href={`/${locale}#stays`} className="text-charcoal no-underline">
        {t("stays", locale)}
      </Link>
      <Link href={`/${locale}/peru`} className="text-charcoal no-underline">
        {t("regions", locale)}
      </Link>
      <Link href={`/${locale}/${journalBase(locale)}`} className="text-charcoal no-underline">
        {t("journal", locale)}
      </Link>
      <span className="text-sage">{t("guides", locale)}</span>
    </nav>
  );
}
