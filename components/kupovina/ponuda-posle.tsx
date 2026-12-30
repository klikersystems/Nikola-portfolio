import type { ReactNode } from 'react'
import type { Proizvod } from '@/content/kupovina'
import type { Slika } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import type { ImeRecepta } from '../gravura/recepti'
import { Kliker } from '../kliker/kliker'
import { OkvirLevka } from '../levak/okvir'
import { Spisak } from '../strane/spisak'
import { Odluka } from './odluka'

type Tekst = {
  uvod: string
  naslov: string
  opis: string
  slika: Slika
  dobijas: string
  stavke: { naslov: string; opis: string }[]
  da: string
  ne: string
  napomena: string
}
type Props = { t: Tekst; proizvod: Proizvod; cena: string; recept: ImeRecepta; daHref: string; neHref: string; children: ReactNode }

/** Jedna ponuda odmah posle plaćanja. */
export function PonudaPosle({ t, proizvod, cena, recept, daHref, neHref, children }: Props) {
  const izbor = <Odluka proizvod={proizvod} da={{ tekst: t.da, href: daHref }} ne={{ tekst: t.ne, href: neHref }} />
  // Široka gravura je ovde isečena sa strane, pa joj se ivice stapaju sa crnom.
  const siroka = t.slika.src.width / t.slika.src.height > 2
  const iznos = <p className="mb-6 font-serif text-[56px] leading-none tracking-h3">{cena}</p>
  return (
    <OkvirLevka posleKase>
      <main className="relative isolate overflow-clip">
        <section className="sadrzaj grid grid-cols-2 items-center gap-x-18 gap-y-9 pt-6 pb-20 tel:grid-cols-1 tel:pt-2 tel:pb-14 tab:gap-x-10">
          <div>
            <p className="text-20 text-siva-b4">{t.uvod}</p>
            <h1 className="mt-5 text-[clamp(38px,4.6vw,68px)] leading-[1.04] tracking-h2 text-balance">{t.naslov}</h1>
            <p className="mt-6 mb-8 max-w-[28em] text-21 leading-[1.45] text-siva-dc tel:text-18">{t.opis}</p>
            {iznos}
            {izbor}
          </div>
          <Gravura
            slika={t.slika}
            recept={recept}
            preload
            fetchPriority="high"
            sizes="(max-width: 760px) 200vw, 1100px"
            className={`relative aspect-4/3 w-full ${siroka ? 'mask-x-from-80% mask-x-to-100% mask-y-from-85% mask-y-to-100%' : ''}`}
          />
        </section>
        <section className="border-t border-siva-33">
          <div className="sadrzaj grid grid-cols-2 gap-x-18 gap-y-10 py-20 tel:grid-cols-1 tel:py-14">
            <h2>{t.dobijas}</h2>
            <Spisak grupa="dobijas" stavke={t.stavke} />
          </div>
        </section>
        <section className="sadrzaj pb-20 tel:pb-14">
          {children}
          <div className="mt-11">
            {iznos}
            {izbor}
          </div>
          <p className="mt-6 max-w-[36em] text-16 text-siva-a8">{t.napomena}</p>
        </section>
        <Kliker />
      </main>
    </OkvirLevka>
  )
}
