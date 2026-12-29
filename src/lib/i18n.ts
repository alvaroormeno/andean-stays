import type { Locale } from "@/lib/site";

export const UI = {
  tagline: { en: "A curated guide to Andean hotels", es: "Una guía curada de hoteles andinos" },
  stays: { en: "Stays", es: "Alojamientos" },
  regions: { en: "Regions", es: "Regiones" },
  journal: { en: "Journal", es: "Revista" },
  guides: { en: "Guides & Activities", es: "Guías y actividades" },
  soon: { en: "Soon", es: "Pronto" },
  skip: { en: "Skip to content", es: "Saltar al contenido" },
  heroKicker: {
    en: "Peru · Lima, Cusco & the Sacred Valley",
    es: "Perú · Lima, Cusco y el Valle Sagrado",
  },
  heroTitle: {
    en: "Curated stays across the Andes, starting in Peru.",
    es: "Estancias curadas en los Andes, comenzando por Perú.",
  },
  heroLead: {
    en: "A small, considered directory of places worth sleeping in — grouped by region, neighborhood, and budget.",
    es: "Un directorio pequeño y cuidado de lugares donde vale la pena dormir, agrupados por región, barrio y presupuesto.",
  },
  allPeru: { en: "All Peru", es: "Todo Perú" },
  directory: { en: "The directory", es: "El directorio" },
  directoryTitle: {
    en: "Stays we would send a friend to",
    es: "Estancias que recomendaríamos a un amigo",
  },
  region: { en: "Region", es: "Región" },
  neighborhood: { en: "Neighborhood", es: "Barrio" },
  budget: { en: "Budget", es: "Presupuesto" },
  vibe: { en: "Vibe", es: "Estilo" },
  all: { en: "All", es: "Todos" },
  clear: { en: "Clear", es: "Limpiar" },
  viewStay: { en: "View stay", es: "Ver estancia" },
  why: { en: "Why we picked it", es: "Por qué lo elegimos" },
  goodToKnow: { en: "Good to know", es: "Para tener en cuenta" },
  checkRates: { en: "Check rates →", es: "Ver tarifas →" },
  empty: {
    en: "No stays match these filters. Clear them to see the full Peru edit.",
    es: "Ninguna estancia coincide con estos filtros. Límpialos para ver toda la selección de Perú.",
  },
  journalKicker: { en: "Journal", es: "Revista" },
  journalTitle: { en: "Notes for planning the trip", es: "Notas para planear el viaje" },
  journalLead: {
    en: "Short guides that send you straight into a filtered view of the directory.",
    es: "Guías cortas que te llevan directo a una vista filtrada del directorio.",
  },
  read: { en: "Read the guide", es: "Leer la guía" },
  featuredStays: { en: "Featured stays", es: "Estancias destacadas" },
  openDirectory: { en: "Open the filtered directory", es: "Abrir el directorio filtrado" },
  photoCredits: { en: "Photo credits", es: "Créditos de fotos" },
  altitudeNote: {
    en: "Altitude-Friendly means the stay is in a Sacred Valley town lower than Cusco city, or the property publicly confirms oxygen support or an on-site hyperbaric chamber.",
    es: "Ideal para la altura significa que la estancia está en un pueblo del Valle Sagrado más bajo que la ciudad de Cusco, o que el establecimiento confirma públicamente apoyo de oxígeno o una cámara hiperbárica en el lugar.",
  },
  photoNote: {
    en: "Stay cards use editorial placeholders until licensed hotel photographs are added. They are not photographs of each property.",
    es: "Las tarjetas usan marcadores editoriales hasta que se agreguen fotografías con licencia. No son fotos de cada hotel.",
  },
  budgetNote: {
    en: "Budget bands are approximate editorial guidance in USD per night, not checked live rates.",
    es: "Los rangos de presupuesto son una guía editorial aproximada en dólares por noche, no tarifas verificadas en vivo.",
  },
  footerDisclosure: {
    en: "Andean Stays may earn a commission if you book through a partner link. That never changes which stays we list, or the order we list them in.",
    es: "Andean Stays puede recibir una comisión si reservas a través de un enlace de un socio. Eso nunca cambia qué estancias listamos ni el orden en que aparecen.",
  },
  footerLine: {
    en: "Andean Stays · andeanstays.com · A curated guide to hotels in the Andes",
    es: "Andean Stays · andeanstays.com · Una guía curada de hoteles en los Andes",
  },
  peruTitle: { en: "Peru stays", es: "Estancias en Perú" },
  peruLead: {
    en: "Twenty-seven hand-picked places across Lima, Cusco, and the Sacred Valley.",
    es: "Veintisiete lugares elegidos a mano en Lima, Cusco y el Valle Sagrado.",
  },
  regionsEyebrow: { en: "Peru", es: "Perú" },
  regionsTitle: {
    en: "Where to go in Peru",
    es: "¿A qué parte del Perú vas?",
  },
  regionsIntro: {
    en: "Pick the place first, then the hotel. Here's what each one is like and who might enjoy it most.",
    es: "Te contamos cómo es cada lugar y a quién le puede gustar más, para que después elijas el hotel.",
  },
  regionsMetaTitle: {
    en: "Where to Go in Peru: Lima, Cusco or the Sacred Valley",
    es: "Lima, Cusco o Valle Sagrado: a dónde ir en el Perú",
  },
  regionsMetaDescription: {
    en: "What Lima, Cusco and the Sacred Valley are like, who each one suits, and the hotels we recommend in each.",
    es: "Cómo son Lima, Cusco y el Valle Sagrado, a quién le conviene cada lugar y qué hoteles recomendamos.",
  },
  goodFor: { en: "Good for", es: "Ideal para" },
  hotelCountOne: { en: "hotel", es: "hotel" },
  hotelCountMany: { en: "hotels", es: "hoteles" },
  backToDirectory: { en: "Back to the directory", es: "Volver al directorio" },
  language: { en: "Language", es: "Idioma" },
  country: { en: "Country", es: "País" },
  stayCountOne: { en: "stay", es: "estancia" },
  stayCountMany: { en: "stays", es: "estancias" },
  notFoundTitle: { en: "This page is not in the edit", es: "Esta página no está en la selección" },
  notFoundBody: {
    en: "The stay, region, or guide you asked for is not on Andean Stays.",
    es: "La estancia, región o guía que buscas no está en Andean Stays.",
  },
  home: { en: "Home", es: "Inicio" },
} as const;

