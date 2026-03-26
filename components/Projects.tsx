import Link from 'next/link'
import { projects } from '@/data/projects'

export default function Projects() {
  const [featured1, side1, side2, featured2] = projects

  return (
    <section id="projets" className="py-28 md:py-36 bg-hd-bg relative overflow-hidden">
      <div className="absolute inset-0 mesh-section pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-hd-accent text-[11px] font-semibold uppercase tracking-[0.2em]">
            Réalisations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-hd-text leading-tight tracking-[-0.04em]">
            Des projets dont on est fiers
          </h2>
          <p className="text-hd-muted text-lg max-w-xl leading-relaxed tracking-[-0.01em]">
            Chaque projet est une collaboration unique. Voici quelques-uns de nos travaux récents.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Featured card — large */}
          <ProjectCardLarge project={featured1} />

          {/* Small card */}
          <ProjectCardSmall project={side1} />

          {/* Small card */}
          <ProjectCardSmall project={side2} />

          {/* Featured card — large (right side) */}
          <ProjectCardLarge project={featured2} reverse />

        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 border border-white/[0.1] hover:border-hd-accent/30 hover:bg-hd-accent/[0.05] text-hd-text hover:text-hd-accent font-medium px-7 py-3.5 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-200"
          >
            Discuter de votre projet
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

function ProjectCardLarge({ project, reverse }: { project: typeof import('@/data/projects').projects[0]; reverse?: boolean }) {
  return (
    <article
      className={`card-shine card-border group rounded-2xl overflow-hidden bg-hd-surface cursor-pointer md:col-span-2 ${reverse ? 'md:col-start-2' : ''}`}
    >
      {/* Visual */}
      <div
        className="relative h-64 diag-pattern overflow-hidden"
        style={{ backgroundColor: project.bgColor }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 60%, ${project.accentColor}55 0%, transparent 60%)`,
          }}
        />

        {/* Window chrome */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>

        {/* Year */}
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md text-[11px] font-medium bg-black/55 text-white/50 border border-white/[0.08] backdrop-blur-sm">
          {project.year}
        </div>

        {/* Category pill */}
        <div
          className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-sm tracking-wide"
          style={{ borderColor: `${project.accentColor}40`, color: project.accentColor, backgroundColor: `${project.accentColor}15` }}
        >
          {project.category}
        </div>

        {/* Stack badges */}
        <div className="absolute bottom-4 right-4 flex flex-wrap justify-end gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-black/55 text-white/75 border border-white/[0.08] backdrop-blur-sm tracking-wide"
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-40"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex items-start justify-between gap-6">
        <div className="flex flex-col gap-2 flex-1">
          <h3 className="text-hd-text font-semibold text-lg leading-snug tracking-[-0.02em] group-hover:text-hd-accent transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-hd-muted text-[13px] leading-relaxed">
            {project.description}
          </p>
          <div className="flex items-center gap-1.5 mt-2 text-hd-accent text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span>Voir le projet</span>
            <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-hd-subtle text-[11px] font-semibold uppercase tracking-[0.12em] mb-1">Client</p>
          <p className="text-hd-muted text-sm font-medium">{project.client}</p>
        </div>
      </div>
    </article>
  )
}

function ProjectCardSmall({ project }: { project: typeof import('@/data/projects').projects[0] }) {
  return (
    <article className="card-shine card-border group rounded-2xl overflow-hidden bg-hd-surface cursor-pointer flex flex-col">
      {/* Visual */}
      <div
        className="relative h-44 diag-pattern overflow-hidden flex-1"
        style={{ backgroundColor: project.bgColor }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 40%, ${project.accentColor}45 0%, transparent 65%)`,
          }}
        />

        {/* Window chrome */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-white/15" />
          <div className="w-2 h-2 rounded-full bg-white/15" />
          <div className="w-2 h-2 rounded-full bg-white/15" />
        </div>

        {/* Year */}
        <div className="absolute top-4 right-4 px-2 py-0.5 rounded-md text-[10px] font-medium bg-black/55 text-white/50 border border-white/[0.08] backdrop-blur-sm">
          {project.year}
        </div>

        {/* Stack badges */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
          {project.stack.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-black/55 text-white/70 border border-white/[0.08] backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-40"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: project.accentColor }}
        >
          {project.category}
        </p>
        <h3 className="text-hd-text font-semibold text-[15px] leading-snug tracking-[-0.02em] group-hover:text-hd-accent transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-hd-muted text-[12px] leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-hd-subtle text-[11px]">{project.client}</span>
          <div className="flex items-center gap-1 text-hd-accent text-[12px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span>Voir</span>
            <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </article>
  )
}
