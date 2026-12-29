export const WEDDING = {
  couple: 'Sofía & Mateo',
  dateLabel: 'Sábado, 26 de junio de 2027',
  shortDate: '26 jun 2027',
  city: 'Madrid',
  venueName: 'Finca Jardines de Aravaca',
  venueAddress: 'Camino de la Casa Quemada, 18, 28023 Aravaca, Madrid',
  targetIsoDate: '2027-06-26T18:30:00+02:00',
  rsvpDeadline: '15 de mayo de 2027',
  contactEmail: 'hola@sofiaymateo2027.es',
  contactPhone: '+34 612 345 678',
  iban: 'ES12 0049 1500 0512 3456 7890',
  ibanHolder: 'Sofía Navarro & Mateo Ruiz',
};

export const IMAGES = {
  heroCeremony: {
    src: '/src/assets/images/hero_floral_ceremony_1798556329253.jpg',
    alt: 'Ceremonia de boda de verano en un jardín de Madrid bajo un arco lleno de buganvillas, peonías corales, margaritas y olivo',
    title: 'La ceremonia bajo las flores',
    caption: 'Arco de buganvillas, peonías y olivo al atardecer en Aravaca.',
  },
  bouquetDetail: {
    src: '/src/assets/images/floral_bouquet_detail_1798556330113.jpg',
    alt: 'Ramo de novia silvestre con rosas coral, guisantes de olor fucsias, margaritas blancas, ranúnculos amarillos y ramas de olivo',
    title: 'Ramo de verano',
    caption: 'Rosas coral, margaritas, delphinium azul y olivo recién cortado.',
  },
  aperitifSpritz: {
    src: '/src/assets/images/garden_aperitif_glasses_1798556329873.jpg',
    alt: 'Copas de spritz con rodajas de naranja y flores comestibles sobre un muro de piedra con buganvillas y jazmín',
    title: 'Cóctel entre buganvillas',
    caption: 'Spritz bien frío, jazmín en flor y música en directo para empezar.',
  },
  dinnerTable: {
    src: '/src/assets/images/wedding_cocktail_table_1798556331220.jpg',
    alt: 'Mesa larga de boda al aire libre con mantel de lino, jarrones cerámicos con flores silvestres, limones y amigos riendo',
    title: 'La mesa de los amigos',
    caption: 'Lino natural, centros silvestres, limones frescos y buena conversación.',
  },
  gardenLights: {
    src: '/src/assets/images/madrid_garden_lights_1798556330914.jpg',
    alt: 'Cena de boda de verano en un jardín de Madrid iluminada con guirnaldas de bombillas cálidas, velas y flores bajo el cielo azul del anochecer',
    title: 'Noche de verbena en el jardín',
    caption: 'Guirnaldas cálidas, velas y la mejor noche de junio en Madrid.',
  },
};

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  place: string;
}

export const SCHEDULE: ScheduleItem[] = [
  {
    time: '18:30',
    title: 'Llegada y bienvenida',
    description: 'Limonada de hierbabuena, abanicos de madera y los primeros abrazos a la sombra de los olivos.',
    place: 'Patio de entrada',
  },
  {
    time: '19:00',
    title: 'Ceremonia en el jardín',
    description: 'Sí, queremos (y promesas cortitas, que en junio en Madrid apetece brindar cuanto antes).',
    place: 'Pradera de los cipreses',
  },
  {
    time: '20:00',
    title: 'Cóctel al atardecer',
    description: 'Spritz, jamón ibérico, quesos artesanos y música acústica mientras baja el sol.',
    place: 'Terraza de buganvillas',
  },
  {
    time: '21:45',
    title: 'Cena bajo las luces',
    description: 'Mesas corridas con flores de temporada, velas y ganas de reírse hasta tarde.',
    place: 'Jardín principal',
  },
  {
    time: '00:00',
    title: 'Barra libre y pista de baile',
    description: 'Arrancamos la verbena con DJ en directo, zapatillas de esparto y recena sorpresa.',
    place: 'Pérgola del olivar',
  },
  {
    time: '03:30',
    title: 'Fin de fiesta y autobuses',
    description: 'Últimas canciones y salida de buses de vuelta hacia Moncloa y Plaza de España.',
    place: 'Acceso principal',
  },
];

export interface BusRoute {
  direction: string;
  times: string;
  stop: string;
}

export const BUS_ROUTES: BusRoute[] = [
  {
    direction: 'Ida · 17:45',
    times: 'Salida puntual hacia Aravaca',
    stop: 'Plaza de España (frente al Hotel Riu) · parada en Moncloa a las 18:00',
  },
  {
    direction: 'Vuelta · 02:00 y 03:45',
    times: 'Dos turnos de regreso al centro',
    stop: 'Finca Jardines de Aravaca → Moncloa → Plaza de España',
  },
];

export interface DressSwatch {
  name: string;
  hex: string;
  note: string;
}

export const DRESS_SWATCHES: DressSwatch[] = [
  {
    name: 'Buganvilla',
    hex: '#C93B62',
    note: 'Fucsias, frambuesa o rosa vibrante, muy de verano en Madrid.',
  },
  {
    name: 'Albaricoque',
    hex: '#E48A63',
    note: 'Coral suave, melocotón y estampados florales cálidos.',
  },
  {
    name: 'Amarillo sol',
    hex: '#E4B13A',
    note: 'Mostaza ligera o mantequilla para dar luz en el jardín.',
  },
  {
    name: 'Salvia',
    hex: '#6A8363',
    note: 'Verdes frescos en lino, gasa o algodón ligero.',
  },
  {
    name: 'Azul cielo',
    hex: '#6B96C2',
    note: 'Celeste y azul piscina, perfectos para trajes de verano.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Hace mucho calor en junio por la tarde?',
    answer:
      'En Madrid suele refrescar al caer la noche. Empezamos a las 18:30 a la sombra, tendremos abanicos y agua fresca en el jardín, y para la madrugada recomendamos llevar algo finito por si refresca.',
  },
  {
    question: '¿Pueden venir los peques?',
    answer:
      '¡Nos encantan los niños! Aunque para que todos podáis disfrutar de la cena y la barra libre con tranquilidad, hemos pensado la celebración solo para adultos.',
  },
  {
    question: '¿Hay aparcamiento si voy en coche?',
    answer:
      'Sí, la finca cuenta con parking privado y gratuito dentro del recinto. Si prefieres olvidarte del coche, apunta tu plaza en el autobús lanzadera al confirmar.',
  },
  {
    question: '¿Qué hago si tengo alergias o menú vegetariano?',
    answer:
      'Indícanoslo en el formulario de confirmación. Preparamos opciones vegetarianas, veganas, sin gluten y adaptadas a cualquier intolerancia.',
  },
];
