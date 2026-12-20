import {
  Car,
  Compass,
  FileCheck2,
  HeartHandshake,
  Hotel,
  Map,
  MapPin,
  Plane,
  ShieldCheck,
  Ship,
  Users,
} from 'lucide-react'
import { PROCESS_STAGES, SERVICES_LEDGER } from '../data/brand'

const SERVICE_ICONS = [Compass, Plane, Ship, Car, Map, ShieldCheck, FileCheck2]

export function ProcessAndServices() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-petrol-deep py-14 text-alabaster sm:py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-petrol-mid/20 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-petrol/30 blur-3xl sm:h-96 sm:w-96" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-ochre uppercase">
            Así te acompañamos
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-alabaster sm:text-4xl lg:text-5xl">
            Planificamos cada detalle con vos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-petrol-mist/80 sm:mt-4 sm:text-base">
            Un recorrido simple y transparente para pasar de la primera consulta al viaje listo.
          </p>
        </div>

        {/* Two perspectives cards */}
        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-petrol-mid/35 text-ochre">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-petrol-mist/70 uppercase sm:text-xs">
                  Mirada 01
                </p>
                <h3 className="font-display text-2xl font-semibold text-alabaster sm:text-3xl">
                  Lo que significa para vos
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-5">
              <div className="flex gap-3 rounded-2xl border border-white/8 bg-petrol-deep/50 p-4 sm:gap-4 sm:p-5">
                <span className="font-display text-xl font-semibold text-ochre sm:text-2xl">01</span>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-alabaster sm:text-base">
                    Empezar una experiencia nueva sin improvisaciones ni dudas
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-petrol-mist/75 sm:mt-1.5 sm:text-sm">
                    Una ilusión y un proyecto que empieza mucho antes de hacer las valijas, con
                    asesoramiento cercano desde el primer día.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-white/8 bg-petrol-deep/50 p-4 sm:gap-4 sm:p-5">
                <span className="font-display text-xl font-semibold text-ochre sm:text-2xl">02</span>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-alabaster sm:text-base">
                    Conocer destinos y culturas locales a tu ritmo
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-petrol-mist/75 sm:mt-1.5 sm:text-sm">
                    Alternativas nacionales e internacionales pensadas para conectar con paisajes,
                    costumbres y ritmos auténticos.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-white/8 bg-petrol-deep/50 p-4 sm:gap-4 sm:p-5">
                <span className="font-display text-xl font-semibold text-ochre sm:text-2xl">03</span>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-alabaster sm:text-base">
                    Construir recuerdos que quedan mucho después del regreso
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-petrol-mist/75 sm:mt-1.5 sm:text-sm">
                    Vivencias compartidas y memorias reales que permanecen en el tiempo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-petrol-mid/40 bg-petrol/45 p-5 sm:p-8 lg:p-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ochre/20 text-ochre">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-petrol-mist/70 uppercase sm:text-xs">
                    Mirada 02
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-alabaster sm:text-3xl">
                    Cómo lo asumimos nosotros
                  </h3>
                </div>
              </div>

              <blockquote className="mt-6 border-l-2 border-ochre pl-4 font-display text-lg italic leading-relaxed text-petrol-mist sm:mt-7 sm:pl-5 sm:text-xl">
                «Nos involucramos en cada etapa —desde elegir el itinerario hasta revisar una escala
                o la documentación migratoria— para que viajes con respaldo real.»
              </blockquote>

              <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-alabaster">Las personas en el centro</h4>
                    <p className="mt-1 text-xs leading-relaxed text-petrol-mist/80 sm:text-sm">
                      Los pasajeros no son un número de reserva, sino parte fundamental de una
                      comunidad que acompañamos a lo largo del tiempo.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-alabaster">Trato directo y calidez</h4>
                    <p className="mt-1 text-xs leading-relaxed text-petrol-mist/80 sm:text-sm">
                      Dos Licenciados en Turismo dedicados a escuchar tus necesidades y cuidar cada
                      detalle para que viajes con tranquilidad.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <Hotel className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-alabaster">
                      Todo combinado o por separado
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-petrol-mist/80 sm:text-sm">
                      Podés resolver tu viaje completo o pedirnos únicamente el servicio que te
                      falta.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-petrol-deep/70 px-4 py-3.5 text-xs text-petrol-mist/90 sm:mt-8 sm:px-5 sm:py-4 sm:text-sm">
              <span className="font-semibold text-ochre">Nuestro objetivo:</span> que vuelva a ser
              un placer planificar y elegir tu próximo destino.
            </div>
          </div>
        </div>

        {/* 3 stages */}
        <div className="mt-12 border-t border-white/12 pt-10 sm:mt-16 sm:pt-14">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.code}
                className="rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors hover:border-ochre/40 sm:p-6"
              >
                <span className="inline-block rounded-full bg-ochre/20 px-3 py-1 text-xs font-semibold tracking-wider text-ochre uppercase">
                  Etapa {stage.code}
                </span>
                <h3 className="mt-3.5 font-display text-xl font-semibold text-alabaster sm:mt-4 sm:text-2xl">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-petrol-mist/80">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services overview (horizontal row layout on mobile, grid on sm+) */}
        <div className="mt-12 border-t border-white/12 pt-10 sm:mt-16 sm:pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-ochre uppercase">
              Todo lo que necesitás para viajar
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-alabaster sm:text-3xl">
              Servicios que podés combinar o contratar por separado
            </h3>
          </div>

          <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {SERVICES_LEDGER.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]
              return (
                <div
                  key={service.name}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/5 p-4 sm:block sm:p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ochre/20 text-ochre">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 sm:mt-4">
                    <h4 className="text-sm font-semibold text-alabaster">{service.name}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-petrol-mist/75 sm:mt-1.5">
                      {service.note}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
