import type { MetadataRoute } from "next";
import { getJournalArticles, REGIONS, STAYS, stayPath } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const add = (en: string, es: string) => {
    entries.push({
      url: `${SITE_URL}${en}`,
      alternates: { languages: { en: `${SITE_URL}${en}`, es: `${SITE_URL}${es}` } },
    });
    entries.push({
      url: `${SITE_URL}${es}`,
      alternates: { languages: { en: `${SITE_URL}${en}`, es: `${SITE_URL}${es}` } },
    });
  };

  add("/en", "/es");
  add("/en/peru", "/es/peru");
  add("/en/journal", "/es/revista");
  add("/en/credits", "/es/creditos");

  for (const region of REGIONS) {
    add(`/en/peru/${region.slug}`, `/es/peru/${region.slug}`);
  }

  for (const stay of STAYS) {
    add(stayPath("en", stay), stayPath("es", stay));
  }

  for (const article of getJournalArticles()) {
    add(`/en/journal/${article.slugs.en}`, `/es/revista/${article.slugs.es}`);
  }

  return entries;
}
