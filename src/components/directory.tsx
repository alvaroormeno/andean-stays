import { FilterBar } from "@/components/filter-bar";
import { StayCard } from "@/components/stay-card";
import { filterStays, getStays, parseStayFilters } from "@/lib/data";
import { t } from "@/lib/i18n";
import { homepageStaysHref } from "@/lib/stays-list";
import type { Locale } from "@/lib/site";
import type { RegionSlug } from "@/lib/types";

export async function Directory({
  locale,
  searchParams,
  lockedRegion,
  country = "peru",
}: {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  lockedRegion?: RegionSlug;
  country?: string;
}) {
  const filters = parseStayFilters(await searchParams, lockedRegion);
  const stays = filterStays(getStays(country), filters);
  const listPath = lockedRegion
    ? `/${locale}/${country}/${lockedRegion}`
    : homepageStaysHref(locale);

  return (
    <section id="stays" className="mx-auto max-w-6xl px-5 py-8">
      <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
        {t("directory", locale)}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-medium">
        {t("directoryTitle", locale)}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-sage">{t("budgetNote", locale)}</p>
      <p className="mt-1 max-w-2xl text-sm text-sage">{t("altitudeNote", locale)}</p>
      <div className="mt-5">
        <FilterBar
          locale={locale}
          filters={filters}
          count={stays.length}
          lockedRegion={lockedRegion}
          basePath={listPath}
        />
      </div>
      {stays.length === 0 ? (
        <p className="mt-6 text-sage">{t("empty", locale)}</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stays.map((stay) => (
            <StayCard key={stay.slug} stay={stay} locale={locale} />
          ))}
        </div>
      )}
      <p className="mt-4 text-xs text-sage">{t("photoNote", locale)}</p>
    </section>
  );
}
