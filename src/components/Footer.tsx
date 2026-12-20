import { Mail, MessageCircle } from 'lucide-react'
import { SentieroLockup } from './SentieroLogo'
import { BRAND_CONTACT, WHATSAPP_URL } from '../data/brand'
import type { LegalTopic } from './LegalModal'
import { InstagramIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onOpenLegal: (topic: Exclude<LegalTopic, null>) => void
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-petrol-deep text-alabaster">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <SentieroLockup variant="light" size={48} />
            <p className="mt-4 font-display text-xl italic text-petrol-mist/90">
              «Caminos que se vuelven historias».
            </p>
            <p className="mt-1.5 text-sm text-petrol-mist/65">
              {BRAND_CONTACT.location} · Empresa de viajes y turismo.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav className="flex flex-wrap gap-6 text-sm text-petrol-mist/80" aria-label="Pie de página">
              <a href="#nosotros" className="hover:text-alabaster">
                Nosotros
              </a>
              <a href="#servicios" className="hover:text-alabaster">
                Servicios
              </a>
              <a href="#caminos" className="hover:text-alabaster">
                Caminos
              </a>
              <a href="#preguntas" className="hover:text-alabaster">
                Preguntas
              </a>
              <a href="#contacto" className="hover:text-alabaster">
                Contacto
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Sentiero"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-petrol-mist transition-colors hover:bg-petrol hover:text-alabaster"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Sentiero"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-petrol-mist transition-colors hover:bg-petrol hover:text-alabaster"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                aria-label="Email de Sentiero"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-petrol-mist transition-colors hover:bg-petrol hover:text-alabaster"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-petrol-mist/55 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} Sentiero Viajes · {BRAND_CONTACT.whatsappDisplay} ·{' '}
            {BRAND_CONTACT.email}
          </p>
          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('aviso')}
              className="hover:text-alabaster"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="hover:text-alabaster"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
