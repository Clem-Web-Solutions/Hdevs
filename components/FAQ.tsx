'use client'

import { useState } from 'react'
import { faqItems } from '@/data/faq'

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggle = (id: number) => setOpenId(prev => (prev === id ? null : id))

  return (
    <section className="py-28 md:py-36 bg-hd-surface relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none opacity-50" />

      <div className="relative max-w-3xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-hd-text leading-tight tracking-[-0.04em]">
            Questions fréquentes
          </h2>
          <p className="text-hd-muted text-lg max-w-xl leading-relaxed tracking-[-0.01em]">
            Tout ce que vous voulez savoir avant de nous contacter.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-2.5">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className={`card-shine rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-hd-accent/25 bg-hd-bg shadow-[0_0_30px_rgba(52,211,153,0.04)]'
                    : 'border-white/[0.06] bg-hd-bg hover:border-white/[0.12]'
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                >
                  <span className={`font-medium text-[15px] tracking-[-0.02em] transition-colors duration-200 ${isOpen ? 'text-hd-accent' : 'text-hd-text'}`}>
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-hd-accent text-black rotate-45'
                        : 'bg-white/[0.06] text-hd-muted'
                    }`}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <p className="px-6 pb-6 text-hd-muted leading-relaxed text-[14px] tracking-[-0.01em]">
                    {item.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 p-6 rounded-2xl bg-hd-bg border border-white/[0.06] text-center">
          <p className="text-hd-text font-medium text-[15px] mb-1 tracking-[-0.02em]">Vous avez une autre question ?</p>
          <p className="text-hd-muted text-[13px] mb-4">On vous répond sous 24h, sans engagement.</p>
          <a
            href="mailto:hello@hdevs.fr"
            className="inline-flex items-center gap-2 text-hd-accent hover:text-hd-text text-[13px] font-medium transition-colors duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            hello@hdevs.fr
          </a>
        </div>
      </div>
    </section>
  )
}
