"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  BUDGETS,
  REGIONS,
  VIBES,
  neighborhoodsForRegion,
} from "@/lib/data";
import { stayCountLabel, t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import type { StayFilters } from "@/lib/types";

type FilterBarProps = {
  locale: Locale;
  filters: StayFilters;
  count: number;
  lockedRegion?: string;
  basePath: string;
};

export function FilterBar({
  locale,
  filters,
  count,
  lockedRegion,
  basePath,
}: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const neighborhoods = neighborhoodsForRegion(filters.region ?? lockedRegion);
  const filtersOn = Boolean(
    (!lockedRegion && filters.region) ||
      filters.neighborhood ||
      filters.budget ||
      filters.vibe,
  );

  function update(next: {
    region?: string;
    neighborhood?: string;
    budget?: string;
    vibe?: string;
  }) {
    const params = new URLSearchParams(searchParams.toString());
    const region = "region" in next ? next.region : filters.region;
    const neighborhood =
      "neighborhood" in next ? next.neighborhood : filters.neighborhood;
    const budget = "budget" in next ? next.budget : filters.budget;
    const vibe = "vibe" in next ? next.vibe : filters.vibe;

    const allowedNeighborhoods = neighborhoodsForRegion(
      region || lockedRegion,
    ).map((item) => item.slug);

    if (!lockedRegion) {
      if (region) params.set("region", region);
      else params.delete("region");
    }

    if (
      neighborhood &&
      allowedNeighborhoods.includes(neighborhood as (typeof allowedNeighborhoods)[number])
    ) {
      params.set("neighborhood", neighborhood);
    } else {
      params.delete("neighborhood");
    }

    if (budget) params.set("budget", budget);
    else params.delete("budget");

    if (vibe) params.set("vibe", vibe);
    else params.delete("vibe");

    let nextPath = pathname;
    let hash = "";

    if (lockedRegion && region && region !== lockedRegion) {
      nextPath = `/${locale}/peru/${region}`;
      params.delete("region");
    } else if (lockedRegion && "region" in next && next.region === "") {
      nextPath = `/${locale}`;
      hash = "#stays";
    } else if (!lockedRegion) {
      nextPath = `/${locale}`;
      hash = "#stays";
    }

    const nextQuery = params.toString();
    const href = `${nextQuery ? `${nextPath}?${nextQuery}` : nextPath}${hash}`;
    router.push(href, { scroll: false });
  }

  function clear() {
    router.push(lockedRegion ? pathname : basePath, {
      scroll: false,
    });
  }

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-line bg-cream px-4 py-3.5">
      <div className="grid min-w-0 flex-[1_1_560px] grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect
          label={t("region", locale)}
          value={filters.region ?? lockedRegion ?? ""}
          active={Boolean(filters.region || lockedRegion)}
          onChange={(value) =>
            update({
              region: value,
              neighborhood: undefined,
            })
          }
          options={[
            { value: "", label: t("all", locale) },
            ...REGIONS.map((region) => ({
              value: region.slug,
              label: region.name[locale],
            })),
          ]}
        />
        <FilterSelect
          label={t("neighborhood", locale)}
          value={filters.neighborhood ?? ""}
          active={Boolean(filters.neighborhood)}
          onChange={(value) => update({ neighborhood: value })}
          options={[
            { value: "", label: t("all", locale) },
            ...neighborhoods.map((neighborhood) => ({
              value: neighborhood.slug,
              label: neighborhood.name[locale],
            })),
          ]}
        />
        <FilterSelect
          label={t("budget", locale)}
          value={filters.budget ?? ""}
          active={Boolean(filters.budget)}
          onChange={(value) => update({ budget: value })}
          options={[
            { value: "", label: t("all", locale) },
            ...BUDGETS.map((budget) => ({
              value: budget.slug,
              label: `${budget.tier} ${budget.name[locale]}`,
            })),
          ]}
        />
        <FilterSelect
          label={t("vibe", locale)}
          value={filters.vibe ?? ""}
          active={Boolean(filters.vibe)}
          onChange={(value) => update({ vibe: value })}
          options={[
            { value: "", label: t("all", locale) },
            ...VIBES.map((vibe) => ({
              value: vibe.slug,
              label: vibe.name[locale],
            })),
          ]}
        />
      </div>
      <div className="flex min-h-[42px] items-center gap-3.5 pb-0.5">
        <p className="whitespace-nowrap text-sm text-sage" aria-live="polite">
          {stayCountLabel(count, locale)}
        </p>
        {filtersOn ? (
          <button
            type="button"
            onClick={clear}
            className="text-sm text-terracotta underline underline-offset-3"
          >
            {t("clear", locale)}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  active,
  onChange,
  options,
}: {
  label: string;
  value: string;
  active: boolean;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[11px] uppercase tracking-[0.1em] text-sage">{label}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-[42px] w-full min-w-0 appearance-none rounded-full border bg-[length:12px_8px] bg-[right_14px_center] bg-no-repeat px-3.5 pr-8 text-sm text-charcoal ${
          active
            ? "border-terracotta bg-[rgba(168,84,56,0.08)]"
            : "border-line bg-parchment"
        }`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%231F1D1A' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
        }}
      >
        {options.map((option) => (
          <option key={option.value || "all"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
