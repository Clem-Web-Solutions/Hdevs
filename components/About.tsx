const stack = [
  { name: 'React',       color: '#61dafb' },
  { name: 'Next.js',     color: '#ffffff' },
  { name: 'TypeScript',  color: '#3178c6' },
  { name: 'Node.js',     color: '#68a063' },
  { name: 'PostgreSQL',  color: '#4169e1' },
  { name: 'Tailwind CSS',color: '#38bdf8' },
  { name: 'Vercel',      color: '#ffffff' },
  { name: 'Prisma',      color: '#5a67d8' },
  { name: 'Stripe',      color: '#6772e5' },
  { name: 'Docker',      color: '#2496ed' },
]

const values = [
  {
    title: 'Comprendre avant de coder',
    text: 'On ne part pas en développement avant d\'avoir parfaitement cerné vos enjeux business et vos utilisateurs cibles.',
  },
  {
    title: 'Livrer vite, livrer bien',
    text: 'Pas de procrastination ni de sur-ingénierie. On livre du code propre dans les délais convenus, toujours.',
  },
  {
    title: 'Mesurer et itérer',
    text: 'Chaque décision est basée sur des données. On met en place les bons outils de mesure dès le départ.',
  },
]

export default function About() {
  return (
    <section id="a-propos" className="py-28 md:py-36 bg-hd-bg relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-24 items-start">

          {/* ── Left — Story & values ── */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
                À propos
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-hd-text mt-4 mb-6 leading-tight tracking-[-0.04em]">
                On construit des produits
                <span className="text-gradient"> avec passion</span>
              </h2>
              <div className="flex flex-col gap-4 text-hd-muted leading-relaxed text-[15px] tracking-[-0.01em]">
                <p>
                  HDEVS est une agence de développement web indépendante, fondée par des développeurs
                  qui en avaient assez des projets livrés à moitié. Chez nous, chaque projet est traité
                  avec le même niveau d&apos;exigence — qu&apos;il s&apos;agisse d&apos;un site vitrine ou d&apos;une
                  application SaaS complexe.
                </p>
                <p>
                  Notre philosophie : comprendre votre business avant d&apos;écrire la première ligne
                  de code. Un beau site qui ne convertit pas, ça ne sert à rien. On vise l&apos;impact.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="flex flex-col gap-3">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="card-border flex gap-4 p-5 rounded-2xl bg-hd-surface transition-colors duration-200"
                >
                  <div className="shrink-0 w-8 h-8 rounded-xl bg-hd-accent/[0.08] border border-hd-accent/[0.15] flex items-center justify-center">
                    <span className="text-hd-accent text-xs font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-hd-text font-semibold text-[14px] mb-1 tracking-[-0.01em]">{v.title}</h3>
                    <p className="text-hd-muted text-[13px] leading-relaxed">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — Tech stack ── */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-hd-text font-semibold text-[19px] mb-2 tracking-[-0.03em]">Notre stack technique</h3>
              <p className="text-hd-muted text-[14px] leading-relaxed">
                On utilise les meilleures technologies modernes — pas les dernières à la mode, les plus solides
                et les plus performantes pour votre projet.
              </p>
            </div>

            {/* Stack grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {stack.map((tech) => (
                <div
                  key={tech.name}
                  className="card-border flex items-center gap-3 px-4 py-3 rounded-xl bg-hd-surface hover:bg-hd-surface-2 transition-all duration-200 group"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0 opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: tech.color }}
                  />
                  <span className="text-hd-muted text-[13px] font-medium group-hover:text-hd-text transition-colors duration-200 tracking-[-0.01em]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Process callout */}
            <div className="p-5 rounded-2xl bg-hd-accent/[0.05] border border-hd-accent/[0.15]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-hd-accent/[0.12] border border-hd-accent/[0.25] flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-hd-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="text-hd-text font-semibold text-[14px] mb-1 tracking-[-0.01em]">Qualité garantie</p>
                  <p className="text-hd-muted text-[13px] leading-relaxed">
                    Code reviewé, testé, documenté. Chaque livraison respecte des standards stricts
                    pour que vous puissiez faire évoluer votre produit sans effort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
