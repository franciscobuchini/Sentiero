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
      className="relative overflow-hidden bg-petrol-deep py-20 text-alabaster lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-petrol-mid/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-petrol/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-ochre uppercase">
            Así te acompañamos
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-alabaster sm:text-5xl">
            Planificamos cada detalle con vos
          </h2>
          <p className="mt-4 text-base leading-relaxed text-petrol-mist/80">
            Un recorrido simple y transparente para pasar de la primera consulta al viaje listo.
          </p>
        </div>

        {/* Two perspectives cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xs sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-petrol-mid/35 text-ochre">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-petrol-mist/70 uppercase">
                  Mirada 01
                </p>
                <h3 className="font-display text-2xl font-semibold text-alabaster sm:text-3xl">
                  Lo que significa para vos
                </h3>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4 rounded-2xl border border-white/8 bg-petrol-deep/50 p-5">
                <span className="font-display text-2xl font-semibold text-ochre">01</span>
                <div>
                  <h4 className="text-base font-semibold text-alabaster">
                    Empezar una experiencia nueva sin improvisaciones ni dudas
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-petrol-mist/75">
                    Una ilusión y un proyecto que empieza mucho antes de hacer las valijas, con
                    asesoramiento cercano desde el primer día.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-white/8 bg-petrol-deep/50 p-5">
                <span className="font-display text-2xl font-semibold text-ochre">02</span>
                <div>
                  <h4 className="text-base font-semibold text-alabaster">
                    Conocer destinos y culturas locales a tu ritmo
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-petrol-mist/75">
                    Alternativas nacionales e internacionales pensadas para conectar con paisajes,
                    costumbres y ritmos auténticos.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-white/8 bg-petrol-deep/50 p-5">
                <span className="font-display text-2xl font-semibold text-ochre">03</span>
                <div>
                  <h4 className="text-base font-semibold text-alabaster">
                    Construir recuerdos que quedan mucho después del regreso
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-petrol-mist/75">
                    Vivencias compartidas y memorias reales que permanecen en el tiempo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-petrol-mid/40 bg-petrol/45 p-8 sm:p-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ochre/20 text-ochre">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-petrol-mist/70 uppercase">
                    Mirada 02
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-alabaster sm:text-3xl">
                    Cómo lo asumimos nosotros
                  </h3>
                </div>
              </div>

              <blockquote className="mt-7 border-l-2 border-ochre pl-5 font-display text-xl italic leading-relaxed text-petrol-mist">
                «Nos involucramos en cada etapa —desde elegir el itinerario hasta revisar una escala
                o la documentación migratoria— para que viajes con respaldo real.»
              </blockquote>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-alabaster">Las personas en el centro</h4>
                    <p className="mt-1 text-sm leading-relaxed text-petrol-mist/80">
                      Los pasajeros no son un número de reserva, sino parte fundamental de una
                      comunidad que acompañamos a lo largo del tiempo.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-alabaster">Trato directo y calidez</h4>
                    <p className="mt-1 text-sm leading-relaxed text-petrol-mist/80">
                      Dos Licenciados en Turismo dedicados a escuchar tus necesidades y cuidar cada
                      detalle para que viajes con tranquilidad.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre">
                    <Hotel className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-alabaster">
                      Todo combinado o por separado
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-petrol-mist/80">
                      Podés resolver tu viaje completo o pedirnos únicamente el servicio que te
                      falta.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-petrol-deep/70 px-5 py-4 text-sm text-petrol-mist/90">
              <span className="font-semibold text-ochre">Nuestro objetivo:</span> que vuelva a ser
              un placer planificar y elegir tu próximo destino.
            </div>
          </div>
        </div>

        {/* 3 stages */}
        <div className="mt-16 border-t border-white/12 pt-14">
          <div className="grid gap-6 md:grid-cols-3">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.code}
                className="rounded-2xl border border-white/12 bg-white/5 p-6 transition-colors hover:border-ochre/40"
              >
                <span className="inline-block rounded-full bg-ochre/20 px-3 py-1 text-xs font-semibold tracking-wider text-ochre uppercase">
                  Etapa {stage.code}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-alabaster">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-petrol-mist/80">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services overview */}
        <div className="mt-16 border-t border-white/12 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-ochre uppercase">
              Todo lo que necesitás para viajar
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-alabaster">
              Servicios que podés combinar o contratar por separado
            </h3>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_LEDGER.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]
              return (
                <div
                  key={service.name}
                  className="rounded-2xl border border-white/12 bg-white/5 p-5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ochre/20 text-ochre">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 text-sm font-semibold text-alabaster">{service.name}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-petrol-mist/75">
                    {service.note}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
