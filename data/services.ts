export interface Service {
  id: number
  title: string
  tagline: string
  description: string
  benefits: string[]
  icon: 'globe' | 'target' | 'code' | 'refresh'
  highlighted: boolean
  startingPrice: string
  delay: string
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Site vitrine',
    tagline: 'Votre image professionnelle en ligne',
    description:
      'Un site vitrine moderne, rapide, et pensé pour convertir. Design sur mesure, SEO optimisé, livré en 3 à 4 semaines.',
    benefits: [
      'Design 100% sur mesure et responsive',
      'Score Lighthouse > 95 garanti',
      'SEO technique intégré dès la conception',
      'Hébergement Vercel configuré et livré',
    ],
    icon: 'globe',
    highlighted: false,
    startingPrice: 'À partir de 1 500€',
    delay: '3–4 semaines',
  },
  {
    id: 2,
    title: 'Landing page',
    tagline: 'Convertissez chaque visiteur',
    description:
      'Une page ciblée, optimisée pour la conversion. Parfaite pour un lancement produit, une campagne pub, ou une offre commerciale.',
    benefits: [
      'Copywriting orienté conversion inclus',
      'Intégration analytics & CRM',
      'A/B testing configuré dès le lancement',
      'Optimisation continue sur 30 jours',
    ],
    icon: 'target',
    highlighted: true,
    startingPrice: 'À partir de 800€',
    delay: '1–2 semaines',
  },
  {
    id: 3,
    title: 'Application web',
    tagline: 'Des outils pensés pour vos équipes',
    description:
      'Développement d\'applications métier, SaaS ou plateformes sur mesure. De la conception UX à la mise en production cloud.',
    benefits: [
      'Architecture scalable et maintenable',
      'Authentification et rôles sécurisés',
      'API REST ou GraphQL documentée',
      'Déploiement cloud et CI/CD inclus',
    ],
    icon: 'code',
    highlighted: false,
    startingPrice: 'À partir de 5 000€',
    delay: '6–12 semaines',
  },
  {
    id: 4,
    title: 'Refonte & optimisation',
    tagline: 'Donnez une seconde vie à votre site',
    description:
      'Votre site est lent, vieillissant, ou ne convertit plus ? On audite, on refond, on optimise. Résultats mesurables dès J+30.',
    benefits: [
      'Audit complet offert sans engagement',
      'Migration sans perte de référencement',
      'Performance x3 ou remboursé',
      'Formation équipe à la prise en main',
    ],
    icon: 'refresh',
    highlighted: false,
    startingPrice: 'À partir de 2 000€',
    delay: '4–8 semaines',
  },
]
