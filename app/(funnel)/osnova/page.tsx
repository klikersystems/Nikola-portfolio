import type { Metadata } from 'next'
import { PonudaPosle } from '@/components/kupovina/ponuda-posle'
import { autopilot, osnova as t, PUT_KUPOVINE } from '@/content/kupovina'
import { opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, robots: { index: false, follow: false } }

/** Vidi je samo kupac koji je odbio Autopilot. Oba odgovora vode na istu stranu. */
export default function Osnova() {
  return (
    <PonudaPosle t={t} proizvod="osnova" cena={podesavanja.cenaOsnove} recept="biljka" daHref={PUT_KUPOVINE.prvaProdaja} neHref={PUT_KUPOVINE.prvaProdaja}>
      <div className="max-w-[34em] space-y-4 border-t border-siva-33 pt-6 text-20 text-siva-c8">
        <p>{t.bez}</p>
        <p>{autopilot.nalog(podesavanja.cenaNaloga)}</p>
      </div>
    </PonudaPosle>
  )
}
