import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { Gravura } from '@/components/gravura/gravura'
import { Kliker } from '@/components/kliker/kliker'
import { Dugmad, Dugme, KrugZaSkok } from '@/components/osnovno'
import { Futer } from '@/components/sekcije/futer'
import { Izjave } from '@/components/sekcije/izjave'
import { Zaglavlje } from '@/components/zaglavlje'
import { opste, rezultati } from '@/content/pocetna'
import { studije as t } from '@/content/rezultati'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, description: t.opisStrane }

export default function Rezultati() {
  return (
    <main id="vrh" className="relative isolate overflow-clip bg-crna">
      <Zaglavlje />
      <section className="sadrzaj pt-17.5 pb-20 tel:pt-8 tel:pb-12">
        <h1 className="max-w-[13em] text-[clamp(40px,6vw,88px)] leading-none tracking-h1 text-balance">{t.naslov}</h1>
        <p className="mt-7 max-w-[34em] text-21 text-siva-dc tel:text-18">{t.opis}</p>
      </section>

      {t.stavke.map((s, i) => (
        <article key={s.ime} className="sadrzaj">
          <div className="grid grid-cols-2 items-center gap-x-18 gap-y-9 border-t border-siva-33 py-17.5 tel:grid-cols-1 tel:py-12">
            <Gravura
              slika={s.slika}
              recept={s.recept}
              style={{ '--py': s.kadar } as CSSProperties}
              sizes="(max-width: 760px) 90vw, 620px"
              className="relative aspect-4/3 w-full"
            />
            <div className={i % 2 ? '-order-1 tel:order-none' : ''}>
              <p className="text-siva-b4">{s.posao}</p>
              <h2 className="mt-2">{s.ime}</h2>
              <dl className="mt-8 flex flex-col gap-6">
                {(['pre', 'promena', 'posle'] as const).map((k) => (
                  <div key={k} data-row="d" className="red-tamni flex gap-6.5">
                    <KrugZaSkok grupa={`studija-${i}`} className="mt-1" />
                    <div>
                      <dt className="text-16 text-siva-a8">{t.redovi[k]}</dt>
                      <dd className={k === 'posle' ? 'mt-1 font-serif text-28 leading-[1.25]' : 'mt-1 text-20 text-siva-c8'}>{s[k]}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>
      ))}
      <p className="sadrzaj pb-15 text-16 text-siva-a8">{rezultati.napomena}</p>

      <Izjave />

      <section className="sadrzaj py-25 text-center tel:py-15">
        <h2>{t.kraj}</h2>
        <Dugmad className="mt-9 justify-center">
          <Dugme mesto="kraj" href={opste.putPlan.href}>
            {opste.putPlan.tekst}
          </Dugme>
          <Dugme mesto="kraj" href={opste.putPartnerstvo.href} boja="crno">
            {opste.putPartnerstvo.tekst}
          </Dugme>
        </Dugmad>
      </section>
      <Futer />
      <Kliker />
    </main>
  )
}
