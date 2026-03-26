export interface FAQItem {
  id: number
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: 'Quel est le budget pour un projet avec HDEVS ?',
    answer:
      'Nos projets démarrent à partir de 800€ pour une landing page et vont jusqu\'à 15 000€+ pour des applications web complexes. Chaque projet est unique : après un premier échange gratuit, nous vous soumettons un devis détaillé et transparent, sans surprise.',
  },
  {
    id: 2,
    question: 'Quels sont vos délais de livraison ?',
    answer:
      'Un site vitrine est livré en 3 à 4 semaines. Une landing page en 1 à 2 semaines. Une application web sur mesure nécessite généralement 6 à 12 semaines selon la complexité. Nous définissons un planning clair en amont et respectons scrupuleusement les jalons convenus.',
  },
  {
    id: 3,
    question: 'Proposez-vous de la maintenance après livraison ?',
    answer:
      'Oui. Nos forfaits de maintenance mensuelle incluent les mises à jour techniques, la surveillance des performances, les corrections de bugs, et un support prioritaire sous 24h. Nous sommes votre partenaire technique sur le long terme, pas un prestataire ponctuel.',
  },
  {
    id: 4,
    question: 'Comment se déroule une collaboration avec HDEVS ?',
    answer:
      'En 6 étapes claires : (1) Prise de contact & brief projet, (2) Proposition technique et devis, (3) Design UI validé ensemble, (4) Développement avec points hebdomadaires, (5) Tests, recette et mise en ligne, (6) Suivi et support post-lancement. Vous êtes impliqué à chaque étape sans être submergé.',
  },
  {
    id: 5,
    question: 'Utilisez-vous des templates ou du code sur mesure ?',
    answer:
      'Tout est développé sur mesure, de zéro. Nous n\'utilisons ni page builders ni thèmes WordPress. Chaque projet est construit avec les meilleures technologies actuelles : Next.js, TypeScript, Tailwind CSS. Résultat : performances maximales, unicité totale, et une codebase que vous pouvez faire évoluer.',
  },
  {
    id: 6,
    question: 'Puis-je modifier le contenu moi-même après livraison ?',
    answer:
      'Absolument. Si vous avez besoin d\'un CMS, nous l\'intégrons selon vos usages (Sanity, Contentful, Notion API, etc.) et nous vous formons à son utilisation. L\'objectif : que vous soyez 100% autonome sur vos contenus sans dépendre de nous pour chaque modification.',
  },
]
