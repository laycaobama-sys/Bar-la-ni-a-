/**
 * Cerrajeros, capítulo uno — content architecture.
 * This source is an editable proposal built from public menu evidence and must be validated by La Niña before publication.
 */
export type AllergenKey = "pendiente" | "gluten" | "crustaceos" | "huevo" | "pescado" | "cacahuetes" | "soja" | "lacteos" | "frutos-secos" | "apio" | "mostaza" | "sesamo" | "sulfitos" | "altramuces" | "moluscos";

export const allergenLabels: Record<AllergenKey, string> = {
  pendiente: "Ficha de alérgenos pendiente de validar",
  gluten: "Gluten", crustaceos: "Crustáceos", huevo: "Huevo", pescado: "Pescado", cacahuetes: "Cacahuetes", soja: "Soja", lacteos: "Lácteos", "frutos-secos": "Frutos de cáscara", apio: "Apio", mostaza: "Mostaza", sesamo: "Sésamo", sulfitos: "Sulfitos", altramuces: "Altramuces", moluscos: "Moluscos",
};

export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  note?: string;
  allergens?: AllergenKey[];
};

export type MenuSection = {
  id: string;
  chapter: string;
  title: string;
  intro: string;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "desayunos",
    chapter: "01",
    title: "Desayunos",
    intro: "Primera luz, barra abierta.",
    items: [
      { name: "Barrita con tomate", price: "2,90 €" },
      { name: "Croissant a la plancha", description: "Mantequilla y mermelada", price: "3,20 €" },
      { name: "Media barrita de jamón ibérico", price: "4,50 €" },
      { name: "Media barrita de aguacate", price: "4,50 €" },
      { name: "Pincho de tortilla", price: "4,50 €" },
      { name: "Revuelto de la casa", price: "4,90 €" },
      { name: "Bocata", price: "5,50 €" },
      { name: "Sándwich", price: "5,50 €" },
      { name: "Zumo de naranja natural", price: "2,20 €", note: "complemento" },
    ],
  },
  {
    id: "compartir",
    chapter: "02",
    title: "Para compartir",
    intro: "Raciones que piden otra ronda.",
    items: [
      { name: "Pincho de tortilla", price: "4,50 €" },
      { name: "Patatas Braviolis", price: "9,00 €" },
      { name: "Provolone", price: "9,00 €" },
      { name: "Pimientos del Padrón", price: "9,00 €" },
      { name: "Callos con garbanzos", price: "10,00 €" },
      { name: "Migas alcalaínas", price: "12,00 €" },
      { name: "Alitas de pollo BBQ", price: "12,00 €" },
      { name: "Huevos rotos con jamón", price: "12,00 €" },
      { name: "Champiñones con jamón", price: "12,00 €" },
      { name: "Croquetas de jamón ibérico", description: "6 unidades", price: "12,00 €" },
      { name: "Croquetas de la abuela", description: "6 unidades", price: "14,00 €" },
      { name: "Gambas al ajillo", price: "14,00 €" },
      { name: "Lacón a la gallega", price: "14,00 €" },
      { name: "Torreznos de Soria", price: "14,90 €" },
      { name: "Tortilla completa", price: "15,00 €" },
      { name: "Tortilla de queso de cabra", price: "18,00 €" },
      { name: "Pulpo a la gallega", price: "21,00 €" },
      { name: "Postres del día", price: "6,50 €" },
    ],
  },
  {
    id: "fresquito",
    chapter: "03",
    title: "Algo fresquito",
    intro: "Para bajar el ritmo y subir el apetito.",
    items: [
      { name: "Ensaladilla", price: "9,00 €" },
      { name: "Burrata de la casa", price: "14,00 €" },
      { name: "Ensalada mixta", price: "12,00 €" },
      { name: "Ensalada de la casa", price: "14,00 €" },
    ],
  },
  {
    id: "tostas",
    chapter: "04",
    title: "Tostas",
    intro: "Cinco maneras de no pedir solo una.",
    items: [
      { name: "Atún y pimientos asados", description: "Sobre queso crema", price: "8,00 €" },
      { name: "Rulo de cabra", description: "Cebolla caramelizada y balsámico", price: "8,00 €" },
      { name: "Jamón de bodega", description: "Tomate rallado y AOVE", price: "8,00 €" },
      { name: "Salmón", description: "Queso crema, eneldo y alcaparras", price: "9,00 €" },
      { name: "Solomillo", description: "Brie, cebolla caramelizada y miel mostaza", price: "9,00 €" },
    ],
  },
  {
    id: "cocteles",
    chapter: "05",
    title: "Cócteles & copas",
    intro: "Cuando la conversación pide quedarse.",
    items: [
      { name: "Mojito", price: "10,00 €" },
      { name: "Daiquiri", price: "10,00 €" },
      { name: "Porn Star Martini", price: "11,00 €" },
      { name: "Piña Colada", price: "10,00 €" },
      { name: "Espresso Martini", price: "9,00 €" },
      { name: "Sex on the Beach", price: "10,00 €" },
      { name: "Aperol Spritz", price: "8,00 €" },
      { name: "Negroni", price: "10,00 €" },
      { name: "Caipiriña", price: "10,00 €" },
      { name: "Caipiroska", price: "10,00 €" },
      { name: "Bloody Mary", price: "12,00 €" },
      { name: "Margarita", price: "12,00 €" },
      { name: "Cosmopolitan", price: "12,00 €" },
      { name: "San Francisco", description: "Sin alcohol", price: "9,00 €" },
      { name: "Jarra de sangría", price: "17,00 €" },
      { name: "Degustación La Pinta", price: "20,00 €" },
    ],
  },
];

