import type { Locale } from "@/lib/site";

export type Localized = Record<Locale, string>;

export type CountryStatus = "live" | "soon";

export type Country = {
  slug: string;
  status: CountryStatus;
  name: Localized;
};

export type RegionSlug = "lima" | "cusco" | "sacred-valley";

export type NeighborhoodSlug =
  | "barranco"
  | "miraflores"
  | "san-isidro"
  | "san-blas"
  | "centro-historico"
  | "urubamba"
  | "ollantaytambo"
  | "pisac-maras";

export type BudgetSlug = "budget" | "mid-range" | "boutique" | "splurge";

export type VibeSlug =
  | "historic-casona"
  | "ocean-view"
  | "design"
  | "mountain-views"
  | "family-friendly"
  | "altitude-friendly";

export type Region = {
  slug: RegionSlug;
  country: string;
  name: Localized;
  neighborhoods: NeighborhoodSlug[];
};

export type Neighborhood = {
  slug: NeighborhoodSlug;
  region: RegionSlug;
  name: Localized;
};

export type Budget = {
  slug: BudgetSlug;
  tier: "$" | "$$" | "$$$" | "$$$$";
  name: Localized;
  range: Localized;
};

export type Vibe = {
  slug: VibeSlug;
  name: Localized;
};

export type Stay = {
  slug: string;
  name: string;
  country: string;
  region: RegionSlug;
  neighborhood: NeighborhoodSlug;
  budget: BudgetSlug;
  vibes: VibeSlug[];
  why: Localized;
  tip: Localized;
  /** Path under /public. Swap this one field when a licensed photo is ready. */
  image: string;
};

export type StayFilters = {
  region?: RegionSlug;
  neighborhood?: NeighborhoodSlug;
  budget?: BudgetSlug;
  vibe?: VibeSlug;
};

export type JournalArticle = {
  id: string;
  slugs: Record<Locale, string>;
  title: Localized;
  dek: Localized;
  description: Localized;
  featuredStaySlugs: string[];
  directoryPath: Record<Locale, string>;
  image: string;
  imageAlt: Localized;
};
