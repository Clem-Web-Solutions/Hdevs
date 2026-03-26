import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hd-bg">

      {/* ── Mesh background ── */}
      <div className="absolute inset-0 mesh-hero pointer-events-none" />

      {/* ── Grid lines ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* ── Soft vignette ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-hd-bg/40 via-transparent to-hd-bg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-hd-bg/60 via-transparent to-hd-bg/40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-[1fr_480px] gap-12 xl:gap-24 items-center">

          {/* ══ LEFT — Copy ══ */}
          <div className="flex flex-col gap-8 animate-fade-in-up">

            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full border border-hd-accent/20 bg-hd-accent/[0.06] backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-hd-accent animate-pulse-slow shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
              <span className="text-hd-accent text-xs font-medium tracking-[0.08em] uppercase">
                Agence de développement web
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[2.6rem] sm:text-5xl lg:text-[3.2rem] xl:text-[3.8rem] font-bold leading-[1.06] tracking-[-0.04em] text-hd-text">
              On développe des{' '}
              <span className="text-gradient">
                produits web
              </span>
              <br className="hidden sm:block" />
              {' '}qui font la différence
            </h1>

            {/* Subheadline */}
            <p className="text-hd-muted text-lg lg:text-xl leading-relaxed max-w-[500px] tracking-[-0.01em]">
              HDEVS accompagne les startups et entreprises ambitieuses dans la création de
              sites et d&apos;applications web haute performance. Du design au déploiement.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="#contact"
                className="relative inline-flex items-center justify-center gap-2 bg-hd-accent hover:bg-hd-accent-dark text-black font-semibold px-7 py-3.5 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-200 shadow-[0_0_32px_rgba(52,211,153,0.25)] hover:shadow-[0_0_48px_rgba(52,211,153,0.4)] overflow-hidden group"
              >
                <span className="btn-shimmer absolute inset-0 pointer-events-none" />
                Démarrer un projet
                <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="#projets"
                className="inline-flex items-center justify-center gap-2 border border-white/[0.1] hover:border-white/[0.22] hover:bg-white/[0.04] text-hd-text font-medium px-7 py-3.5 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-200"
              >
                Voir nos réalisations
              </Link>
            </div>

            {/* Trust bar */}
            <div className="flex items-center gap-8 pt-2">
              <div>
                <p className="text-hd-text text-2xl font-bold tracking-[-0.04em] tabular-nums">50+</p>
                <p className="text-hd-subtle text-xs mt-0.5 tracking-wide">Projets livrés</p>
              </div>
              <div className="w-px h-9 bg-white/[0.08]" />
              <div>
                <p className="text-hd-text text-2xl font-bold tracking-[-0.04em] tabular-nums">98%</p>
                <p className="text-hd-subtle text-xs mt-0.5 tracking-wide">Clients satisfaits</p>
              </div>
              <div className="w-px h-9 bg-white/[0.08]" />
              <div>
                <p className="text-hd-text text-2xl font-bold tracking-[-0.04em] tabular-nums">3 ans</p>
                <p className="text-hd-subtle text-xs mt-0.5 tracking-wide">D&apos;expérience</p>
              </div>
            </div>
          </div>

          {/* ══ RIGHT — Terminal ══ */}
          <div className="hidden lg:flex justify-end animate-fade-in">
            <div className="w-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_32px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04)] bg-[#09090F]">

              {/* Window chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3.5 bg-[#060609] border-b border-white/[0.06]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]/80" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]/80" />
                <span className="ml-4 text-hd-subtle text-xs font-mono opacity-50 select-none tracking-wide">
                  ~/hdevs — zsh
                </span>
              </div>

              {/* Terminal body */}
              <div className="bg-[#07070C] px-5 py-5 font-mono text-sm leading-7 min-h-[360px]">

                <div className="term-line flex items-center gap-2 text-sm">
                  <span className="text-hd-accent select-none">❯</span>
                  <span className="text-[#6E9EF5]">~/hdevs-project</span>
                  <span className="text-hd-text">npm run build</span>
                </div>

                <div className="term-line text-hd-subtle text-xs mt-2.5">
                  &gt; hdevs@1.0.0 build
                </div>
                <div className="term-line text-hd-subtle text-xs">
                  &gt; next build
                </div>

                <div className="term-line mt-2.5 text-white/90">
                  <span className="text-white">▲</span> Next.js 14.2.5
                </div>

                <div className="term-line text-hd-subtle text-xs mt-2.5">
                  Creating an optimized production build...
                </div>

                <div className="mt-2.5 space-y-1.5">
                  <div className="term-line flex items-center gap-2">
                    <span className="text-hd-accent">✓</span>
                    <span className="text-hd-text">Compiled successfully</span>
                  </div>
                  <div className="term-line flex items-center gap-2">
                    <span className="text-hd-accent">✓</span>
                    <span className="text-hd-text">Type checking passed</span>
                    <span className="ml-auto text-hd-subtle text-xs">2.1s</span>
                  </div>
                  <div className="term-line flex items-center gap-2">
                    <span className="text-hd-accent">✓</span>
                    <span className="text-hd-text">Linting passed</span>
                  </div>
                  <div className="term-line flex items-center gap-2">
                    <span className="text-hd-accent">✓</span>
                    <span className="text-hd-text">Generating static pages</span>
                    <span className="ml-auto text-hd-subtle text-xs">3/3</span>
                  </div>
                  <div className="term-line flex items-center gap-2">
                    <span className="text-hd-accent">✓</span>
                    <span className="text-hd-text">Page optimization complete</span>
                  </div>
                </div>

                {/* Performance score */}
                <div className="term-line mt-4 pt-3.5 border-t border-white/[0.05]">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-hd-muted">Lighthouse Score</span>
                    <span className="text-hd-accent font-bold">98 / 100</span>
                  </div>
                  <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-hd-accent to-emerald-400 rounded-full progress-bar shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                  </div>
                </div>

                <div className="term-line mt-3.5 text-xs text-hd-muted">
                  Build completed in{' '}
                  <span className="text-hd-accent font-semibold">8.2s</span>
                  <span className="text-hd-subtle ml-2">— Ready for deployment ✓</span>
                </div>

                <div className="term-line mt-3 flex items-center gap-2">
                  <span className="text-hd-accent select-none">❯</span>
                  <span className="text-[#6E9EF5]">~/hdevs-project</span>
                  <span className="cursor-blink" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25 select-none">
        <span className="text-hd-muted text-[10px] font-medium tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-hd-muted to-transparent" />
      </div>
    </section>
  )
}
