import type { Localized } from "@/lib/types";
import type { RegionSlug } from "@/lib/types";

export type PhotoCredit = {
  src: string;
  alt: Localized;
  photographer: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  place: Localized;
};

export const PHOTOS = {
  hero: {
    src: "/images/destinations/hero-sacred-valley.jpg",
    alt: {
      en: "Golden fields below Chicón and the mountains of the Sacred Valley, Peru",
      es: "Campos dorados bajo el Chicón y las montañas del Valle Sagrado, Perú",
    },
    photographer: "Remarksman",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:View_of_Chic%C3%B3n_and_the_Sacred_Valley.jpg",
    place: { en: "Sacred Valley", es: "Valle Sagrado" },
  },
  lima: {
    src: "/images/destinations/lima-coast.jpg",
    alt: {
      en: "Sunset over the Pacific from the Lima coast near Miraflores",
      es: "Atardecer sobre el Pacífico desde la costa de Lima, cerca de Miraflores",
    },
    photographer: "McKay Savage",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Peru_-_Lima_122_-_sunset_drops_into_the_ocean_(7012759923).jpg",
    place: { en: "Lima", es: "Lima" },
  },
  cusco: {
    src: "/images/destinations/cusco-plaza.jpg",
    alt: {
      en: "Sunset over Cusco’s Plaza de Armas, with the cathedral and surrounding hills",
      es: "Atardecer en la Plaza de Armas de Cusco, con la catedral y los cerros alrededor",
    },
    photographer: "sergejf",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sunset_on_Cusco%27s_Plaza_de_Armas_(6075640900).jpg",
    place: { en: "Cusco", es: "Cusco" },
  },
  valley: {
    src: "/images/destinations/sacred-valley-lamay.jpg",
    alt: {
      en: "Late light over the Sacred Valley near Lamay, with the river and terraced slopes",
      es: "Luz de la tarde sobre el Valle Sagrado cerca de Lamay, con el río y las laderas",
    },
    photographer: "Sucram Yef",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_over_Lamay.jpg",
    place: { en: "Sacred Valley", es: "Valle Sagrado" },
  },
  barranco: {
    src: "/images/destinations/barranco-bridge.jpg",
    alt: {
      en: "The Puente de los Suspiros in Barranco, Lima",
      es: "El Puente de los Suspiros en Barranco, Lima",
    },
    photographer: "Ibrehaut (Ivan Brehaut L.)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Puente_de_los_Suspiros,_Barranco.jpg",
    place: { en: "Barranco, Lima", es: "Barranco, Lima" },
  },
  sanBlas: {
    src: "/images/destinations/san-blas-street.jpg",
    alt: {
      en: "A cobbled street in San Blas, Cusco, lined with colonial walls and wooden balconies",
      es: "Una calle empedrada de San Blas, en Cusco, entre muros coloniales y balcones de madera",
    },
    photographer: "Victor Delgado",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:T%C3%ADpica_Calle_del_Barrio_San_Blas_-_Cusco.jpg",
    place: { en: "San Blas, Cusco", es: "San Blas, Cusco" },
  },
  ollantaytambo: {
    src: "/images/destinations/ollantaytambo-town.jpg",
    alt: {
      en: "The town of Ollantaytambo in the Sacred Valley, with steep mountains behind the rooftops",
      es: "El pueblo de Ollantaytambo en el Valle Sagrado, con montañas empinadas detrás de los tejados",
    },
    photographer: "F Delventhal",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ollantaytambo_view_of_town.jpg",
    place: { en: "Ollantaytambo", es: "Ollantaytambo" },
  },
} as const satisfies Record<string, PhotoCredit>;

export const REGION_PHOTOS: Record<RegionSlug, PhotoCredit> = {
  lima: PHOTOS.lima,
  cusco: PHOTOS.cusco,
  "sacred-valley": PHOTOS.valley,
};

export const ALL_PHOTOS: PhotoCredit[] = Object.values(PHOTOS);

export function photoBySrc(src: string): PhotoCredit | undefined {
  return ALL_PHOTOS.find((photo) => photo.src === src);
}
