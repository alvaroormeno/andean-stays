import type { JournalArticle } from "@/lib/types";
import type { Locale } from "@/lib/site";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "a-day-in-barranco",
    slugs: {
      en: "a-day-in-barranco",
      es: "un-dia-en-barranco",
    },
    title: {
      en: "A Day in Barranco",
      es: "Un día en Barranco",
    },
    dek: {
      en: "A walk through Lima's old seaside resort, from colonial paintings to sunset on the cliffs.",
      es: "Un paseo por el antiguo balneario de Lima, entre museos, casonas y el malecón.",
    },
    description: {
      en: "A day on foot in Barranco, Lima: the Museo Pedro de Osma, the Bridge of Sighs, ceviche at Canta Rana and sunset on the clifftop malecón.",
      es: "Un día a pie por Barranco: el Museo Pedro de Osma, el Puente de los Suspiros, un cebiche en Canta Rana y el atardecer en el malecón.",
    },
    featuredStaySlugs: ["second-home-peru"],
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
    id: "a-morning-in-pisac",
    slugs: {
      en: "a-morning-in-pisac",
      es: "una-manana-en-pisac",
    },
    title: {
      en: "A Morning in Písac",
      es: "Una mañana en Písac",
    },
    dek: {
      en: "From the craft market to the Inca terraces, at the entrance to the Sacred Valley.",
      es: "Del mercado artesanal a los andenes incas, a la entrada del Valle Sagrado.",
    },
    description: {
      en: "A morning in Písac, Peru: the craft market, Sunday Mass in Quechua and the Inca terraces on the mountain above town.",
      es: "Una mañana en Písac: el mercado artesanal, la misa en quechua de los domingos y los andenes incas que están encima del pueblo.",
    },
    featuredStaySlugs: ["pisac-inn"],
    directoryPath: {
      en: "/en/peru/sacred-valley?neighborhood=pisac-maras",
      es: "/es/peru/sacred-valley?neighborhood=pisac-maras",
    },
    image: "/images/placeholders/stay-01.svg",
    imageAlt: {
      en: "Placeholder image for Písac, not a photograph of the town",
      es: "Marcador visual de Písac, no es una fotografía del pueblo",
    },
  },
  {
    id: "miraflores-vs-barranco",
    slugs: {
      en: "miraflores-vs-barranco-where-to-stay-in-lima",
      es: "miraflores-o-barranco-donde-alojarte-en-lima",
    },
    title: {
      en: "Miraflores vs. Barranco: Where to Stay in Lima",
      es: "¿Miraflores o Barranco? Dónde alojarte en Lima",
    },
    dek: {
      en: "Two coastal neighborhoods, two different Lima evenings.",
      es: "Dos barrios junto al mar, dos maneras distintas de vivir Lima.",
    },
    description: {
      en: "How to choose between Miraflores and Barranco, with curated Lima stays in each neighborhood.",
      es: "Cómo elegir entre Miraflores y Barranco, con estancias curadas en cada barrio.",
    },
    featuredStaySlugs: [
      "hotel-b",
      "second-home-peru",
      "ancestral-hostel-barranco",
      "belmond-miraflores-park",
      "hotel-antigua-miraflores",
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
      en: "Sleeping in a Casona: Lima and Cusco's Historic Houses",
      es: "Dormir en una casona: las casas históricas de Lima y Cusco",
    },
    dek: {
      en: "Courtyards, adobe, and houses that were here long before the hotels.",
      es: "Patios, adobe y casas que estaban aquí mucho antes que los hoteles.",
    },
    description: {
      en: "A guide to historic casona stays in Lima and Cusco, from Barranco to San Blas and the old center.",
      es: "Una guía de casonas históricas en Lima y Cusco, de Barranco a San Blas y el centro antiguo.",
    },
    featuredStaySlugs: [
      "antigua-casona-san-blas",
      "casa-san-blas-boutique-hotel",
      "inkaterra-la-casona",
      "monasterio-a-belmond-hotel",
      "hotel-antigua-miraflores",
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
      en: "Your First Night in Cusco: Altitude, Heating and Where to Sleep",
      es: "Tu primera noche en Cusco: altura, calefacción y dónde dormir bien",
    },
    dek: {
      en: "A slow first evening, a warm room, and a hotel that takes the altitude seriously.",
      es: "Una primera noche con calma, una habitación abrigada y un hotel que se toma en serio la altura.",
    },
    description: {
      en: "Where to sleep on a first night in Cusco, with notes on altitude, heating, and oxygen.",
      es: "Dónde dormir la primera noche en Cusco, con notas sobre altura, calefacción y oxígeno.",
    },
    featuredStaySlugs: [
      "tierra-viva-cusco-san-blas",
      "antigua-casona-san-blas",
      "inkaterra-la-casona",
      "monasterio-a-belmond-hotel",
      "pariwana-hostel-cusco",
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
      en: "Sacred Valley or Cusco? Why the Valley Is a Gentler First Stop",
      es: "¿Valle Sagrado o Cusco? Por qué el valle es mejor para aclimatarte",
    },
    dek: {
      en: "The valley floor sits lower than Cusco, which is why many first nights belong there.",
      es: "El fondo del valle está más bajo que Cusco, y por eso muchas primeras noches caben ahí.",
    },
    description: {
      en: "Why Urubamba and the Sacred Valley floor can be a gentler first stop than Cusco.",
      es: "Por qué Urubamba y el fondo del Valle Sagrado pueden ser una primera parada más suave que Cusco.",
    },
    featuredStaySlugs: [
      "rio-sagrado-a-belmond-hotel",
      "sol-y-luna",
      "tierra-viva-valle-sagrado",
      "aranwa-sacred-valley-hotel-wellness",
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
      en: "Where to Sleep Before Machu Picchu: Ollantaytambo and the Train",
      es: "Dónde dormir antes de Machu Picchu: Ollantaytambo y el tren",
    },
    dek: {
      en: "A night by the platform makes the early train simpler.",
      es: "Una noche junto al andén hace más simple el tren temprano.",
    },
    description: {
      en: "Where to stay in Ollantaytambo the night before the train to Machu Picchu.",
      es: "Dónde alojarte en Ollantaytambo la noche anterior al tren a Machu Picchu.",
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
