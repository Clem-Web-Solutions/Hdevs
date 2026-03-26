import Link from 'next/link'
import { services, type Service } from '@/data/services'

function GlobeIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="6"  strokeWidth={1.5} />
      <circle cx="12" cy="12" r="2"  strokeWidth={1.5} />
    </svg>
  )
}

function CodeIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  )
}

function RefreshIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  )
}

const icons: Record<Service['icon'], React.ReactNode> = {
  globe:   <GlobeIcon />,
  target:  <TargetIcon />,
  code:    <CodeIcon />,
  refresh: <RefreshIcon />,
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-hd-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-hd-surface relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none opacity-70" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
            Nos offres
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-hd-text leading-tight tracking-[-0.04em]">
            Ce qu&apos;on peut faire pour vous
          </h2>
          <p className="text-hd-muted text-lg max-w-xl leading-relaxed tracking-[-0.01em]">
            Des prestations claires, des délais définis, et des résultats mesurables.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className={`card-shine group relative flex flex-col gap-5 p-6 rounded-2xl border transition-all duration-300 ${
                service.highlighted
                  ? 'bg-hd-surface-2 border-hd-accent/30 hover:border-hd-accent/50 shadow-[0_0_40px_rgba(52,211,153,0.06)]'
                  : 'card-border bg-hd-bg'
              }`}
            >
              {/* Highlighted badge */}
              {service.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-hd-accent text-black text-[11px] font-bold uppercase tracking-wide shadow-[0_4px_16px_rgba(52,211,153,0.3)]">
                    Populaire
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                service.highlighted
                  ? 'bg-hd-accent/[0.15] border border-hd-accent/30 text-hd-accent'
                  : 'bg-hd-accent/[0.07] border border-hd-accent/[0.12] text-hd-accent group-hover:bg-hd-accent/[0.12]'
              }`}>
                {icons[service.icon]}
              </div>

              {/* Title */}
              <div>
                <h3 className="text-hd-text font-semibold text-[17px] leading-snug tracking-[-0.02em]">{service.title}</h3>
                <p className="text-hd-accent text-[13px] font-medium mt-1">{service.tagline}</p>
              </div>

              {/* Description */}
              <p className="text-hd-muted text-[13px] leading-relaxed flex-1">
                {service.description}
              </p>

              {/* Benefits */}
              <ul className="flex flex-col gap-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckIcon />
                    <span className="text-hd-muted text-[13px]">{b}</span>
                  </li>
                ))}
              </ul>

              {/* Divider */}
              <div className="h-px bg-white/[0.05]" />

              {/* Meta + CTA */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-hd-subtle">
                  <span>{service.startingPrice}</span>
                  <span>{service.delay}</span>
                </div>
                <Link
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-[13px] font-semibold tracking-[-0.01em] transition-all duration-200 ${
                    service.highlighted
                      ? 'bg-hd-accent hover:bg-hd-accent-dark text-black shadow-[0_0_20px_rgba(52,211,153,0.2)] overflow-hidden relative'
                      : 'border border-white/[0.1] hover:border-hd-accent/30 text-hd-text hover:text-hd-accent hover:bg-hd-accent/[0.05]'
                  }`}
                >
                  {service.highlighted && (
                    <span className="btn-shimmer absolute inset-0 pointer-events-none" />
                  )}
                  Démarrer
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-hd-subtle text-sm mt-10">
          Vous avez un projet spécifique ?{' '}
          <Link href="#contact" className="text-hd-accent hover:text-hd-text font-medium transition-colors duration-200">
            Parlons-en directement →
          </Link>
        </p>
      </div>
    </section>
  )
}
