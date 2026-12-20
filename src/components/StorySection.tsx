import { Compass, GraduationCap, HeartHandshake } from 'lucide-react'
import journeyCultureImg from '../assets/journey-culture.jpg'
import { WHATSAPP_URL } from '../data/brand'

export function StorySection() {
  return (
    <section id="nosotros" className="relative bg-alabaster py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Agency story for travelers */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-petrol/20 bg-petrol-mist px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-petrol uppercase">
              <Compass className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
              Quiénes somos
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-petrol-deep sm:text-5xl">
              Dos amigos, <span className="italic text-petrol">Licenciados en Turismo</span>, y una
              manera cercana de planificar
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Del italiano <em>sendero</em> o <em>camino</em>, <strong>Sentiero</strong> nació de
              una amistad compartida y de la certeza de que viajar es mucho más que trasladarse de
              un lugar a otro: es descubrir, experimentar y volver con historias propias.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-petrol/15 bg-petrol-mist/50 p-5">
                <div className="flex items-start gap-3.5">
                  <GraduationCap
                    className="mt-0.5 h-5 w-5 shrink-0 text-petrol"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-ink/85">
                    Somos egresados de la <strong>Universidad Nacional de Mar del Plata</strong> con
                    años de trayectoria asesorando viajeros en destinos nacionales e internacionales.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-petrol/15 bg-white p-5">
                <div className="flex items-start gap-3.5">
                  <HeartHandshake
                    className="mt-0.5 h-5 w-5 shrink-0 text-ochre"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-ink/85">
                    Trabajamos con dedicación y trato directo porque entendemos que quienes viajan
                    con nosotros no son un número de reserva, sino parte de una comunidad que
                    acompañamos en el tiempo.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-petrol transition-colors hover:text-petrol-deep"
              >
                Conversá con nosotros sobre tu próximo destino →
              </a>
            </div>
          </div>

          {/* Right: Editorial travel photograph & promise */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-petrol/15 bg-petrol-deep shadow-lg">
              <img
                src={journeyCultureImg}
                alt="Pasaje de piedra en un pueblo costero italiano con vista al mar por la mañana"
                className="h-[420px] w-full object-cover object-center sm:h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep/85 via-petrol-deep/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-alabaster">
                <p className="text-xs font-semibold tracking-[0.16em] text-ochre uppercase">
                  Nuestra forma de acompañarte
                </p>
                <p className="mt-2 font-display text-2xl italic leading-snug sm:text-[1.7rem]">
                  «Para nosotros no sos solo un pasajero: sos parte de una comunidad que acompañamos
                  en cada nueva historia.»
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
