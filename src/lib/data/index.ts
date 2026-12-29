import { COUNTRIES, getCountry, liveCountries } from "@/lib/data/countries";
import {
  BUDGETS,
  NEIGHBORHOODS,
  REGIONS,
  VIBES,
  getBudget,
  getNeighborhood,
  getRegion,
  getVibe,
  neighborhoodsForRegion,
} from "@/lib/data/taxonomy";
import { STAYS } from "@/lib/data/stays";
import {
  JOURNAL_ARTICLES,
  getJournalArticleById,
  getJournalArticleBySlug,
  getJournalArticles,
} from "@/lib/data/journal";
import type {
  BudgetSlug,
  NeighborhoodSlug,
  RegionSlug,
  Stay,
  StayFilters,
  VibeSlug,
} from "@/lib/types";

export {
  BUDGETS,
  COUNTRIES,
  JOURNAL_ARTICLES,
  NEIGHBORHOODS,
  REGIONS,
  STAYS,
  VIBES,
  getBudget,
  getCountry,
  getJournalArticleById,
  getJournalArticleBySlug,
  getJournalArticles,
  getNeighborhood,
  getRegion,
  getVibe,
  liveCountries,
  neighborhoodsForRegion,
};

export function getStays(country = "peru"): Stay[] {
  return STAYS.filter((stay) => stay.country === country);
}

export function getStay(
  country: string,
  region: string,
  slug: string,
): Stay | undefined {
  return STAYS.find(
    (stay) =>
      stay.country === country && stay.region === region && stay.slug === slug,
  );
}

export function getStayBySlug(slug: string): Stay | undefined {
  return STAYS.find((stay) => stay.slug === slug);
}

function firstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function parseStayFilters(
  searchParams: Record<string, string | string[] | undefined>,
  lockedRegion?: RegionSlug,
): StayFilters {
  const regionValue = lockedRegion ?? firstParam(searchParams.region);
  const neighborhoodValue = firstParam(searchParams.neighborhood);
  const budgetValue = firstParam(searchParams.budget);
  const vibeValue = firstParam(searchParams.vibe);

  const region = REGIONS.some((item) => item.slug === regionValue)
    ? (regionValue as RegionSlug)
    : undefined;
  const neighborhood = NEIGHBORHOODS.some((item) => item.slug === neighborhoodValue)
    ? (neighborhoodValue as NeighborhoodSlug)
    : undefined;
  const budget = BUDGETS.some((item) => item.slug === budgetValue)
    ? (budgetValue as BudgetSlug)
    : undefined;
  const vibe = VIBES.some((item) => item.slug === vibeValue)
    ? (vibeValue as VibeSlug)
    : undefined;

  const neighborhoodRecord = neighborhood
    ? getNeighborhood(neighborhood)
    : undefined;
  const neighborhoodMatchesRegion =
    !neighborhoodRecord || !region || neighborhoodRecord.region === region;

  return {
    region,
    neighborhood: neighborhoodMatchesRegion ? neighborhood : undefined,
    budget,
    vibe,
  };
}

export function filterStays(stays: Stay[], filters: StayFilters): Stay[] {
  return stays.filter((stay) => {
    if (filters.region && stay.region !== filters.region) return false;
    if (filters.neighborhood && stay.neighborhood !== filters.neighborhood) {
      return false;
    }
    if (filters.budget && stay.budget !== filters.budget) return false;
    if (filters.vibe && !stay.vibes.includes(filters.vibe)) return false;
    return true;
  });
}

export function stayPath(
  locale: string,
  stay: Pick<Stay, "country" | "region" | "slug">,
): string {
  return `/${locale}/${stay.country}/${stay.region}/stays/${stay.slug}`;
}
