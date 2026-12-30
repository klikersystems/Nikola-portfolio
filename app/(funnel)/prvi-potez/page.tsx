import type { Metadata } from 'next'
import { Gravura } from '@/components/gravura/gravura'
import { Kliker } from '@/components/kliker/kliker'
import { Porudzbina } from '@/components/kupovina/porudzbina'
import { OkvirLevka } from '@/components/levak/okvir'
import { Dugme } from '@/components/osnovno'
import { Tajmer } from '@/components/sekcije/cena'
import { PitanjaSpisak } from '@/components/strane/pitanja-spisak'
import { Spisak } from '@/components/strane/spisak'
import { Uvod } from '@/components/strane/uvod'
import { kasa } from '@/content/kupovina'
import { opste } from '@/content/pocetna'
import { kupovinaVidljiva, podesavanja } from '@/content/podesavanja'
import { prviPotez as t } from '@/content/prvi-potez'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, description: t.opisStrane }

/** Prodajna strana i kasa zajedno. Isti link ide i u oglase, uz UTM oznake. */
export default function PrviPotez() {
  return (
    <OkvirLevka>
      <main className="relative isolate overflow-clip">
        <Uvod
          naslov={t.naslov}
          opis={t.opis}
          slika={t.slika}
          recept="fioka"
          prvo={{ href: '#kasa', tekst: `${t.kupi}, ${podesavanja.cena} €` }}
          drugo={{ href: '#nacrt', tekst: t.nacrt.naslov }}
        />

        <section className="sadrzaj grid grid-cols-2 gap-x-18 gap-y-10 pb-25 tel:grid-cols-1 tel:pb-15">
          <h2>{t.problem.naslov}</h2>
          <Spisak grupa="problem" stavke={t.problem.stavke} />
        </section>

        <section className="border-t border-siva-33">
          <div className="sadrzaj grid grid-cols-2 items-center gap-x-18 gap-y-10 py-25 tel:grid-cols-1 tel:py-15">
            <Gravura
              slika={t.kako.slika}
              recept="izlog"
              sizes="(max-width: 760px) 90vw, 620px"
              className="relative aspect-square w-full tel:aspect-4/3"
            />
            <div>
              <h2 className="mb-11">{t.kako.naslov}</h2>
              <Spisak grupa="kako" stavke={t.kako.stavke} />
            </div>
          </div>
        </section>

        <section id="nacrt" className="border-t border-siva-33">
          <div className="sadrzaj grid grid-cols-2 gap-x-18 gap-y-10 py-25 tel:grid-cols-1 tel:py-15">
            <div>
              <h2>{t.nacrt.naslov}</h2>
              <p className="mt-5.5 text-20 text-siva-b4">{t.nacrt.opis}</p>
            </div>
            <Spisak grupa="nacrt" stavke={t.nacrt.stavke} />
          </div>
        </section>

        {podesavanja.povracajNovca && (
          <section className="bg-bela text-crna">
            <div className="sadrzaj py-20 text-center tel:py-14">
              <h2 className="mx-auto max-w-[12em]">{t.garancija.naslov}</h2>
              <p className="mx-auto mt-5 max-w-[32em] text-20 text-siva-4a">{t.garancija.opis}</p>
            </div>
          </section>
        )}

        <section id="kasa" className="sadrzaj scroll-mt-6 py-25 tel:py-15">
          <div className="mx-auto max-w-150">
            {kupovinaVidljiva ? (
              <>
                <h2 className="mb-9">{kasa.naslov}</h2>
                <Tajmer rok={podesavanja.rok} className="pb-7 text-siva-c8" />
                <Porudzbina cena={podesavanja.cena} cenaSkripti={podesavanja.cenaSkripti} />
              </>
            ) : (
              <div className="text-center">
                <p className="mb-8 font-serif text-preporuka leading-[1.3]">{t.uskoro.opis}</p>
                <Dugme mesto="kasa" href="/newsletter">
                  {t.uskoro.dugme}
                </Dugme>
              </div>
            )}
          </div>
        </section>

        <PitanjaSpisak naslov={t.pitanja.naslov} stavke={t.pitanja.stavke} />
        <Kliker />
      </main>
    </OkvirLevka>
  )
}
