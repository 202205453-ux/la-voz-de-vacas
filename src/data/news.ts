export type NewsStory = {
  id: string;
  slug: string;
  title: string;
  category: string;
  page: number;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt?: string;
  imageCredit?: string;
  archiveOnly?: boolean;
  kicker?: string;
  featured?: boolean;
  readTime: string;
};

export const editorialTeam = [
  "Huarachi Andrea Arze",
  "Rios Zarate Ruben",
  "Ruck Torrico Raphael",
  "Vargas Huarayo Zulma",
];

export const newspaper = {
  name: "La Voz de Vacas",
  place: "Vacas, Cochabamba",
  edition: "Año 01 · N° 001 · 5 de diciembre de 2026",
  course: "Comunicación Social · Periodismo Digital 1",
  professor: "Mgr. Juan Carlos Soto Pareja",
  description:
    "Un periódico local para escuchar las historias, los retos y el patrimonio vivo de Vacas.",
};

const pageImage = (page: number) => `/images/vacas/page-${String(page).padStart(2, "0")}.jpg`;

export const localStories: NewsStory[] = [
  {
    id: "cover",
    slug: "vacas-tierra-de-lagunas-y-paisajes-por-descubrir",
    title: "Vacas, tierra de lagunas y paisajes por descubrir",
    category: "Portada",
    page: 1,
    kicker: "EDICIÓN 01",
    excerpt:
      "Su riqueza natural, sus cascadas y sus paisajes andinos hacen del municipio un destino con gran potencial turístico en Cochabamba.",
    body: [
      "En el sudeste de Cochabamba, Vacas reúne lagunas, montañas y comunidades rurales en un territorio donde el paisaje de altura acompaña la vida cotidiana.",
      "La papa, la ganadería y el trabajo familiar sostienen buena parte de la economía local, mientras la memoria de sus fiestas y sus caminos mantiene viva la identidad vaqueña.",
      "Esta primera edición de La Voz de Vacas reúne historias de comunidad, cultura, ambiente y turismo para mirar el municipio desde sus propias voces.",
    ],
    image: pageImage(1),
    featured: true,
    readTime: "4 min",
  },
  {
    id: "demography",
    slug: "vacas-perdio-mas-de-4000-habitantes-en-23-anos",
    title: "Vacas perdió más de 4.000 habitantes en 23 años y la migración preocupa a sus autoridades",
    category: "Demografía",
    page: 2,
    excerpt: "El alcalde atribuye parte del fenómeno a la falta de empleo y oportunidades educativas.",
    body: [
      "El municipio de Vacas registró una reducción de 4.102 habitantes entre los censos de 2001 y 2024. La población pasó de 12.511 personas en 2001 a 8.940 en 2012 y 8.409 en 2024, una disminución acumulada cercana al 33%.",
      "El descenso no fue uniforme: entre 2001 y 2012 se perdieron 3.571 habitantes y entre 2012 y 2024 la reducción fue de 531 personas. La tendencia continúa, aunque a un ritmo menor en el último intervalo censal.",
      "El alcalde Ramiro González relacionó la migración con la búsqueda de empleo y mejores condiciones para que los jóvenes continúen sus estudios. La edición también recoge la memoria de María Lourdes Valdivia, residente de Vacas desde hace 56 años.",
      "La nota utiliza los datos censales del INE. La cifra aproximada citada por el alcalde en la entrevista es distinta y su explicación sobre la migración no permite atribuirle por sí sola todo el descenso.",
    ],
    image: pageImage(2),
    readTime: "3 min",
  },
  {
    id: "territory",
    slug: "vacas-municipio-de-lagunas-montanas-e-historia",
    title: "Vacas: un municipio de lagunas, montañas e historia en el corazón de Cochabamba",
    category: "Historia",
    page: 3,
    excerpt: "A 88 kilómetros de Cochabamba, este territorio de altura combina paisajes naturales y comunidades rurales.",
    body: [
      "Vacas se encuentra en la provincia Arani, a unos 88 kilómetros de la ciudad de Cochabamba y aproximadamente a 3.400 metros sobre el nivel del mar. Sus distritos son Vacas, Cañadas, Paredones y Rodeo.",
      "El territorio presenta zonas que superan los 4.000 metros, caminos rurales y condiciones geográficas que influyen en la producción y en la vida de sus comunidades. Las lagunas y serranías forman parte de la imagen que caracteriza al municipio.",
      "Para llegar desde Cochabamba se atraviesan Paracaya, Punata y Arani. El viaje dura alrededor de dos horas y requiere confirmar horarios, tarifas y retornos con los transportistas.",
    ],
    image: pageImage(3),
    readTime: "4 min",
  },
  {
    id: "migration",
    slug: "falta-de-oportunidades-empuja-a-familias-y-jovenes",
    title: "La falta de oportunidades empuja a familias y jóvenes a dejar Vacas",
    category: "Economía",
    page: 4,
    excerpt: "La búsqueda de empleo, estudios y mejores ingresos aparece entre las razones de la migración.",
    body: [
      "La falta de empleo y las limitadas oportunidades de producción llevan a habitantes de Vacas a buscar mejores condiciones de vida en otras ciudades y departamentos.",
      "La migración preocupa a vecinos que observan cómo el pueblo pierde población y actividad comunitaria. La continuidad de la educación, el acceso a servicios y la generación de ingresos aparecen como desafíos relacionados.",
      "La edición plantea que fortalecer la producción y abrir caminos hacia las comunidades puede ayudar a crear oportunidades para quienes desean permanecer en el municipio.",
    ],
    image: pageImage(4),
    readTime: "3 min",
  },
  {
    id: "drought",
    slug: "sequia-retrasa-siembra-y-heladas-amenazan-cosechas",
    title: "Las heladas golpean la producción agrícola y preocupan a las familias campesinas",
    category: "Ambiente",
    page: 4,
    excerpt: "La asistencia gestionada ante Defensa Civil incluye tanques, mangueras, politubos y fertilizantes.",
    body: [
      "El alcalde Ramiro González informó el 30 de noviembre de 2026 que una granizada había afectado a 69 familias. Mencionó la papa, la oca y la avena entre los cultivos expuestos a la sequía, las heladas y las granizadas.",
      "Las condiciones climáticas cambiaron el calendario agrícola de varias familias. María Lourdes Valdivia recuerda que antes los sembradíos daban mayores cantidades de papa y que algunas familias ahora recién siembran cerca de diciembre.",
      "Según la información municipal recogida en la edición, la asistencia gestionada ante Defensa Civil y la Unidad de Gestión de Riesgos incluyó tanques, mangueras, politubos y fertilizantes.",
      "El reporte no precisa la superficie dañada ni el valor económico de las pérdidas, por lo que la dimensión del impacto todavía requiere un registro detallado.",
    ],
    image: pageImage(4),
    readTime: "3 min",
  },
  {
    id: "agriculture",
    slug: "papa-ganaderia-y-trabajo-del-campo-sostienen-la-economia",
    title: "La papa, la ganadería y el trabajo del campo sostienen la economía de Vacas",
    category: "Economía",
    page: 5,
    excerpt: "La actividad pecuaria representa el 53,3% y la agrícola el 45,6% del valor bruto de producción municipal.",
    body: [
      "El BDP estima en Bs 58,45 millones el valor bruto de producción municipal de Vacas. La actividad pecuaria representa el 53,3% y la agrícola el 45,6%.",
      "La papa, los cultivos andinos y la crianza de animales se mantienen como actividades familiares que sostienen la economía de las comunidades.",
      "Los testimonios locales también muestran los desafíos para transformar, almacenar y comercializar los productos sin que el esfuerzo de las familias se pierda por falta de caminos o mercados.",
    ],
    image: pageImage(5),
    featured: true,
    readTime: "3 min",
  },
  {
    id: "water",
    slug: "escasez-de-agua-en-vacas",
    title: "La escasez de agua en Vacas: testimonios sobre las dificultades de las comunidades",
    category: "Comunidad",
    page: 6,
    excerpt: "La sequía obliga a recurrir a cisternas, mientras la Alcaldía impulsa nuevos pozos.",
    body: [
      "La escasez de agua continúa afectando al municipio. En noviembre de 2026, Vacas fue incluido en la atención departamental con cisternas y la Alcaldía inició un proceso para perforar un pozo de agua potable en Muyuj Chipa.",
      "El alcalde Ramiro González informó que varias vertientes se habían secado. La edición aclara que las 18 cisternas correspondían a un operativo departamental y no exclusivamente a Vacas.",
      "Para las familias, la falta de lluvia cambia la vida cotidiana: conseguir agua implica más tiempo, organización comunitaria y gastos adicionales.",
    ],
    image: pageImage(6),
    readTime: "4 min",
  },
  {
    id: "church",
    slug: "iglesia-de-santa-barbara-patrimonio-e-identidad",
    title: "La iglesia de Santa Bárbara y la arquitectura tradicional de Vacas",
    category: "Cultura",
    page: 7,
    excerpt: "El templo conserva una historia colonial y destaca por una fachada de rasgos barroco mestizos.",
    body: [
      "En la plaza 4 de Diciembre, la iglesia de Santa Bárbara es uno de los principales referentes históricos y arquitectónicos de Vacas. Sus antecedentes se remontan al periodo colonial y a la atención religiosa de poblaciones del valle.",
      "La construcción forma parte del paisaje del centro poblado y está vinculada con la plaza, las celebraciones religiosas y la memoria colectiva.",
      "En su interior también se resguardan objetos históricos, documentos parroquiales y piezas arqueológicas asociadas a poblaciones precoloniales, según los antecedentes citados por la edición.",
    ],
    image: pageImage(7),
    readTime: "3 min",
  },
  {
    id: "santa-barbara",
    slug: "santa-barbara-festividad-que-reune-fe-y-costumbres",
    title: "Santa Bárbara: la festividad que reúne la fe, las costumbres y la identidad de Vacas",
    category: "Cultura",
    page: 8,
    excerpt: "La patrona del municipio reúne a habitantes, peregrinos y nuevas generaciones cada diciembre.",
    body: [
      "La celebración está dedicada a Santa Bárbara, Virgen y Mártir de Nicomedia, cuya imagen es considerada milagrosa por sus devotos. Cada año, numerosas personas acuden al templo para pedir favores, lluvia para los cultivos y protección frente a los rayos.",
      "De acuerdo con relatos locales, la festividad comienza el 3 de diciembre con actividades religiosas, música y participación de comunidades. La devoción está estrechamente relacionada con las creencias populares y la vida agrícola.",
      "La fiesta también es un espacio de encuentro entre generaciones. Los relatos de Eufronio Roca recuerdan comparsas, guitarras, acordeones y chicha como parte de las costumbres que hoy se practican cada vez menos.",
    ],
    image: pageImage(8),
    featured: true,
    readTime: "4 min",
  },
  {
    id: "memory",
    slug: "memoria-de-los-adultos-mayores-de-vacas",
    title: "La memoria de los adultos mayores: relatos, leyendas y recuerdos del antiguo Vacas",
    category: "Cultura",
    page: 9,
    excerpt: "Las historias de los adultos mayores permiten reconstruir el pasado de una comunidad.",
    body: [
      "Don Eufronio, quien ha vivido más de cinco décadas en el municipio, recuerda un Vacas diferente, con viviendas sencillas, techos de paja y escuelas construidas con adobe.",
      "Su relato destaca una fuerte cultura de disciplina y orden comunitario. También recuerda que las fiestas de Santa Bárbara, Santa Vera Cruz y San Pedro congregaban a visitantes y peregrinos.",
      "La memoria oral conserva prácticas como la preparación de chicha, las comparsas y la música de guitarras y acordeones. Escuchar estos testimonios permite que las nuevas generaciones conozcan la historia cotidiana del pueblo.",
      "En la leyenda de Acero Khocha que cuenta Roca, una vecina es la única que comparte comida con un anciano rechazado durante una boda. Poco después, una inundación cubre el poblado. El impreso recoge este relato como tradición oral.",
    ],
    image: pageImage(9),
    readTime: "3 min",
  },
  {
    id: "youth",
    slug: "estudiar-trabajar-o-marcharse",
    title: "¿Estudiar, trabajar o marcharse? Los desafíos de la juventud en Vacas",
    category: "Educación",
    page: 10,
    excerpt: "Continuar los estudios, aprender un oficio o buscar oportunidades fuera son decisiones que marcan a las nuevas generaciones.",
    body: [
      "En las poblaciones rurales, la educación representa una herramienta importante para la formación, aunque conocer las oportunidades disponibles también permite reflexionar sobre las posibilidades de construir un futuro sin abandonar el lugar de origen.",
      "La edición revisa los espacios educativos del municipio y menciona al Centro de Educación Alternativa Luis Espinal, ubicado en la comunidad de Chaulla Mayu.",
      "El desafío no consiste solamente en garantizar el acceso a clases: también implica conectar la formación con oficios, producción, empleo y proyectos que hagan posible permanecer en Vacas.",
    ],
    image: pageImage(10),
    readTime: "4 min",
  },
  {
    id: "paredones",
    slug: "paredones-y-los-antiguos-caminos-andinos",
    title: "Paredones y los antiguos caminos andinos: huellas de un pasado que espera ser protegido",
    category: "Municipal",
    page: 11,
    excerpt: "Una inspección de la UMSS documentó un camino doble de aproximadamente cinco kilómetros hacia Incallajta.",
    body: [
      "El municipio todavía no cuenta con proyectos específicos para investigar y conservar el sitio arqueológico de Paredones y los antiguos caminos andinos. El alcalde Ramiro González señaló que espera incorporar el tema al Plan Operativo Anual de 2027.",
      "Cerca de Iskayhuasi se identificó un tramo con dos ramales paralelos, muros de piedra, corrales y otras estructuras asociadas. El camino tiene aproximadamente cinco kilómetros y conduce hacia Incallajta.",
      "Proteger este patrimonio permitiría fortalecer la investigación, la educación local y una futura ruta cultural, siempre que se planifique con participación de las comunidades.",
    ],
    image: pageImage(11),
    readTime: "4 min",
  },
  {
    id: "priorities",
    slug: "vacas-mira-hacia-2027",
    title: "Vacas mira hacia 2027: agua, educación, caminos y turismo entre las prioridades",
    category: "Municipal",
    page: 12,
    excerpt: "La falta de oportunidades, el agua, la educación y la migración forman parte de los desafíos del municipio.",
    body: [
      "Los datos del Mapa de Necesidades Básicas Insatisfechas de UDAPE, basados en el Censo 2024, muestran que 5.046 personas de una población de referencia de 7.902 presentan necesidades básicas insatisfechas, equivalentes al 63,9%.",
      "Durante una entrevista, el alcalde reconoció las limitaciones económicas de la administración municipal y señaló como prioridades fortalecer la producción, mejorar la educación y la salud, ampliar caminos e impulsar el turismo.",
      "La planificación para 2027 plantea atender necesidades básicas sin dejar de proteger el patrimonio natural y cultural que distingue a Vacas.",
    ],
    image: pageImage(12),
    readTime: "4 min",
  },
  {
    id: "investment",
    slug: "el-futuro-de-vacas-requiere-coordinacion-e-inversion",
    title: "El futuro de Vacas requiere coordinación e inversión",
    category: "Municipal",
    page: 13,
    excerpt: "Los desafíos del municipio requieren la participación coordinada de instituciones locales y nacionales.",
    body: [
      "La Alcaldía informó una inversión aproximada de medio millón de bolivianos en equipamiento para fortalecer un centro de salud. La finalidad es mejorar la atención, la disponibilidad de medicamentos y las condiciones tecnológicas.",
      "El municipio también necesita caminos, empleo y oportunidades para los jóvenes. La edición cita la preocupación del alcalde por la migración. La nota de demografía usa la serie censal y registra una reducción de 531 habitantes entre 2012 y 2024.",
      "La edición plantea que el futuro requiere coordinación entre el Gobierno Municipal, el Gobierno central, la Gobernación, Defensa Civil y otras instituciones con competencias en infraestructura, riego, vivienda y desarrollo regional.",
    ],
    image: pageImage(13),
    readTime: "3 min",
  },
  {
    id: "puya",
    slug: "puya-raimondii-patrimonio-natural-de-vacas",
    title: "La Puya raimondii, una especie singular del patrimonio natural de Vacas",
    category: "Ambiente",
    page: 14,
    excerpt: "Esta planta andina crece en la cordillera y puede tardar varias décadas en florecer.",
    body: [
      "La Puya raimondii forma parte del patrimonio natural de Vacas y se encuentra en sectores de la cordillera, principalmente en el distrito de Rodeo, camino a Miske.",
      "Su crecimiento lento y su floración excepcional la convierten en una especie de interés científico y turístico. El responsable municipal de Turismo, Cultura y Deportes destaca la necesidad de conocer mejor su ubicación y su estado de conservación.",
      "Cuidar esta planta implica proteger el hábitat de altura, evitar daños durante las visitas y promover una educación ambiental vinculada con las comunidades.",
    ],
    image: pageImage(14),
    featured: true,
    readTime: "3 min",
  },
  {
    id: "lagoons",
    slug: "acero-parco-y-qollpa-khocha",
    title: "Acero Khocha, Parco Khocha y Qollpa Khocha: riqueza natural que exige conservación",
    category: "Turismo",
    page: 15,
    excerpt: "La pesca, las aves y los paisajes estacionales distinguen a estas lagunas de Vacas.",
    body: [
      "Acero Khocha, Parco Khocha y Qollpa Khocha forman parte del patrimonio natural del municipio. Las dos primeras están vinculadas a la pesca y a la presencia de aves; la tercera es temporal y salina.",
      "El nivel de las lagunas cambia según la época del año. Los antecedentes de sequía y las advertencias sobre contaminación sitúan su conservación entre los principales desafíos ambientales.",
      "Una visita responsable debe evitar dejar residuos, respetar la fauna y consultar a las comunidades sobre caminos, temporadas y condiciones del entorno.",
    ],
    image: pageImage(15),
    readTime: "3 min",
  },
  {
    id: "tourism",
    slug: "turismo-y-patrimonio-natural-de-vacas",
    title: "Turismo y patrimonio natural: cascadas, lagunas y paisajes de Vacas",
    category: "Turismo",
    page: 16,
    excerpt: "El municipio reúne caídas de agua, lagunas y espacios naturales que forman parte de su oferta turística.",
    body: [
      "Cascadas, lagunas y paisajes que cambian de aspecto según la temporada forman parte de los atractivos naturales de Vacas, ubicado en la provincia Arani, a unos 88 kilómetros de Cochabamba.",
      "Entre los lugares destacados están el complejo turístico Toro Warkhu, las cascadas de Chancamayu y Leomayo, el salar de Golpa Khocha y las lagunas Acero Khocha, Parco Khocha y Qollpa Khocha.",
      "El municipio todavía busca consolidar una oferta turística que combine naturaleza, patrimonio y servicios. Para visitar atractivos fuera del centro conviene consultar por transporte local o guía, llevar abrigo y confirmar el estado de los caminos.",
    ],
    image: pageImage(16),
    featured: true,
    readTime: "4 min",
  },
];

export const fallbackAnnouncements = [
  {
    id: "ad-vacas-1",
    title: "Conoce Vacas con respeto",
    message: "Lagunas, cascadas y caminos andinos: prepara tu visita, cuida el entorno y escucha a las comunidades.",
    image: pageImage(16),
    href: "/noticias/turismo-y-patrimonio-natural-de-vacas",
    placement: "home",
  },
  {
    id: "ad-vacas-2",
    title: "La fiesta de Santa Bárbara",
    message: "Una celebración que reúne fe, memoria y costumbres de las comunidades vaqueñas.",
    image: pageImage(8),
    href: "/noticias/santa-barbara-festividad-que-reune-fe-y-costumbres",
    placement: "article",
  },
];
