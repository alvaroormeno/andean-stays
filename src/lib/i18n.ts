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
  phase: { en: "Coming in Phase 2", es: "Próximamente en la Fase 2" },
  phaseTitle: { en: "Room to grow, once v1 is live", es: "Espacio para crecer cuando v1 esté publicado" },
  guidesTitle: { en: "Local Guides & Paid Activities", es: "Guías locales y actividades de pago" },
  guidesBody: {
    en: "A later tab for trusted local guides and bookable experiences around each stay.",
    es: "Una pestaña posterior para guías locales de confianza y experiencias reservables cerca de cada estancia.",
  },
  partnersTitle: { en: "Featured Boutique Partners", es: "Socios boutique destacados" },
  partnersBody: {
    en: "A quiet featured slot for small hotels that want to be seen first, without crowding the edit.",
    es: "Un espacio destacado y discreto para hoteles pequeños que quieran aparecer primero, sin saturar la selección.",
  },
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
