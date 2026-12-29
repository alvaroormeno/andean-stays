import { PhotoCreditLine } from "@/components/photo-credit";
import { StayImage } from "@/components/stay-image";
import { t } from "@/lib/i18n";
import { ALL_PHOTOS } from "@/lib/photos";
import type { Locale } from "@/lib/site";

export function CreditsPage({ locale }: { locale: Locale }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-serif text-4xl font-medium">{t("photoCredits", locale)}</h1>
      <p className="mt-3 leading-7 text-sage">
        {locale === "es"
          ? "Las fotos de destino vienen de Wikimedia Commons. Cada archivo se descargó, se recortó y se optimizó para este sitio. Las tarjetas de hotel usan marcadores, no fotos de los establecimientos."
          : "Destination photographs come from Wikimedia Commons. Each file was downloaded, cropped, and optimized for this site. Stay cards use placeholders, not photographs of the hotels."}
      </p>
      <div className="mt-8 space-y-8">
        {ALL_PHOTOS.map((photo) => (
          <figure key={photo.src}>
            <StayImage
              src={photo.src}
              alt={photo.alt[locale]}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2">
              <p className="text-sm text-charcoal">{photo.place[locale]}</p>
              <PhotoCreditLine photo={photo} locale={locale} />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
