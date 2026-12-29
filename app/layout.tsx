import type { Metadata, Viewport } from 'next'
import { Hedvig_Letters_Sans, Hedvig_Letters_Serif } from 'next/font/google'
import { opste } from '@/content/pocetna'
import { Kolacici } from '@/components/kolacici'
import { uzorak } from '@/content/podesavanja'
import { skriptaZaZakljucavanje } from '@/lib/put'
import './globals.css'

const serif = Hedvig_Letters_Serif({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--pismo-serif' })
const sans = Hedvig_Letters_Sans({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--pismo-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nikolamirkovic.com'),
  title: opste.naslovStrane,
  description: opste.opisStrane,
  // Probna verzija se ne indeksira. Uključuje se pred objavu, u fazi 3.
  robots: { index: false, follow: false },
}

// Bez Analytics-a nema ni kolačića o kojima se pita. Van prave objave se vidi zbog izgleda.
const prikaziKolacice = !uzorak && (!!process.env.NEXT_PUBLIC_GA_ID || process.env.VERCEL_ENV !== 'production')

export const viewport: Viewport = { themeColor: '#000000' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // Skripta u <head> dodaje klasu pre nego što React preuzme stranu.
    <html lang="sr-Latn" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {skriptaZaZakljucavanje && <script dangerouslySetInnerHTML={{ __html: skriptaZaZakljucavanje }} />}
      </head>
      <body>
        {children}
        <Kolacici prikazi={prikaziKolacice} />
      </body>
    </html>
  )
}