export const businessDetails = {
  name: "La Niña Bar de Tapas",
  address: "C. Cerrajeros, 6 · 28801 Alcalá de Henares",
  phone: "+34 624 86 25 98",
  phoneHref: "tel:+34624862598",
  whatsappHref: "https://wa.me/34624862598?text=Hola%20La%20Ni%C3%B1a%2C%20quisiera%20consultar%20una%20reserva.",
  whatsappStatus: "Canal sujeto a confirmación del restaurante",
  mapHref: "https://www.google.com/maps/search/?api=1&query=La+Ni%C3%B1a+Bar+de+Tapas%2C+C.+Cerrajeros%2C+6%2C+28801+Alcal%C3%A1+de+Henares%2C+Madrid%2C+Espa%C3%B1a",
  reserveHref: "https://reservation.dish.co/widget/hp/2e54e7b3b9cdba5e624b9545f0f9bd9e/",
  orderHref: "https://www.just-eat.es/restaurants-la-nina-bar-tapas-alcala-de-henares/menu",
  hours: [
    ["Lunes", "09:30–16:00 · 18:00–00:00"],
    ["Martes", "09:30–16:00 · 18:00–00:00"],
    ["Miércoles", "Cerrado"],
    ["Jueves", "09:30–16:00 · 18:00–00:00"],
    ["Viernes", "09:30–16:00 · 18:00–02:30"],
    ["Sábado", "11:00–02:30"],
    ["Domingo", "11:00–00:00"],
  ],
};

export type ServiceSlot = { open: string; close: string };
export type SpecialServiceDay = { label: string; slots: ServiceSlot[]; note?: string };

/** Horario publicado. Las franjas nocturnas con cierre menor que apertura continúan al día siguiente. */
export const regularServiceHours: Record<number, ServiceSlot[]> = {
  1: [{ open: "09:30", close: "16:00" }, { open: "18:00", close: "00:00" }],
  2: [{ open: "09:30", close: "16:00" }, { open: "18:00", close: "00:00" }],
  3: [],
  4: [{ open: "09:30", close: "16:00" }, { open: "18:00", close: "00:00" }],
  5: [{ open: "09:30", close: "16:00" }, { open: "18:00", close: "02:30" }],
  6: [{ open: "11:00", close: "02:30" }],
  0: [{ open: "11:00", close: "00:00" }],
};

/** Añadir únicamente cambios confirmados por el restaurante, con fecha ISO YYYY-MM-DD. */
export const specialServiceHours: Record<string, SpecialServiceDay> = {};

export const socialProfiles = {
  tiktok: { href: "https://www.tiktok.com/@laninabardetapas", label: "TikTok · @laninabardetapas", verified: true },
  instagram: { href: "https://www.instagram.com/laninabardetapas?igsi=djF0cmw1OWs4am14", label: "Instagram · @laninabardetapas", verified: true },
};

/** Festivos nacionales comunes de 2026; no implican por sí solos que el local permanezca cerrado. */
export const nationalHolidays2026: Record<string, string> = {
  "2026-01-01": "Año Nuevo",
  "2026-01-06": "Epifanía del Señor",
  "2026-04-03": "Viernes Santo",
  "2026-05-01": "Fiesta del Trabajo",
  "2026-08-15": "Asunción de la Virgen",
  "2026-10-12": "Fiesta Nacional de España",
  "2026-12-08": "Inmaculada Concepción",
  "2026-12-25": "Natividad del Señor",
};

/** Plantilla de consulta. Sustituir 'pendiente' por datos de cocina antes de comunicar alérgenos como definitivos. */
export const allergenTableExample = [
  { product: "Pincho de tortilla", allergens: ["pendiente"] as AllergenKey[], note: "Completar con ficha de cocina" },
  { product: "Patatas Braviolis", allergens: ["pendiente"] as AllergenKey[], note: "Completar con ficha de cocina" },
  { product: "Migas alcalaínas", allergens: ["pendiente"] as AllergenKey[], note: "Completar con ficha de cocina" },
  { product: "Tosta de salmón", allergens: ["pendiente"] as AllergenKey[], note: "Completar con ficha de cocina" },
  { product: "Margarita", allergens: ["pendiente"] as AllergenKey[], note: "Completar con ficha de bar" },
];
