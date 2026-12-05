import type { NewsStory } from "./news";

export const photo = (name: string) => `/images/vacas/fotos/${name}.webp`;

export const originalPhotos: Record<string, string> = {
  cover: "portada",
  demography: "demografia",
  territory: "municipio",
  migration: "migracion",
  drought: "siembra",
  agriculture: "agricultura",
  water: "cisterna",
  church: "iglesia",
  "santa-barbara": "santa",
  memory: "laguna",
  youth: "educacion",
  paredones: "paredones",
  priorities: "autoridades",
  investment: "municipal",
  puya: "puya",
  lagoons: "lagunas",
  tourism: "cascada",
};

export const photoCredits: Record<string, string> = {
  agricultura: "Ministerio de Educación",
  cisterna: "Visión 360",
  santa: "Opinión",
  paredones: "INIAM–UMSS (2011)",
  autoridades: "Informa Bolivia",
  puya: "Wilmer (Willaq) / Wikimedia Commons",
  cascada: "Opinión",
  cabanas: "Bolivia 360",
};

export const photoDescriptions: Record<string, string> = {
  portada: "Laguna de Vacas entre laderas verdes y montañas, bajo un cielo nublado",
  demografia: "Vivienda de adobe en un terreno abierto de Vacas",
  municipio: "Letras de colores en el letrero del municipio de Vacas",
  migracion: "Calle sin pavimentar entre viviendas del municipio",
  siembra: "Familias caminan entre surcos de una parcela agrícola",
  agricultura: "Una productora sostiene dos papas en sus manos",
  cisterna: "Vecinos reúnen recipientes para recibir agua de una cisterna",
  iglesia: "Fachada de la iglesia de Santa Bárbara",
  santa: "Imagen de Santa Bárbara vestida para la celebración",
  laguna: "Laguna rodeada por montañas y orillas de pasto",
  educacion: "Edificio educativo de dos plantas en Vacas",
  paredones: "Muros de piedra del sitio arqueológico de Paredones",
  autoridades: "Autoridad municipal habla junto a un arreglo de flores",
  municipal: "Fachada del edificio de la Alcaldía de Vacas",
  puya: "Puya raimondii con su inflorescencia entre montañas",
  lagunas: "Visitante junto a la orilla de una laguna de Vacas",
  cascada: "Caída de agua entre paredes de roca en Vacas",
};

type EditionNote = Omit<NewsStory, "id" | "archiveOnly">;
const supplements: EditionNote[] = [
  {
    slug: "represa-vacas-kuchu-chiwalaki",
    title: "La represa de Vacas acumula retrasos y su entrega se proyecta para 2027",
    category: "Municipal",
    page: 6,
    excerpt: "El alcalde informó que la obra alcanzó el 56 % de avance y busca mejorar el acceso al riego de cinco comunidades.",
    body: [
      "La represa Vacas Kuchu–Chiwalaki no cumplió el plazo de entrega previsto para abril de 2026. En una entrevista del 30 de noviembre, el alcalde Ramiro González señaló que la obra había alcanzado el 56 % de avance.",
      "El alcalde proyectó que la construcción podría concluir entre marzo y abril de 2027. El proyecto busca mejorar el acceso al riego de cinco comunidades afectadas por la escasez de agua.",
    ],
    image: photo("represa"),
    imageAlt: "Terreno y caminos de la obra de la represa Vacas Kuchu–Chiwalaki",
    featured: true,
    readTime: "1 min",
  },
  {
    slug: "el-pejerrey-sabores-de-vacas",
    title: "Sabores de Vacas: el pejerrey, un tesoro gastronómico del municipio",
    category: "Cultura",
    page: 7,
    excerpt: "El pescado de Acero Khocha se sirve con papa, quesillo y llajua. Su pesca depende del cuidado de la laguna.",
    body: [
      "El pejerrey de Acero Khocha es uno de los sabores representativos de Vacas. Según el reportaje de Red Uno citado en el impreso, suele servirse con papa cocida, quesillo y llajua.",
      "María Lourdes Valdivia explicó que la pesca se restringe temporalmente durante la veda para evitar el agotamiento del recurso antes de la Feria del Pescado.",
      "La edición también recoge el caso de La Dorita, un emprendimiento junto a la laguna Pilahuito que vincula la producción agrícola con la comida que ofrece a visitantes.",
    ],
    image: photo("cocina"),
    imageAlt: "Una mujer presenta un plato de pejerrey con acompañamientos",
    readTime: "1 min",
  },
  {
    slug: "editorial-la-voz-de-vacas",
    title: "Editorial: por qué nace La Voz de Vacas",
    category: "Editorial",
    page: 2,
    excerpt: "Un periódico para escuchar a sus comunidades, contar sus logros y visibilizar sus necesidades.",
    body: [
      "Vacas es un municipio de Cochabamba lleno de riqueza natural, tradición, cultura y gente trabajadora. Sin embargo, también enfrenta desafíos relacionados con el agua, la educación, la salud, los caminos y las oportunidades laborales.",
      "Ante esta realidad, nace La Voz de Vacas, un periódico comprometido con informar, escuchar y dar visibilidad a las necesidades, logros y aspiraciones de sus comunidades. Su propósito es promover el diálogo, fortalecer la identidad local y contribuir al desarrollo del municipio mediante un periodismo responsable, claro y cercano a la población.",
    ],
    image: photo("pueblo"),
    imageAlt: "Vista del municipio de Vacas entre montañas",
    readTime: "1 min",
  },
];

export const additionalStories: NewsStory[] = supplements.map((story) => ({
  ...story,
  id: story.slug,
  archiveOnly: true,
}));

export const relatedPhotos: Record<string, string[]> = {
  "vacas-municipio-de-lagunas-montanas-e-historia": ["alcaldia", "paisaje", "pueblo"],
  "estudiar-trabajar-o-marcharse": ["escuela"],
  "turismo-y-patrimonio-natural-de-vacas": ["cabanas", "laguna"],
};
