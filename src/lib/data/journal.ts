import type { JournalArticle } from "@/lib/types";
import type { Locale } from "@/lib/site";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "miraflores-vs-barranco",
    slugs: {
      en: "miraflores-vs-barranco-where-to-stay-in-lima",
      es: "miraflores-o-barranco-donde-alojarte-en-lima",
    },
    title: {
      en: "Why We'd Choose Barranco over Miraflores",
      es: "¿Miraflores o Barranco? Quédate en Barranco",
    },
    dek: {
      en: "A small seaside district with galleries and old houses, plus two reasons to stay next door.",
      es: "Casonas, galerías y el mar cerca, y los dos casos en que conviene Miraflores.",
    },
    description: {
      en: "Where to stay in Lima: our case for Barranco, hotels at different prices, and when Miraflores is the better base.",
      es: "Dónde alojarte en Lima: por qué preferimos Barranco, qué hoteles elegir y cuándo es mejor quedarte en Miraflores.",
    },
    featuredStaySlugs: [
      "second-home-peru",
      "hotel-b",
      "ancestral-hostel-barranco",
      "hotel-antigua-miraflores",
      "pariwana-hostel-lima",
    ],
    directoryPath: {
      en: "/en/peru/lima?neighborhood=barranco",
      es: "/es/peru/lima?neighborhood=barranco",
    },
    image: "/images/destinations/barranco-bridge.jpg",
    imageAlt: {
      en: "The Puente de los Suspiros in Barranco, Lima",
      es: "El Puente de los Suspiros en Barranco, Lima",
    },
  },
  {
    id: "historic-casonas",
    slugs: {
      en: "sleeping-in-a-casona-lima-and-cusco",
      es: "dormir-en-una-casona-lima-y-cusco",
    },
    title: {
      en: "Casonas Worth Sleeping In, Starting with Cusco",
      es: "Dormir en una casona antigua, de preferencia en Cusco",
    },
    dek: {
      en: "Six historic houses in Cusco and Lima, and who each one suits.",
      es: "Casas de época virreinal en Cusco y dos alternativas en Lima.",
    },
    description: {
      en: "Historic houses turned hotels in Cusco and Lima, from a 16th-century manor to a heritage hostel in Barranco.",
      es: "Casonas antiguas convertidas en hoteles en Cusco y Lima, con su historia y para qué tipo de viaje recomendamos cada una.",
    },
    featuredStaySlugs: [
      "inkaterra-la-casona",
      "casa-san-blas-boutique-hotel",
      "antigua-casona-san-blas",
      "hotel-antigua-miraflores",
      "ancestral-hostel-barranco",
    ],
    directoryPath: {
      en: "/en/peru/cusco?vibe=historic-casona",
      es: "/es/peru/cusco?vibe=historic-casona",
    },
    image: "/images/destinations/san-blas-street.jpg",
    imageAlt: {
      en: "A cobbled street in San Blas, Cusco, lined with colonial walls and wooden balconies",
      es: "Una calle empedrada de San Blas, en Cusco, entre muros coloniales y balcones de madera",
    },
  },
  {
    id: "first-night-cusco",
    slugs: {
      en: "first-night-in-cusco-altitude-heating-where-to-sleep",
      es: "primera-noche-en-cusco-altura-calefaccion-donde-dormir",
    },
    title: {
      en: "On Your First Night in Cusco, Avoid the Hills",
      es: "Tu primera noche en Cusco, mejor lejos de las cuestas",
    },
    dek: {
      en: "Where to book near the center, and what to ask about heating and oxygen.",
      es: "Qué revisar antes de reservar y en qué hoteles del centro fijarte.",
    },
    description: {
      en: "Picking a hotel for your first night in Cusco, with general notes on altitude, flatter streets, heating and oxygen.",
      es: "Dónde dormir al llegar a Cusco: altura, calles planas, calefacción y qué preguntar sobre el oxígeno en los hoteles.",
    },
    featuredStaySlugs: [
      "tierra-viva-cusco-centro",
      "palacio-del-inka-a-luxury-collection-hotel",
      "monasterio-a-belmond-hotel",
      "pariwana-hostel-cusco",
      "antigua-casona-san-blas",
    ],
    directoryPath: {
      en: "/en/peru/cusco?vibe=altitude-friendly",
      es: "/es/peru/cusco?vibe=altitude-friendly",
    },
    image: "/images/destinations/cusco-plaza.jpg",
    imageAlt: {
      en: "Sunset over Cusco’s Plaza de Armas, with the cathedral and surrounding hills",
      es: "Atardecer en la Plaza de Armas de Cusco, con la catedral y los cerros alrededor",
    },
  },
  {
    id: "sacred-valley-or-cusco",
    slugs: {
      en: "sacred-valley-or-cusco-gentler-first-stop",
      es: "valle-sagrado-o-cusco-primera-parada",
    },
    title: {
      en: "Start Lower: The Sacred Valley Before Cusco",
      es: "Primero el Valle Sagrado, después Cusco",
    },
    dek: {
      en: "Why we'd rearrange the usual order of a southern Peru trip, and where that plan falls short.",
      es: "Cómo invertir el orden del viaje para dormir más abajo las primeras noches.",
    },
    description: {
      en: "Should you stay in the Sacred Valley or Cusco first? Altitude figures, a sample route and hotels around Urubamba.",
      es: "¿Valle Sagrado o Cusco primero? Alturas de cada lugar, una ruta propuesta y hoteles en los alrededores de Urubamba.",
    },
    featuredStaySlugs: [
      "tierra-viva-valle-sagrado",
      "casa-andina-premium-valle-sagrado",
      "sol-y-luna",
    ],
    directoryPath: {
      en: "/en/peru/sacred-valley?vibe=altitude-friendly",
      es: "/es/peru/sacred-valley?vibe=altitude-friendly",
    },
    image: "/images/destinations/sacred-valley-lamay.jpg",
    imageAlt: {
      en: "Late light over the Sacred Valley near Lamay, with the river and terraced slopes",
      es: "Luz de la tarde sobre el Valle Sagrado cerca de Lamay, con el río y las laderas",
    },
  },
  {
    id: "ollantaytambo-train",
    slugs: {
      en: "where-to-sleep-before-machu-picchu-ollantaytambo",
      es: "donde-dormir-antes-de-machu-picchu-ollantaytambo",
    },
    title: {
      en: "Sleep in Ollantaytambo Before an Early Train",
      es: "La noche antes del tren a Machu Picchu, en Ollantaytambo",
    },
    dek: {
      en: "Three places to stay, from right beside the platform to near the main square.",
      es: "Junto a la estación o cerca de la plaza: tres opciones según la hora de tu tren.",
    },
    description: {
      en: "Why spend the night in Ollantaytambo before an early train to Machu Picchu, and which hotels to consider.",
      es: "Por qué alojarte en Ollantaytambo antes de ir a Machu Picchu y qué hotel elegir según el horario de tu tren.",
    },
    featuredStaySlugs: [
      "el-albergue-ollantaytambo",
      "tierra-viva-ollantaytambo",
      "hostal-chaska-wasi",
    ],
    directoryPath: {
      en: "/en/peru/sacred-valley?neighborhood=ollantaytambo",
      es: "/es/peru/sacred-valley?neighborhood=ollantaytambo",
    },
    image: "/images/destinations/ollantaytambo-town.jpg",
    imageAlt: {
      en: "The town of Ollantaytambo in the Sacred Valley, with steep mountains behind the rooftops",
      es: "El pueblo de Ollantaytambo en el Valle Sagrado, con montañas empinadas detrás de los tejados",
    },
  },
];

export function getJournalArticles(): JournalArticle[] {
  return JOURNAL_ARTICLES;
}

export function getJournalArticleBySlug(
  locale: Locale,
  slug: string,
): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slugs[locale] === slug);
}

export function getJournalArticleById(id: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.id === id);
}
