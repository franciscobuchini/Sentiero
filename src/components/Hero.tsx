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
    <section id="inicio" className="relative overflow-hidden bg-alabaster pb-16 pt-10 lg:pb-24 lg:pt-18">
      {/* Subtle petrol-mist radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-petrol-mist blur-3xl"
      />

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

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-petrol/20 bg-petrol-mist/80 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-petrol uppercase">
              <Compass className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
              Mar del Plata · Agencia de viajes y turismo
            </div>

            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.06] tracking-tight text-petrol-deep sm:text-6xl lg:text-[3.9rem]">
              Tu próximo viaje empieza con{' '}
              <span className="italic text-petrol">un buen camino.</span>
            </h1>

            <p className="mt-5 font-display text-2xl font-medium italic text-petrol-mid sm:text-[1.7rem]">
              «Caminos que se vuelven historias».
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
              Diseñamos itinerarios a medida o coordinamos los servicios puntuales que necesites:
              vuelos, alojamientos, paquetes nacionales e internacionales, cruceros, alquiler de
              autos, excursiones, asistencia al viajero y gestión de visas.
            </p>

            {/* Quick services summary */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CORE_SERVICES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-petrol/15 bg-white/85 px-3 py-1 text-xs font-medium text-petrol-deep"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-alabaster shadow-md shadow-petrol/15 transition-all hover:-translate-y-0.5 hover:bg-petrol-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Empezá a planificar
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-full border border-petrol/25 bg-white px-6 py-3.5 text-sm font-semibold text-petrol-deep transition-colors hover:border-petrol hover:bg-petrol-mist/60"
              >
                Qué resolvemos por vos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Direct contact strip */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-petrol/12 pt-6 text-xs font-medium text-muted">
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-petrol-deep"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-petrol" />
                {BRAND_CONTACT.instagramHandle}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-petrol-deep"
              >
                <MessageCircle className="h-3.5 w-3.5 text-petrol" aria-hidden="true" />
                {BRAND_CONTACT.whatsappDisplay}
              </a>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-petrol-deep"
              >
                <Mail className="h-3.5 w-3.5 text-petrol" aria-hidden="true" />
                {BRAND_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Right visual composition with arch frame */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 top-6 left-6 rounded-t-[140px] rounded-b-3xl border border-petrol/25 bg-petrol-mist/70"
              />

              <div className="relative overflow-hidden rounded-t-[140px] rounded-b-3xl border border-petrol/15 bg-petrol-deep shadow-xl">
                <img
                  src={heroTrailImg}
                  alt="Sendero de piedra sobre acantilados costeros frente al mar al atardecer"
                  className="h-[420px] w-full object-cover object-center sm:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/80 via-petrol-deep/15 to-transparent" />

                {/* Floating brand seal card */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-petrol-deep/88 p-4 text-alabaster backdrop-blur-md">
                  <SentieroIsologotipo size={58} className="shrink-0 drop-shadow-sm" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-ochre uppercase">
                      Sentiero · Asesoramiento a medida
                    </p>
                    <p className="mt-0.5 font-display text-lg leading-snug text-alabaster">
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
