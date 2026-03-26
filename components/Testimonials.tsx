import { testimonials } from '@/data/testimonials'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-hd-accent" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-28 md:py-36 bg-hd-surface relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none opacity-60" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
            Témoignages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-hd-text leading-tight tracking-[-0.04em]">
            Ce que disent nos clients
          </h2>
          <p className="text-hd-muted text-lg max-w-xl leading-relaxed tracking-[-0.01em]">
            Des projets concrets, des résultats mesurables, et des clients qui recommandent.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="card-shine card-border group flex flex-col gap-5 p-6 rounded-2xl bg-hd-bg"
            >
              {/* Stars */}
              <Stars count={t.rating} />

              {/* Quote */}
              <blockquote className="text-hd-text/85 text-[15px] leading-relaxed flex-1 tracking-[-0.01em]">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Divider */}
              <div className="h-px bg-white/[0.05]" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-[13px] shrink-0"
                  style={{ background: t.color, border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-hd-text font-medium text-[14px] tracking-[-0.01em]">{t.name}</p>
                  <p className="text-hd-subtle text-[12px] mt-0.5">
                    {t.role} — <span className="text-hd-accent">{t.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom social proof bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-14 p-7 rounded-2xl bg-hd-bg border border-white/[0.05]">
          {[
            { value: '50+',  label: 'Clients accompagnés' },
            { value: '98%',  label: 'Taux de satisfaction' },
            { value: '4.9/5', label: 'Note moyenne' },
            { value: '3 ans', label: "D'expérience" },
          ].map((stat, i, arr) => (
            <div key={stat.label} className="flex items-center gap-14">
              <div className="text-center">
                <p className="text-hd-text text-3xl font-bold tracking-[-0.05em] tabular-nums">{stat.value}</p>
                <p className="text-hd-subtle text-[13px] mt-1 tracking-[-0.01em]">{stat.label}</p>
              </div>
              {i < arr.length - 1 && (
                <div className="hidden sm:block w-px h-10 bg-white/[0.07]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
