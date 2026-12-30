import Link from 'next/link'
import { meni, opste } from '@/content/pocetna'
import { Meni, MeniDugme } from './navigacija'

/** Zaglavlje strana glavnog sajta: ime i mali meni. */
export function Zaglavlje() {
  return (
    <header className="bg-crna text-bela">
      <Meni />
      <div className="sadrzaj flex justify-between gap-x-10 py-6 leading-11 tel:py-3.5">
        <Link href="/" className="font-serif text-23">
          {opste.ime}
        </Link>
        <MeniDugme />
        <nav aria-label="Glavna navigacija" className="flex gap-x-7 tel:hidden">
          {meni.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.naziv}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
