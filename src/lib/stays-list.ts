import { getNeighborhood, REGIONS } from "@/lib/data/taxonomy";
import type { Locale } from "@/lib/site";

export const STAY_FILTER_KEYS = [
  "region",
  "neighborhood",
  "budget",
  "vibe",
] as const;

export type StayFilterKey = (typeof STAY_FILTER_KEYS)[number];

function firstParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value || undefined;
}

export function homepageStaysHref(
  locale: Locale,
  query?: URLSearchParams | string,
): string {
  const qs = typeof query === "string" ? query : query?.toString();
  return qs ? `/${locale}?${qs}#stays` : `/${locale}#stays`;
}

export function hasStayFilterParams(
  searchParams:
    | URLSearchParams
    | Record<string, string | string[] | undefined>,
): boolean {
  if (searchParams instanceof URLSearchParams) {
    return STAY_FILTER_KEYS.some((key) => Boolean(searchParams.get(key)));
  }
  return STAY_FILTER_KEYS.some((key) => Boolean(firstParam(searchParams[key])));
}

function toSearchParams(
  searchParams:
    | URLSearchParams
    | Record<string, string | string[] | undefined>,
): URLSearchParams {
  if (searchParams instanceof URLSearchParams) {
    return new URLSearchParams(searchParams);
  }
  const params = new URLSearchParams();
  for (const key of STAY_FILTER_KEYS) {
    const value = firstParam(searchParams[key]);
    if (value) params.set(key, value);
  }
  return params;
}

export function redirectFromLegacyPeruDirectory(
  locale: string,
  searchParams:
    | URLSearchParams
    | Record<string, string | string[] | undefined>,
): string | null {
  if (locale !== "en" && locale !== "es") return null;
  if (!hasStayFilterParams(searchParams)) return null;

  const incoming = toSearchParams(searchParams);
  const remaining = new URLSearchParams();
  const regionValue = incoming.get("region") ?? undefined;
  const neighborhoodValue = incoming.get("neighborhood") ?? undefined;
  const budgetValue = incoming.get("budget") ?? undefined;
  const vibeValue = incoming.get("vibe") ?? undefined;

  let region =
    regionValue && REGIONS.some((item) => item.slug === regionValue)
      ? regionValue
      : undefined;

  if (!region && neighborhoodValue) {
    region = getNeighborhood(neighborhoodValue)?.region;
  }

  if (neighborhoodValue) remaining.set("neighborhood", neighborhoodValue);
  if (budgetValue) remaining.set("budget", budgetValue);
  if (vibeValue) remaining.set("vibe", vibeValue);

  if (region) {
    const qs = remaining.toString();
    return qs ? `/${locale}/peru/${region}?${qs}` : `/${locale}/peru/${region}`;
  }

  return homepageStaysHref(locale, remaining);
}
