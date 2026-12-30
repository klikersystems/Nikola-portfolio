import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MEJL, opste } from '@/content/pocetna'
import { kupovinaVidljiva } from '@/content/podesavanja'
import { PravniLinkovi } from '../sekcije/futer'

type Props = {
  children: ReactNode
  /** Mali link u gornjem uglu. Ima ga samo /newsletter. */
  gore?: { tekst: string; href: string }
  /** Strana posle kase: bez naplate ne postoji na pravom sajtu. */
  posleKase?: boolean
}

/** Okvir strana u levku: bez menija i linkova koji odvlače, samo pravne strane u dnu. */
export function OkvirLevka({ children, gore, posleKase }: Props) {
  if (posleKase && !kupovinaVidljiva) notFound()
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sadrzaj flex w-full items-center justify-between gap-5 py-6 leading-11 tel:py-3.5">
        <span className="font-serif text-23 whitespace-nowrap tel:text-20">{opste.ime}</span>
        {gore && (
          <Link href={gore.href} data-cta="ugao" className="text-right text-16 leading-snug text-siva-b4">
            {gore.tekst}
          </Link>
        )}
      </header>
      {children}
      <footer className="sadrzaj mt-auto flex w-full flex-wrap gap-x-7 border-t border-siva-33 py-5 text-16 leading-11 text-siva-a8">
        <PravniLinkovi />
        <a href={`mailto:${MEJL}`}>{MEJL}</a>
      </footer>
    </div>
  )
}
