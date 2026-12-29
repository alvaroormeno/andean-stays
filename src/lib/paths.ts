import { journalBase, type Locale } from "@/lib/site";
import { getJournalArticleBySlug } from "@/lib/data/journal";

export function switchLocalePath(
  pathname: string,
  nextLocale: Locale,
  search = "",
): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) {
    return `/${nextLocale}${search}`;
  }

  const currentLocale = parts[0] === "es" ? "es" : "en";
  parts[0] = nextLocale;

  if (parts[1] === "credits" || parts[1] === "creditos") {
    parts[1] = nextLocale === "es" ? "creditos" : "credits";
  }

  if (parts[1] === "journal" || parts[1] === "revista") {
    parts[1] = journalBase(nextLocale);
    if (parts[2]) {
      const article = getJournalArticleBySlug(currentLocale, parts[2]);
      if (article) {
        parts[2] = article.slugs[nextLocale];
      }
    }
  }

  return `/${parts.join("/")}${search}`;
}
