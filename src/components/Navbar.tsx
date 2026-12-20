import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SentieroLockup } from './SentieroLogo'
import { WHATSAPP_URL } from '../data/brand'

const NAV_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Caminos', href: '#caminos' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-petrol/10 bg-alabaster/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        <a
          href="#inicio"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
        >
          <SentieroLockup size={42} />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-petrol focus:outline-none focus-visible:text-petrol"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-alabaster shadow-sm transition-all hover:bg-petrol-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol-mid focus-visible:ring-offset-2"
          >
            Consultar viaje
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-petrol-deep hover:bg-petrol-mist md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-petrol/10 bg-alabaster px-6 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-ink hover:bg-petrol-mist"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-petrol px-5 py-3 text-sm font-semibold text-alabaster"
            >
              Consultar viaje
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