export function t<K extends keyof typeof UI>(key: K, locale: Locale): string {
  return UI[key][locale];
}

export function stayCountLabel(count: number, locale: Locale): string {
  const noun = count === 1 ? t("stayCountOne", locale) : t("stayCountMany", locale);
  return `${count} ${noun}`;
}

export function hotelCountLabel(count: number, locale: Locale): string {
  const noun = count === 1 ? t("hotelCountOne", locale) : t("hotelCountMany", locale);
  return `${count} ${noun}`;
}

export const REGION_GUIDE = {
  lima: {
    body: {
      en: "The capital sits right on the Pacific. We'd stay in Barranco, a small district of old houses, galleries and bars, with a clifftop walk that leads to Miraflores next door.",
      es: "Una capital con el mar al lado. Nosotros nos quedaríamos en Barranco, un distrito pequeño con casonas antiguas, galerías y bares, desde donde puedes ir por el malecón hasta Miraflores.",
    },
    goodFor: {
      en: "a few days of good food, art and sea views.",
      es: "comer rico, ver arte y pasear frente al mar.",
    },
    seeHotels: {
      en: "See hotels in Lima",
      es: "Ver hoteles en Lima",
    },
  },
  cusco: {
    body: {
      en: "Hotels here can be inside colonial houses, and some still have Inca walls. The streets near the Plaza de Armas are the easiest to walk; San Blas is prettier in places, but it's a climb. At about 3,400 meters, it's worth taking the first day slowly.",
      es: "Aquí puedes dormir en una casona colonial, y algunas conservan muros incas. Cerca de la Plaza de Armas se camina con más facilidad; San Blas tiene mucho encanto, pero hay que subir. La ciudad está a unos 3400 metros de altura, así que vale la pena tomarse el primer día con calma.",
    },
    goodFor: {
      en: "history, and seeing the main sights on foot.",
      es: "quienes disfrutan la historia y quieren recorrer el centro a pie.",
    },
    seeHotels: {
      en: "See hotels in Cusco",
      es: "Ver hoteles en Cusco",
    },
  },
  "sacred-valley": {
    body: {
      en: "The valley towns are lower than Cusco: Urubamba is at about 2,870 meters and Ollantaytambo at about 2,790. Around Urubamba you'll find hotels with gardens and mountain views. Ollantaytambo is handy if you're taking the train to Machu Picchu.",
      es: "Sus pueblos están a menor altura que Cusco: Urubamba queda a unos 2870 metros y Ollantaytambo, a unos 2790. En los alrededores de Urubamba hay hoteles con jardines y vista a las montañas, y Ollantaytambo te conviene si vas a tomar el tren a Machu Picchu.",
    },
    goodFor: {
      en: "your first nights in the mountains, or a slower few days with family.",
      es: "las primeras noches en la sierra o unos días tranquilos en familia.",
    },
    seeHotels: {
      en: "See hotels in the Sacred Valley",
      es: "Ver hoteles en el Valle Sagrado",
    },
  },
} as const;
