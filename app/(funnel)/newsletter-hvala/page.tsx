import type { Metadata } from 'next'
import { Gravura } from '@/components/gravura/gravura'
import { OkvirLevka } from '@/components/levak/okvir'
import { Dugme } from '@/components/osnovno'
import { newsletterHvala as t } from '@/content/newsletter'
import { opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { prviPotez } from '@/content/prvi-potez'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, robots: { index: false, follow: false } }

/** Potvrda, pa tihi most ka Prvom potezu. */
export default function NewsletterHvala() {
  return (
    <OkvirLevka>
      <main className="overflow-clip">
        <section className="mx-auto flex max-w-225 flex-col items-center px-6 pt-17.5 pb-22.5 text-center tel:pt-12 tel:pb-14">
          <span aria-hidden="true" className="kliker-miruje" />
          <h1 className="mt-14 text-h2 leading-[1.04] tracking-h2 text-balance">{t.naslov}</h1>
          <p className="mt-5 max-w-[30em] text-20 text-siva-c8">{t.opis}</p>
        </section>
        <section className="border-t border-siva-33">
          <div className="sadrzaj grid grid-cols-2 items-center gap-x-18 gap-y-9 py-20 tel:grid-cols-1 tel:py-14">
            <Gravura slika={prviPotez.slika} recept="fioka" sizes="(max-width: 760px) 90vw, 620px" className="relative aspect-4/3 w-full" />
            <div>
              <p className="text-20 text-siva-b4">{t.most.uvod}</p>
              <h2 className="mt-3">{t.most.naslov}</h2>
              <p className="mt-5 mb-8 max-w-[30em] text-20 text-siva-c8">{t.most.opis(`${podesavanja.cena} €`)}</p>
              <Dugme mesto="most" href="/prvi-potez" className="tel:w-full">
                {t.most.dugme}
              </Dugme>
            </div>
          </div>
        </section>
      </main>
    </OkvirLevka>
  )
}
