import { useState } from 'react'
import { ChevronDown, Quote } from 'lucide-react'
import { FAQS, TESTIMONIALS } from '../data/brand'

export function ReviewsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="preguntas" className="border-t border-petrol/10 bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Experiencias reales
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-petrol-deep sm:text-4xl lg:text-5xl">
              Lo que valoran quienes ya viajaron con nosotros
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <figure
                key={item.trip}
                className="flex flex-col justify-between rounded-3xl border border-petrol/12 bg-alabaster p-5 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-ochre sm:h-6 sm:w-6" aria-hidden="true" />
                    <span className="text-xs font-semibold text-petrol/60">0{idx + 1} / 03</span>
                  </div>
                  <blockquote className="mt-4 font-display text-lg italic leading-relaxed text-petrol-deep sm:mt-5 sm:text-xl">
                    «{item.quote}»
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-petrol/10 pt-3.5 text-[11px] font-semibold tracking-wide text-petrol uppercase sm:mt-6 sm:pt-4 sm:text-xs">
                  {item.trip}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Preguntas frecuentes
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-petrol-deep sm:text-4xl">
              Aclará tus dudas antes de elegir
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              Cada viaje empieza con preguntas: qué destino conviene según la fecha, qué servicios
              conviene combinar y cómo organizar la documentación.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-petrol/15 bg-alabaster/70 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                  >
                    <span className="text-[15px] font-semibold leading-snug text-petrol-deep sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-petrol transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-petrol/10 px-4 pb-4 pt-3 text-sm leading-relaxed text-muted sm:px-6 sm:pb-5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
