import { useState } from 'react'
import { ChevronDown, Quote } from 'lucide-react'
import { FAQS, TESTIMONIALS } from '../data/brand'

export function ReviewsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="preguntas" className="border-t border-petrol/10 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Testimonials */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Experiencias reales
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-petrol-deep sm:text-5xl">
              Lo que valoran quienes ya viajaron con nosotros
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <figure
                key={item.trip}
                className="flex flex-col justify-between rounded-3xl border border-petrol/12 bg-alabaster p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-ochre" aria-hidden="true" />
                    <span className="text-xs font-semibold text-petrol/60">0{idx + 1} / 03</span>
                  </div>
                  <blockquote className="mt-5 font-display text-xl italic leading-relaxed text-petrol-deep">
                    «{item.quote}»
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-petrol/10 pt-4 text-xs font-semibold tracking-wide text-petrol uppercase">
                  {item.trip}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-petrol uppercase">
              Preguntas frecuentes
            </p>
            <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-petrol-deep">
              Aclará tus dudas antes de elegir
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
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
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-semibold text-petrol-deep">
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
                    <div className="border-t border-petrol/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-muted">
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
