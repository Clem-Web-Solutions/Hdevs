export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  text: string
  rating: number
  initials: string
  color: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Antoine Moreau',
    role: 'CEO & Co-fondateur',
    company: 'TalentFlow',
    text: "HDEVS a transformé notre vision en produit réel en moins de 3 mois. Leur approche technique est irréprochable, leur sens du détail nous a vraiment impressionnés. On travaille sur notre v2 avec eux sans hésiter.",
    rating: 5,
    initials: 'AM',
    color: '#1a2e1a',
  },
  {
    id: 2,
    name: 'Sophie Leblanc',
    role: 'Fondatrice',
    company: 'Maison Lumin',
    text: "On cherchait une agence qui comprend les enjeux business, pas seulement le code. HDEVS a livré un site qui convertit vraiment — notre taux de demandes a augmenté de 240% dès le premier mois. Résultat mesurable, immédiat.",
    rating: 5,
    initials: 'SL',
    color: '#1a1a2e',
  },
  {
    id: 3,
    name: 'Maxime Durand',
    role: 'CTO',
    company: 'DataPulse',
    text: "Collaboration fluide de bout en bout. Code propre, délais respectés, communication exemplaire. HDEVS maîtrise les stacks modernes et livre du code qu'on peut faire évoluer sereinement. Partenaire de confiance.",
    rating: 5,
    initials: 'MD',
    color: '#2a1a0a',
  },
]
