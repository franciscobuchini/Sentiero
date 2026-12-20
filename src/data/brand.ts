export const BRAND_CONTACT = {
  instagramHandle: '@sentieroviajes',
  instagramUrl: 'https://www.instagram.com/sentieroviajes/',
  whatsappDisplay: '+54 9 2234 37-9386',
  whatsappNumber: '5492234379386',
  email: 'sentieroviajes@gmail.com',
  location: 'Mar del Plata, Argentina',
  hours: [
    { days: 'Lunes a viernes', time: '09:00 – 17:00 hs' },
    { days: 'Sábados', time: '09:00 – 13:00 hs' },
    { days: 'Domingos', time: 'Cerrado' },
  ],
}

export const WHATSAPP_URL = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
  'Hola Sentiero Viajes, quiero consultar para organizar mi próximo viaje.'
)}`

export function buildWhatsappUrl(message: string) {
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string) {
  return `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const PROCESS_STAGES = [
  {
    code: '01',
    title: 'Contanos qué viaje imaginás',
    detail:
      'Compartinos el destino, tus fechas tentativas y qué disfrutás hacer al viajar. Te escuchamos para entender exactamente qué estás buscando.',
  },
  {
    code: '02',
    title: 'Revisamos opciones reales con vos',
    detail:
      'Comparamos alternativas nacionales o internacionales y conversamos sobre combinaciones de vuelos, hoteles o paquetes que cierren con tu presupuesto.',
  },
  {
    code: '03',
    title: 'Coordinamos cada tramo y requisito',
    detail:
      'Con el itinerario definido, nos ocupamos de traslados, excursiones, asistencia al viajero y la documentación o visas que pida el destino.',
  },
]

export const SERVICES_LEDGER = [
  {
    name: 'Paquetes nacionales e internacionales',
    note: 'Salidas armadas o itinerarios adaptados a tus fechas y forma de viajar.',
  },
  {
    name: 'Vuelos y alojamientos',
    note: 'Combinación de aéreos, escalas cómodas y hoteles evaluados según ubicación y categoría.',
  },
  {
    name: 'Cruceros',
    note: 'Asesoramiento de rutas, navieras, cabinas y excursiones en puerto.',
  },
  {
    name: 'Alquiler de autos y traslados',
    note: 'Vehículos y transfers coordinados para moverte a tu ritmo al llegar.',
  },
  {
    name: 'Excursiones',
    note: 'Actividades seleccionadas para conocer cada lugar más allá del circuito habitual.',
  },
  {
    name: 'Asistencia al viajero',
    note: 'Coberturas médicas y de equipaje acordes a los requisitos de cada país.',
  },
  {
    name: 'Visas y documentación',
    note: 'Orientación clara sobre permisos de ingreso, pasaportes y requisitos migratorios.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Buscaba opciones para combinar vuelo y hotel, y el asesoramiento cercano me ayudó a ordenar cada parte del viaje.',
    trip: 'Combinación de vuelo y alojamiento',
  },
  {
    quote:
      'Me explicaron con claridad las alternativas de excursiones y asistencia; pude planificar con más tranquilidad y resolver mis dudas.',
    trip: 'Asistencia al viajero y excursiones',
  },
  {
    quote:
      'Encontré propuestas para destinos nacionales e internacionales y una atención atenta durante la planificación de mis vacaciones.',
    trip: 'Planificación de vacaciones',
  },
]

export const FAQS = [
  {
    question: '¿Ofrecen asesoramiento personalizado?',
    answer:
      'Sí. Conversamos mano a mano para entender tus fechas, presupuesto y preferencias antes de pasarte opciones concretas.',
  },
  {
    question: '¿Qué incluye un paquete de viaje y se pueden combinar servicios?',
    answer:
      'Un paquete suele reunir vuelos, alojamiento y traslados, y podés sumarle excursiones, alquiler de auto, crucero o asistencia al viajero en la misma gestión.',
  },
  {
    question: '¿Y si solo necesito un servicio puntual?',
    answer:
      'No hace falta contratar un viaje completo. Podés pedirnos únicamente un aéreo, una reserva de hotel, asistencia al viajero, un auto o una excursión.',
  },
  {
    question: '¿Trabajan destinos nacionales e internacionales?',
    answer:
      'Sí, organizamos viajes tanto dentro de Argentina como al exterior, teniendo en cuenta la mejor época para visitar cada lugar.',
  },
  {
    question: '¿Gestionan visas y documentación?',
    answer:
      'Te orientamos paso a paso con visados, requisitos migratorios, vacunas y seguros obligatorios según las escalas y el país de destino.',
  },
  {
    question: '¿Con cuánta anticipación conviene consultar?',
    answer:
      'Cuanto antes nos escribas, más opciones de tarifas y disponibilidad encontramos, sobre todo en temporada alta o viajes largos.',
  },
]
