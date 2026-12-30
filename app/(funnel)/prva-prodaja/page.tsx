import type { Metadata } from 'next'
import { PonudaPosle } from '@/components/kupovina/ponuda-posle'
import { prvaProdaja as t, PUT_KUPOVINE } from '@/content/kupovina'
import { opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, robots: { index: false, follow: false } }

/** Druga ponuda posle kase, vide je svi kupci. */
export default function PrvaProdaja() {
  return (
    <PonudaPosle t={t} proizvod="prvaProdaja" cena={podesavanja.cenaPrveProdaje} recept="raskrsnica" daHref={PUT_KUPOVINE.dobrodosao} neHref={PUT_KUPOVINE.dobrodosao}>
      <p className="max-w-[34em] border-t border-siva-33 pt-6 text-20 text-siva-c8">{t.bez}</p>
    </PonudaPosle>
  )
}
