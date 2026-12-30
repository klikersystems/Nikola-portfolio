import type { Metadata } from 'next'
import { PonudaPosle } from '@/components/kupovina/ponuda-posle'
import { autopilot as t, PUT_KUPOVINE } from '@/content/kupovina'
import { opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, robots: { index: false, follow: false } }

/** Prva ponuda posle kase. Ko odbije, ide na osnovu. */
export default function Autopilot() {
  return (
    <PonudaPosle t={t} proizvod="autopilot" cena={podesavanja.cenaAutopilota} recept="kofer" daHref={PUT_KUPOVINE.prvaProdaja} neHref={PUT_KUPOVINE.osnova}>
      <div className="bg-bela p-9 text-crna tel:p-6.5">
        <h2 className="text-podnaslov leading-[1.1]">{t.bonusi.naslov}</h2>
        <ul className="mt-7">
          {t.bonusi.stavke.map((b) => (
            <li key={b.naslov} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-siva-c8 py-5">
              <div className="min-w-0 flex-[1_1_300px]">
                <h3 className="text-28 leading-tight">{b.naslov}</h3>
                <p className="mt-1.5 text-siva-4a">{b.opis}</p>
              </div>
              <span className="font-serif text-23">{t.bonusi.cena}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-9 max-w-[34em] text-20 text-siva-c8">{t.nalog(podesavanja.cenaNaloga)}</p>
    </PonudaPosle>
  )
}
