import type {
  Budget,
  Neighborhood,
  Region,
  Vibe,
} from "@/lib/types";

export const REGIONS: Region[] = [
  {
    slug: "lima",
    country: "peru",
    name: { en: "Lima", es: "Lima" },
    neighborhoods: ["barranco", "miraflores", "san-isidro"],
  },
  {
    slug: "cusco",
    country: "peru",
    name: { en: "Cusco", es: "Cusco" },
    neighborhoods: ["san-blas", "centro-historico"],
  },
  {
    slug: "sacred-valley",
    country: "peru",
    name: { en: "Sacred Valley", es: "Valle Sagrado" },
    neighborhoods: ["urubamba", "ollantaytambo", "pisac-maras"],
  },
];

export const NEIGHBORHOODS: Neighborhood[] = [
  { slug: "barranco", region: "lima", name: { en: "Barranco", es: "Barranco" } },
  { slug: "miraflores", region: "lima", name: { en: "Miraflores", es: "Miraflores" } },
  { slug: "san-isidro", region: "lima", name: { en: "San Isidro", es: "San Isidro" } },
  { slug: "san-blas", region: "cusco", name: { en: "San Blas", es: "San Blas" } },
  {
    slug: "centro-historico",
    region: "cusco",
    name: { en: "Centro Histórico", es: "Centro Histórico" },
  },
  { slug: "urubamba", region: "sacred-valley", name: { en: "Urubamba", es: "Urubamba" } },
  {
    slug: "ollantaytambo",
    region: "sacred-valley",
    name: { en: "Ollantaytambo", es: "Ollantaytambo" },
  },
  {
    slug: "pisac-maras",
    region: "sacred-valley",
    name: { en: "Pisac / Maras", es: "Pisac / Maras" },
  },
];

export const BUDGETS: Budget[] = [
  {
    slug: "budget",
    tier: "$",
    name: { en: "Budget", es: "Económico" },
    range: {
      en: "under ~$60 / night",
      es: "menos de ~US$60 / noche",
    },
  },
  {
    slug: "mid-range",
    tier: "$$",
    name: { en: "Mid-Range", es: "Medio" },
    range: {
      en: "~$60–150 / night",
      es: "~US$60–150 / noche",
    },
  },
  {
    slug: "boutique",
    tier: "$$$",
    name: { en: "Boutique", es: "Boutique" },
    range: {
      en: "~$150–350 / night",
      es: "~US$150–350 / noche",
    },
  },
  {
    slug: "splurge",
    tier: "$$$$",
    name: { en: "Splurge", es: "Lujo" },
    range: {
      en: "~$350+ / night",
      es: "~US$350+ / noche",
    },
  },
];

export const VIBES: Vibe[] = [
  { slug: "historic-casona", name: { en: "Historic Casona", es: "Casona histórica" } },
  { slug: "ocean-view", name: { en: "Ocean View", es: "Vista al mar" } },
  { slug: "design", name: { en: "Design", es: "Diseño" } },
  { slug: "mountain-views", name: { en: "Mountain Views", es: "Vista a las montañas" } },
  { slug: "family-friendly", name: { en: "Family-Friendly", es: "Para familias" } },
  {
    slug: "altitude-friendly",
    name: { en: "Altitude-Friendly", es: "Ideal para la altura" },
  },
];

export function getRegion(slug: string): Region | undefined {
  return REGIONS.find((region) => region.slug === slug);
}

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return NEIGHBORHOODS.find((neighborhood) => neighborhood.slug === slug);
}

export function getBudget(slug: string): Budget | undefined {
  return BUDGETS.find((budget) => budget.slug === slug);
}

export function getVibe(slug: string): Vibe | undefined {
  return VIBES.find((vibe) => vibe.slug === slug);
}

export function neighborhoodsForRegion(region?: string): Neighborhood[] {
  if (!region) return NEIGHBORHOODS;
  return NEIGHBORHOODS.filter((neighborhood) => neighborhood.region === region);
}
