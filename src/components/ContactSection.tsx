import { useState, type FormEvent } from 'react'
import { Check, Clock, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { BRAND_CONTACT, buildMailtoUrl, buildWhatsappUrl } from '../data/brand'
import type { LegalTopic } from './LegalModal'
import { InstagramIcon } from './SocialIcons'

const INTEREST_OPTIONS = [
  'Paquete nacional o internacional',
  'Vuelos + alojamiento',
  'Cruceros o excursiones',
  'Asistencia, autos o visas',
]

interface ContactSectionProps {
  onOpenLegal: (topic: Exclude<LegalTopic, null>) => void
}

export function ContactSection({ onOpenLegal }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(true)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const composeBody = () =>
    [
      `Hola Sentiero Viajes${name.trim() ? `, soy ${name.trim()}` : ''}.`,
      `Consulta sobre: ${interest}.`,
      email.trim() ? `Email: ${email.trim()}` : '',
      phone.trim() ? `Teléfono: ${phone.trim()}` : '',
      message.trim() ? `Detalles: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!acceptedPrivacy) return
    window.open(buildWhatsappUrl(composeBody()), '_blank', 'noopener,noreferrer')
  }

  const handleEmailClick = () => {
    if (!acceptedPrivacy) return
    const subject = `Consulta de viaje${name.trim() ? ` — ${name.trim()}` : ''}`
    window.location.href = buildMailtoUrl(subject, composeBody())
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONTACT.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${BRAND_CONTACT.email}`
    }
  }

  return (
    <section id="contacto" className="bg-petrol-mist/55 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Official Contact Channels & Hours */}
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Contacto y horarios
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-petrol-deep sm:text-4xl lg:text-5xl">
              Hablemos de tu próximo viaje
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              Escribinos por WhatsApp, Instagram o correo. Escuchamos tu idea y te pasamos
              alternativas reales sin compromiso.
            </p>

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-3.5">
              <a
                href={buildWhatsappUrl('Hola Sentiero Viajes, quiero consultar por un viaje.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-petrol/15 bg-white p-3.5 shadow-xs transition-all hover:border-petrol hover:shadow-md sm:p-4.5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol text-alabaster transition-colors group-hover:bg-petrol-deep sm:h-11 sm:w-11">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-muted uppercase sm:text-xs">
                      WhatsApp directo
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-petrol-deep sm:text-base">
                      {BRAND_CONTACT.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-petrol group-hover:underline">
                  Chatear →
                </span>
              </a>

              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-petrol/15 bg-white p-3.5 shadow-xs transition-all hover:border-petrol hover:shadow-md sm:p-4.5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol-mist text-petrol transition-colors group-hover:bg-petrol group-hover:text-alabaster sm:h-11 sm:w-11">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-muted uppercase sm:text-xs">
                      Instagram
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-petrol-deep sm:text-base">
                      {BRAND_CONTACT.instagramHandle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-petrol group-hover:underline">
                  Seguir →
                </span>
              </a>

              <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-petrol/15 bg-white p-3.5 shadow-xs sm:gap-3 sm:p-4.5">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol-mist text-petrol transition-colors group-hover:bg-petrol group-hover:text-alabaster sm:h-11 sm:w-11">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-muted uppercase sm:text-xs">
                      Correo electrónico
                    </p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-petrol-deep group-hover:text-petrol sm:break-normal sm:text-base">
                      {BRAND_CONTACT.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-petrol/15 px-2.5 py-1.5 text-xs font-semibold text-petrol transition-colors hover:bg-petrol-mist sm:px-3"
                  aria-label="Copiar dirección de correo"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-petrol" />
                      <span className="hidden sm:inline">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Business Hours & Location */}
            <div className="mt-5 rounded-2xl border border-petrol/15 bg-white/85 p-4 sm:mt-6 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-petrol uppercase">
                <Clock className="h-4 w-4 shrink-0 text-ochre" aria-hidden="true" />
                Horario comercial
              </div>
              <dl className="mt-3 space-y-1.5 text-sm">
                {BRAND_CONTACT.hours.map((item) => (
                  <div key={item.days} className="flex flex-wrap justify-between gap-2">
                    <dt className="text-muted">{item.days}</dt>
                    <dd className="font-medium text-petrol-deep">{item.time}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-center gap-2 border-t border-petrol/10 pt-3 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-petrol" aria-hidden="true" />
                <span>{BRAND_CONTACT.location} · Atención personalizada</span>
              </div>
            </div>
          </div>

          {/* Right: Trip Consultation Composer */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-3xl border border-petrol/15 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
            >
              <div className="border-b border-petrol/10 pb-4 sm:pb-5">
                <h3 className="font-display text-2xl font-semibold text-petrol-deep sm:text-3xl">
                  Contanos qué viaje tenés en mente
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Completá los datos que tengas y abrí la consulta directa por WhatsApp o correo.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="traveler-name"
                    className="block text-xs font-semibold tracking-wider text-petrol-deep uppercase"
                  >
                    Nombre
                  </label>
                  <input
                    id="traveler-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-2 w-full rounded-xl border border-petrol/20 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-petrol focus:ring-2 focus:ring-petrol/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="traveler-email"
                    className="block text-xs font-semibold tracking-wider text-petrol-deep uppercase"
                  >
                    Dirección de email
                  </label>
                  <input
                    id="traveler-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="mt-2 w-full rounded-xl border border-petrol/20 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-petrol focus:ring-2 focus:ring-petrol/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="traveler-phone"
                  className="block text-xs font-semibold tracking-wider text-petrol-deep uppercase"
                >
                  Número de teléfono
                </label>
                <input
                  id="traveler-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+54 9 223..."
                  className="mt-2 w-full rounded-xl border border-petrol/20 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-petrol focus:ring-2 focus:ring-petrol/20 focus:outline-none"
                />
              </div>

              <div className="mt-4 sm:mt-5">
                <span className="block text-xs font-semibold tracking-wider text-petrol-deep uppercase">
                  Qué estás buscando
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setInterest(option)}
                      className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:px-4 ${
                        interest === option
                          ? 'bg-petrol text-alabaster shadow-xs'
                          : 'border border-petrol/15 bg-alabaster text-ink/80 hover:border-petrol/40'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="traveler-notes"
                  className="block text-xs font-semibold tracking-wider text-petrol-deep uppercase"
                >
                  Mensaje
                </label>
                <textarea
                  id="traveler-notes"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Destino, fechas aproximadas, cantidad de pasajeros o consultas puntuales..."
                  className="mt-2 w-full rounded-xl border border-petrol/20 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-petrol focus:ring-2 focus:ring-petrol/20 focus:outline-none"
                />
              </div>

              <div className="mt-4 flex items-start gap-2.5 sm:mt-5">
                <input
                  id="privacy-consent"
                  type="checkbox"
                  checked={acceptedPrivacy}
                  onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-petrol/30 accent-petrol"
                />
                <label htmlFor="privacy-consent" className="text-xs leading-relaxed text-muted">
                  Acepto que mis datos se utilicen para responder esta consulta conforme a la{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacidad')}
                    className="font-semibold text-petrol underline hover:text-petrol-deep"
                  >
                    Política de privacidad
                  </button>
                  .
                </label>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={handleEmailClick}
                  disabled={!acceptedPrivacy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-petrol/25 bg-alabaster px-6 py-3.5 text-sm font-semibold text-petrol-deep transition-colors hover:bg-petrol-mist disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enviar por email
                </button>
                <button
                  type="submit"
                  disabled={!acceptedPrivacy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-alabaster shadow-sm transition-all hover:bg-petrol-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enviar por WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
