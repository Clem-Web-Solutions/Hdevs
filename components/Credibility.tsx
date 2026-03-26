const pillars = [
  {
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Performance avant tout',
    description:
      'Chaque projet livré obtient un score Lighthouse > 95. Nos sites chargent en moins d\'une seconde. La performance, c\'est du chiffre d\'affaires.',
    metric: '98/100',
    metricLabel: 'Score moyen Lighthouse',
  },
  {
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Orienté résultats',
    description:
      'On mesure le succès en leads générés, en taux de conversion et en revenus. Pas en lignes de code. Votre croissance est notre objectif.',
    metric: '+240%',
    metricLabel: 'De leads en moyenne',
  },
  {
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Code solide et maintenable',
    description:
      'TypeScript strict, tests, documentation soignée. Un code propre que votre équipe peut faire évoluer sans s\'arracher les cheveux dans 2 ans.',
    metric: '100%',
    metricLabel: 'TypeScript & tests',
  },
  {
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Un vrai partenaire tech',
    description:
      'Pas un prestataire qu\'on oublie après la livraison. On reste disponibles, on fait évoluer votre produit, et on partage notre expertise proactivement.',
    metric: '24h',
    metricLabel: 'Temps de réponse max',
  },
]

export default function Credibility() {
  return (
    <section className="py-28 md:py-36 bg-hd-bg relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
            Notre approche
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-hd-text leading-tight tracking-[-0.04em]">
            Pourquoi choisir HDEVS
          </h2>
          <p className="text-hd-muted text-lg max-w-2xl leading-relaxed tracking-[-0.01em]">
            Expertise technique et vision business pour créer des produits
            web qui génèrent de vrais résultats.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="card-shine card-border group flex flex-col gap-5 p-6 rounded-2xl bg-hd-surface cursor-default"
            >
              {/* Icon */}
              <div className="w-9 h-9 rounded-xl bg-hd-accent/[0.08] border border-hd-accent/[0.15] flex items-center justify-center text-hd-accent group-hover:bg-hd-accent/[0.14] transition-colors duration-300">
                {p.icon}
              </div>

              {/* Metric */}
              <div>
                <p className="text-hd-accent text-[1.6rem] font-bold tracking-[-0.04em] tabular-nums leading-none">{p.metric}</p>
                <p className="text-hd-subtle text-xs mt-1">{p.metricLabel}</p>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col gap-2">
                <h3 className="text-hd-text font-semibold text-[15px] tracking-[-0.02em]">{p.title}</h3>
                <p className="text-hd-muted text-[13px] leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
