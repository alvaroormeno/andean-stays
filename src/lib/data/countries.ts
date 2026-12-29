import type { Country } from "@/lib/types";

export const COUNTRIES: Country[] = [
  { slug: "peru", status: "live", name: { en: "Peru", es: "Perú" } },
  { slug: "bolivia", status: "soon", name: { en: "Bolivia", es: "Bolivia" } },
  { slug: "chile", status: "soon", name: { en: "Chile", es: "Chile" } },
  { slug: "ecuador", status: "soon", name: { en: "Ecuador", es: "Ecuador" } },
];

export function getCountry(slug: string): Country | undefined {
  return COUNTRIES.find((country) => country.slug === slug);
}

export function liveCountries(): Country[] {
  return COUNTRIES.filter((country) => country.status === "live");
}
