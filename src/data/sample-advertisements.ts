import type { Announcement } from "@/lib/news";
import { photo } from "./edition-extras";

export const sampleAdvertisements = {
  tourism: {
    id: "muestra-turismo",
    title: "Un fin de semana en Vacas",
    message: "Lagunas, cascadas y caminos de altura. Encuentra ideas para tu próxima visita.",
    image: photo("lagunas"),
    imageAlt: "Orilla verde de una laguna de Vacas",
    href: "/noticias/turismo-y-patrimonio-natural-de-vacas",
    placement: "home",
  },
  food: {
    id: "muestra-gastronomia",
    title: "Sabores de altura",
    message: "Pejerrey, papa y llajua. Descubre los sabores que se sirven en las mesas de Vacas.",
    image: photo("cocina"),
    imageAlt: "Un plato de pescado con acompañamientos",
    href: "/noticias/el-pejerrey-sabores-de-vacas",
    placement: "home",
  },
  produce: {
    id: "muestra-productores",
    title: "Del campo a tu mesa",
    message: "Conoce el trabajo de las familias que cultivan la papa y sostienen la producción local.",
    image: photo("agricultura"),
    imageAlt: "Productora local con dos papas en las manos",
    href: "/noticias/papa-ganaderia-y-trabajo-del-campo-sostienen-la-economia",
    placement: "article",
  },
} satisfies Record<string, Announcement>;
