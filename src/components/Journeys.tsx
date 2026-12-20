import { ArrowUpRight } from 'lucide-react'
import heroTrailImg from '../assets/hero-trail.jpg'
import journeyCultureImg from '../assets/journey-culture.jpg'
import journeyNatureImg from '../assets/journey-nature.jpg'
import { buildWhatsappUrl } from '../data/brand'

const JOURNEY_PATHS = [
  {
    tag: 'Armá tu viaje completo',
    title: 'Itinerarios a medida en Argentina y el exterior',
    description:
      'Coordinamos vuelos, alojamientos, asistencia al viajero, alquiler de autos y documentación en una sola planificación ordenada, pensada según tus fechas y tiempos.',
    image: heroTrailImg,
    imageAlt: 'Camino costero sobre acantilados frente al mar al atardecer',
    query:
      'Hola Sentiero Viajes, quiero consultar por un viaje a medida combinando vuelos y servicios.',
    cta: 'Consultar por un viaje a medida',
  },
  {
    tag: 'Paquetes para cada destino',
    title: 'Naturaleza, montaña y rutas nacionales o internacionales',
    description:
      'Opciones armadas en Patagonia, norte argentino, Caribe, Europa o Norteamérica, con salida en la fecha que mejor se acomode a tu año.',
    image: journeyNatureImg,
    imageAlt: 'Sendero de montaña junto a un lago de altura rodeado de picos al amanecer',
    query:
      'Hola Sentiero Viajes, quiero ver opciones de paquetes nacionales o internacionales.',
    cta: 'Explorar paquetes disponibles',
  },
  {
    tag: 'Experiencias para descubrir',
    title: 'Cruceros, excursiones y recorridos culturales',
    description:
      'Sumá actividades seleccionadas a tu itinerario o elegí recorrer distintos puertos en crucero con asesoramiento previo sobre escalas y requisitos.',
    image: journeyCultureImg,
    imageAlt: 'Callejuela de piedra en un pueblo costero europeo frente al mar',
    query: 'Hola Sentiero Viajes, quiero consultar por excursiones o cruceros.',
    cta: 'Consultar excursiones y cruceros',
  },
]

export function Journeys() {
  return (
    <section id="caminos" className="bg-alabaster py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Caminos para recorrer
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-petrol-deep sm:text-4xl lg:text-5xl">
              Propuestas pensadas según tu forma de viajar
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Podés contratar un servicio puntual o combinar todo tu itinerario en un mismo lugar, con
            seguimiento personalizado.
          </p>
        </div>

        <div className="mt-9 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-3">
          {JOURNEY_PATHS.map((path) => (
            <article
              key={path.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-petrol/12 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-petrol/30 hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden bg-petrol-deep sm:h-60">
                <img
                  src={path.image}
                  alt={path.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-petrol-deep/85 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-alabaster uppercase backdrop-blur-xs sm:left-4 sm:top-4 sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em]">
                  {path.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-snug text-petrol-deep">
                    {path.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                    {path.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-petrol/10 pt-4 sm:mt-6 sm:pt-5">
                  <a
                    href={buildWhatsappUrl(path.query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-petrol transition-colors hover:text-petrol-deep"
                  >
                    {path.cta}
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
