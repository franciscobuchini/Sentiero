import { ArrowRight, Compass, Mail, MessageCircle } from 'lucide-react'
import heroTrailImg from '../assets/hero-trail.jpg'
import { BRAND_CONTACT, WHATSAPP_URL } from '../data/brand'
import { SentieroIsologotipo } from './SentieroLogo'
import { InstagramIcon } from './SocialIcons'

const CORE_SERVICES = [
  'Vuelos y alojamientos',
  'Paquetes nacionales e internacionales',
  'Cruceros y excursiones',
  'Asistencia, autos y visas',
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-alabaster pb-12 pt-7 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-18"
    >
      {/* Subtle petrol-mist radial atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-petrol-mist blur-3xl sm:-right-32 sm:h-[520px] sm:w-[520px]" />
      </div>

      {/* Winding decorative trail SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        className="pointer-events-none absolute left-0 top-12 hidden w-full opacity-25 lg:block"
      >
        <path
          d="M -40 340 C 220 330, 340 120, 620 175 C 880 225, 980 60, 1240 90"
          stroke="#04465C"
          strokeWidth="1.5"
          strokeDasharray="6 7"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-petrol/20 bg-petrol-mist/80 px-3 py-1 text-[10px] font-semibold tracking-[0.09em] text-petrol uppercase sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]">
              <Compass className="h-3.5 w-3.5 shrink-0 text-ochre" aria-hidden="true" />
              <span className="truncate">Mar del Plata · Viajes y turismo</span>
            </div>

            <h1 className="mt-5 font-display text-[2.35rem] font-semibold leading-[1.06] tracking-tight text-petrol-deep sm:mt-6 sm:text-5xl lg:text-[3.9rem]">
              Tu próximo viaje empieza con{' '}
              <span className="italic text-petrol">un buen camino.</span>
            </h1>

            <p className="mt-4 font-display text-xl font-medium italic text-petrol-mid sm:mt-5 sm:text-2xl lg:text-[1.7rem]">
              «Caminos que se vuelven historias».
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/80 sm:mt-5 sm:text-lg">
              Diseñamos itinerarios a medida o coordinamos los servicios puntuales que necesites:
              vuelos, alojamientos, paquetes nacionales e internacionales, cruceros, alquiler de
              autos, excursiones, asistencia al viajero y gestión de visas.
            </p>

            {/* Quick services summary */}
            <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
              {CORE_SERVICES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-petrol/15 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-petrol-deep sm:px-3 sm:text-xs"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-petrol px-6 py-3.5 text-sm font-semibold text-alabaster shadow-md shadow-petrol/15 transition-all hover:-translate-y-0.5 hover:bg-petrol-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2 sm:w-auto sm:px-7"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Empezá a planificar
              </a>

              <a
                href="#servicios"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-petrol/25 bg-white px-6 py-3.5 text-sm font-semibold text-petrol-deep transition-colors hover:border-petrol hover:bg-petrol-mist/60 sm:w-auto"
              >
                Qué resolvemos por vos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Direct contact strip */}
            <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-petrol/12 pt-5 text-xs font-medium text-muted sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 sm:pt-6">
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-petrol-deep"
              >
                <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-petrol" />
                <span>{BRAND_CONTACT.instagramHandle}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-petrol-deep"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-petrol" aria-hidden="true" />
                <span>{BRAND_CONTACT.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-petrol-deep sm:break-normal"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-petrol" aria-hidden="true" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Right visual composition with arch frame (bounded cleanly on mobile) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md pb-2.5 pr-2.5 sm:max-w-lg sm:pb-4 sm:pr-4 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-[96px] rounded-b-2xl border border-petrol/25 bg-petrol-mist/70 sm:translate-x-4 sm:translate-y-4 sm:rounded-t-[140px] sm:rounded-b-3xl"
              />

              <div className="relative overflow-hidden rounded-t-[96px] rounded-b-2xl border border-petrol/15 bg-petrol-deep shadow-xl sm:rounded-t-[140px] sm:rounded-b-3xl">
                <img
                  src={heroTrailImg}
                  alt="Sendero de piedra sobre acantilados costeros frente al mar al atardecer"
                  className="h-[340px] w-full object-cover object-center sm:h-[450px] lg:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/85 via-petrol-deep/20 to-transparent" />

                {/* Floating brand seal card */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-petrol-deep/90 p-3 text-alabaster backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:gap-4 sm:p-4">
                  <SentieroIsologotipo
                    size={56}
                    className="h-11 w-11 shrink-0 drop-shadow-sm sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-ochre uppercase sm:text-[11px] sm:tracking-[0.18em]">
                      Sentiero · Asesoramiento a medida
                    </p>
                    <p className="mt-0.5 font-display text-base leading-snug text-alabaster sm:text-lg">
                      Cada viaje empieza mucho antes de armar la valija.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
