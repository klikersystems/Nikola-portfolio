import type { Metadata } from 'next'
import { Gravura } from '@/components/gravura/gravura'
import { Kliker } from '@/components/kliker/kliker'
import { OkvirLevka } from '@/components/levak/okvir'
import { PlanForma } from '@/components/levak/plan-forma'
import { Spisak } from '@/components/strane/spisak'
import { newsletter as t } from '@/content/newsletter'
import { brojke, opste } from '@/content/pocetna'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, description: t.opisStrane }

/** Besplatan 30-dnevni plan u zamenu za mejl. Jedini izlaz je mali link ka partnerstvu. */
export default function Newsletter() {
  return (
    <OkvirLevka gore={t.gore}>
      <main className="relative isolate overflow-clip">
        <section className="sadrzaj grid grid-cols-2 items-center gap-x-18 gap-y-9 pt-6 pb-20 tel:grid-cols-1 tel:pt-2 tel:pb-14 tab:gap-x-10">
          <div>
            <p className="text-20 text-siva-b4">{t.oznaka}</p>
            <h1 className="mt-4 text-[clamp(42px,5.6vw,84px)] leading-none tracking-h1 text-balance">{t.naslov}</h1>
            <p className="mt-6 max-w-[27em] text-21 leading-[1.45] text-siva-dc tel:text-18">{t.opis}</p>
          </div>
          <PlanForma />
        </section>

        <section aria-label={t.dokaz} className="sadrzaj pb-20 tel:pb-14">
          <p className="mb-6 text-siva-b4">{t.dokaz}</p>
          <div className="grid grid-cols-3 gap-x-14 gap-y-7 tab:gap-x-7 border-t border-siva-4a pt-8 tel:grid-cols-1">
            {brojke.stavke.map((s) => (
              <div key={s.broj}>
                <span className="block font-serif text-[38px] leading-[1.1] tracking-h3 tab:text-[29px]">{s.broj}</span>
                <span className="mt-2 block text-siva-c4">{s.opis}</span>
              </div>
            ))}
          </div>
          <p className="mt-7 text-16 text-siva-a8">{brojke.napomena}</p>
        </section>

        <section className="border-t border-siva-33">
          <div className="sadrzaj grid grid-cols-2 items-center gap-x-18 gap-y-10 py-20 tel:grid-cols-1 tel:py-14">
            <div>
              <h2 className="mb-11">{t.dobijas.naslov}</h2>
              <Spisak grupa="plan" stavke={t.dobijas.stavke} />
            </div>
            <Gravura slika={t.slika} recept="sveca" sizes="(max-width: 760px) 90vw, 620px" className="relative aspect-4/3 w-full" />
          </div>
        </section>
        <Kliker />
      </main>
    </OkvirLevka>
  )
}
