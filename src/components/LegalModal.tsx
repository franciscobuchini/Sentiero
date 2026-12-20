import { useEffect } from 'react'
import { X } from 'lucide-react'
import { BRAND_CONTACT } from '../data/brand'

export type LegalTopic = 'aviso' | 'privacidad' | null

interface LegalModalProps {
  topic: LegalTopic
  onClose: () => void
}

export function LegalModal({ topic, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!topic) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [topic, onClose])

  if (!topic) return null

  const isPrivacy = topic === 'privacidad'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-petrol-deep/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-3xl border border-petrol/15 bg-white p-6 text-ink shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-petrol/10 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-petrol uppercase">
              Sentiero Viajes · Mar del Plata
            </p>
            <h2 id="legal-modal-title" className="mt-1 font-display text-3xl font-semibold text-petrol-deep">
              {isPrivacy ? 'Política de privacidad' : 'Aviso legal'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="rounded-lg p-1.5 text-petrol-deep transition-colors hover:bg-petrol-mist"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
          {isPrivacy ? (
            <>
              <p>
                Los datos que ingreses en el formulario de consulta (nombre, correo electrónico,
                teléfono y detalles del viaje) se utilizan únicamente para preparar tu cotización y
                brindarte asesoramiento personalizado a través de WhatsApp o correo electrónico.
              </p>
              <p>
                Esta página no almacena tus datos en servidores externos ni utiliza cookies de
                seguimiento publicitario. Al iniciar la consulta, el mensaje se redacta directamente
                en tu aplicación de WhatsApp o cliente de correo.
              </p>
              <p>
                Podés revocar tu consentimiento o solicitar la eliminación de tu historial de
                consultas en cualquier momento escribiendo a{' '}
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="font-semibold text-petrol underline"
                >
                  {BRAND_CONTACT.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Sentiero Viajes</strong> es un proyecto independiente de viajes y turismo
                dirigido por Licenciados en Turismo egresados de la Universidad Nacional de Mar del
                Plata, Argentina.
              </p>
              <p>
                La información publicada en esta página tiene carácter orientativo sobre servicios
                disponibles (vuelos, hoteles, paquetes, cruceros, alquiler de autos, excursiones,
                asistencia al viajero y orientación sobre documentación). Las tarifas y condiciones
                definitivas se confirman en cada cotización formal.
              </p>
              <p>
                Contacto oficial: {BRAND_CONTACT.whatsappDisplay} · {BRAND_CONTACT.email} ·{' '}
                {BRAND_CONTACT.instagramHandle}.
              </p>
            </>
          )}
        </div>

        <div className="mt-7 flex justify-end border-t border-petrol/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-petrol px-6 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-petrol-deep"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}
