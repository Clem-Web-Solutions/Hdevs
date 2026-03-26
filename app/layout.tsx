import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HDEVS — Agence de développement web premium',
  description:
    'HDEVS accompagne les startups et entreprises ambitieuses dans la création de sites et d\'applications web haute performance. Du design au déploiement.',
  keywords: [
    'agence web', 'développement web', 'Next.js', 'React', 'TypeScript',
    'application sur mesure', 'site vitrine', 'landing page', 'HDEVS',
  ],
  openGraph: {
    title: 'HDEVS — Agence de développement web premium',
    description: 'Des produits web qui performent. Du design au déploiement.',
    type: 'website',
    locale: 'fr_FR',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="bg-hd-bg text-hd-text antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
