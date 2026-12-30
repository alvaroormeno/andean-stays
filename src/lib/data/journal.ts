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
    id: "historic-casonas",
    slugs: {
      en: "the-casonas-of-lima-and-cusco",
      es: "las-casonas-de-lima-y-cusco",
    },
    title: {
      en: "The Casonas of Lima and Cusco",
      es: "Las casonas de Lima y de Cusco",
    },
    dek: {
      en: "Courtyards, wooden balconies, and colonial houses built on Inca walls.",
      es: "Patios, balcones de madera y casas coloniales levantadas sobre muros incas.",
    },
    description: {
      en: "The casonas of Lima and Cusco: box balconies, courtyards, the 1746 earthquake and the colonial houses built on Inca walls.",
      es: "Las casonas de Lima y de Cusco: balcones de cajón, patios, el terremoto de 1746 y las casas coloniales levantadas sobre muros incas.",
    },
    featuredStaySlugs: [
      "hotel-antigua-miraflores",
      "palacio-del-inka-a-luxury-collection-hotel",
      "monasterio-a-belmond-hotel",
      "casa-san-blas-boutique-hotel",
    ],
    directoryPath: {
      en: "/en?vibe=historic-casona#stays",
      es: "/es?vibe=historic-casona#stays",
    },
    image: "/images/destinations/san-blas-street.jpg",
    imageAlt: {
      en: "A cobbled street in San Blas, Cusco, lined with colonial walls and wooden balconies",
      es: "Una calle empedrada de San Blas, en Cusco, entre muros coloniales y balcones de madera",
    },
  },
  {
    id: "miraflores-vs-barranco",
    slugs: {
      en: "miraflores-and-barranco",
      es: "miraflores-y-barranco",
    },
    title: {
      en: "Miraflores and Barranco, Side by Side",
      es: "Miraflores y Barranco, uno al lado del otro",
    },
    dek: {
      en: "An adobe pyramid among apartment buildings, a row of parks above the sea and two old resort towns with a ravine between them.",
      es: "Una huaca entre edificios, una fila de parques frente al mar y dos antiguos balnearios separados por una quebrada.",
    },
    description: {
      en: "Miraflores and Barranco, Lima: Huaca Pucllana, the clifftop parks and two old resort towns separated by a ravine.",
      es: "Miraflores y Barranco: la Huaca Pucllana, los parques frente al mar y dos antiguos balnearios separados por una quebrada.",
    },
    featuredStaySlugs: ["belmond-miraflores-park"],
    directoryPath: {
      en: "/en/peru/lima",
      es: "/es/peru/lima",
    },
    image: "/images/destinations/barranco-bridge.jpg",
    imageAlt: {
      en: "The Puente de los Suspiros in Barranco, Lima",
      es: "El Puente de los Suspiros en Barranco, Lima",
    },
  },
  {
    id: "first-night-cusco",
    slugs: {
      en: "a-first-afternoon-in-cusco",
      es: "la-primera-tarde-en-cusco",
    },
    title: {
      en: "A First Afternoon in Cusco",
      es: "La primera tarde en Cusco",
    },
    dek: {
      en: "A square that was already the heart of the Inca city, a stone wall two blocks away and a century-old market for the next morning.",
      es: "Una plaza que ya era el centro de la ciudad inca, un muro de piedra a dos cuadras y un mercado centenario para la mañana siguiente.",
    },
    description: {
      en: "A first afternoon in Cusco: the Plaza de Armas, the Inca wall on Hatun Rumiyoc and the San Pedro market for the next morning.",
      es: "La primera tarde en Cusco: la Plaza de Armas, el muro inca de Hatun Rumiyoc y el mercado de San Pedro para la mañana siguiente.",
    },
    featuredStaySlugs: ["tierra-viva-cusco-centro"],
    directoryPath: {
      en: "/en/peru/cusco",
      es: "/es/peru/cusco",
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
      en: "the-river-and-cornfields-of-the-sacred-valley",
      es: "el-rio-y-los-maizales-del-valle-sagrado",
    },
    title: {
      en: "The River and Cornfields of the Sacred Valley",
      es: "El río y los maizales del Valle Sagrado",
    },
    dek: {
      en: "A river with several names, fields of white corn and the towns around Urubamba.",
      es: "Un río con varios nombres, chacras de choclo blanco y los pueblos alrededor de Urubamba.",
    },
    description: {
      en: "The Sacred Valley river, the white cornfields and the towns around Urubamba.",
      es: "El río del Valle Sagrado, los maizales de choclo blanco y los pueblos alrededor de Urubamba.",
    },
    featuredStaySlugs: ["rio-sagrado-a-belmond-hotel"],
    directoryPath: {
      en: "/en/peru/sacred-valley",
      es: "/es/peru/sacred-valley",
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
      en: "ollantaytambo-an-inca-town-where-people-still-live",
      es: "ollantaytambo-un-pueblo-inca-que-sigue-habitado",
    },
    title: {
      en: "Ollantaytambo, an Inca Town Where People Still Live",
      es: "Ollantaytambo, un pueblo inca que sigue habitado",
    },
    dek: {
      en: "Narrow streets, channels where water still runs and the train that follows the river to Machu Picchu.",
      es: "Calles angostas, canales por los que todavía corre el agua y el tren que sigue el río hasta Machu Picchu.",
    },
    description: {
      en: "Ollantaytambo’s narrow streets, the Inca water channels and the train that follows the river to Machu Picchu.",
      es: "Las calles angostas de Ollantaytambo, los canales por los que todavía corre el agua y el tren que sigue el río hasta Machu Picchu.",
    },
    featuredStaySlugs: ["el-albergue-ollantaytambo"],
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
