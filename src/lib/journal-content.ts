import type { ComponentType } from "react";
import type { Locale } from "@/lib/site";

type MdxModule = { default: ComponentType };

const loaders: Record<Locale, Record<string, () => Promise<MdxModule>>> = {
  en: {
    "a-day-in-barranco": () => import("@/content/journal/en/a-day-in-barranco.mdx"),
    "a-morning-in-pisac": () =>
      import("@/content/journal/en/a-morning-in-pisac.mdx"),
    "miraflores-vs-barranco": () =>
      import("@/content/journal/en/miraflores-vs-barranco.mdx"),
    "historic-casonas": () => import("@/content/journal/en/historic-casonas.mdx"),
    "first-night-cusco": () => import("@/content/journal/en/first-night-cusco.mdx"),
    "sacred-valley-or-cusco": () =>
      import("@/content/journal/en/sacred-valley-or-cusco.mdx"),
    "ollantaytambo-train": () =>
      import("@/content/journal/en/ollantaytambo-train.mdx"),
  },
  es: {
    "a-day-in-barranco": () => import("@/content/journal/es/un-dia-en-barranco.mdx"),
    "a-morning-in-pisac": () =>
      import("@/content/journal/es/una-manana-en-pisac.mdx"),
    "miraflores-vs-barranco": () =>
      import("@/content/journal/es/miraflores-vs-barranco.mdx"),
    "historic-casonas": () => import("@/content/journal/es/historic-casonas.mdx"),
    "first-night-cusco": () => import("@/content/journal/es/first-night-cusco.mdx"),
    "sacred-valley-or-cusco": () =>
      import("@/content/journal/es/sacred-valley-or-cusco.mdx"),
    "ollantaytambo-train": () =>
      import("@/content/journal/es/ollantaytambo-train.mdx"),
  },
};

export async function loadJournalContent(locale: Locale, id: string) {
  const loader = loaders[locale][id];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}
