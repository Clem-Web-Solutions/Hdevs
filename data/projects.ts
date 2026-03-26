export interface Project {
  id: number
  title: string
  client: string
  description: string
  category: string
  stack: string[]
  bgColor: string
  accentColor: string
  year: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Plateforme SaaS RH',
    client: 'TalentFlow',
    description:
      'Application de gestion des talents et du recrutement pour PME. Interface avancée avec tableaux de bord temps réel, pipelines de candidats, et automatisations.',
    category: 'Application web',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    bgColor: '#0f1a1f',
    accentColor: '#60B86A',
    year: '2024',
  },
  {
    id: 2,
    title: 'E-commerce haut de gamme',
    client: 'Maison Lumin',
    description:
      'Site e-commerce pour une marque de décoration intérieure premium. Performance maximale, expérience d\'achat fluide sur mobile et desktop, intégration Stripe.',
    category: 'E-commerce',
    stack: ['Next.js', 'Stripe', 'Sanity', 'Tailwind'],
    bgColor: '#1a0f1f',
    accentColor: '#a855f7',
    year: '2024',
  },
  {
    id: 3,
    title: 'Dashboard analytics B2B',
    client: 'DataPulse',
    description:
      'Interface d\'analyse de données en temps réel pour équipes marketing. Visualisations interactives, exports multi-formats, alertes et rapports automatiques.',
    category: 'Dashboard',
    stack: ['React', 'TypeScript', 'D3.js', 'Node.js'],
    bgColor: '#1a1510',
    accentColor: '#f59e0b',
    year: '2023',
  },
  {
    id: 4,
    title: 'Site vitrine cabinet juridique',
    client: 'LexiPro',
    description:
      'Refonte complète pour un cabinet d\'avocats parisien. Architecture SEO avancée, formulaire de contact qualifié, et stratégie de contenu. +180% de leads qualifiés.',
    category: 'Site vitrine',
    stack: ['Next.js', 'Tailwind', 'Vercel', 'TypeScript'],
    bgColor: '#0f1520',
    accentColor: '#3b82f6',
    year: '2023',
  },
]
