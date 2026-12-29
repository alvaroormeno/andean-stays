import Link from "next/link";
import { StayImage } from "@/components/stay-image";
import {
  getBudget,
  getNeighborhood,
  getRegion,
  getVibe,
  stayPath,
} from "@/lib/data";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import type { Stay } from "@/lib/types";

export function StayCard({ stay, locale }: { stay: Stay; locale: Locale }) {
  const region = getRegion(stay.region);
  const neighborhood = getNeighborhood(stay.neighborhood);
  const budget = getBudget(stay.budget);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-cream">
      <StayImage
        src={stay.image}
        alt={
          locale === "es"
            ? `Marcador visual de ${stay.name}, no es una fotografía del hotel`
            : `Placeholder image for ${stay.name}, not a photograph of the hotel`
        }
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs text-sage">
          {region?.name[locale]} · {neighborhood?.name[locale]}
        </p>
        <h3 className="font-serif text-xl font-medium leading-tight">{stay.name}</h3>
        <p className="text-sm text-terracotta">
          {budget?.tier} {budget?.name[locale]}
        </p>
        {stay.vibes.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {stay.vibes.map((vibe) => (
              <li
                key={vibe}
                className="rounded-full border border-line px-2 py-0.5 text-[11px] text-sage"
              >
                {getVibe(vibe)?.name[locale]}
              </li>
            ))}
          </ul>
        ) : null}
        <p className="flex-1 text-sm leading-6">
          <span className="text-sage">{t("why", locale)}. </span>
          {stay.why[locale]}
        </p>
        <Link
          href={stayPath(locale, stay)}
          className="mt-1 inline-flex self-start rounded-full border border-charcoal px-3 py-2 text-sm text-charcoal no-underline"
        >
          {t("viewStay", locale)}
        </Link>
      </div>
    </article>
  );
}
