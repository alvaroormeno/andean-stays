import type { Locale } from "@/lib/site";
import type { PhotoCredit } from "@/lib/photos";

export function PhotoCreditLine({
  photo,
  locale,
}: {
  photo: PhotoCredit;
  locale: Locale;
}) {
  const changed =
    locale === "es" ? "Recortada y optimizada para la web." : "Cropped and optimized for the web.";

  return (
    <p className="mt-2 text-xs leading-5 text-sage">
      {locale === "es" ? "Foto" : "Photo"}: {photo.photographer} ·{" "}
      <a href={photo.sourceUrl} rel="noopener noreferrer">
        Wikimedia Commons
      </a>{" "}
      ·{" "}
      <a href={photo.licenseUrl} rel="license noopener noreferrer">
        {photo.license}
      </a>
      . {changed}
    </p>
  );
}
