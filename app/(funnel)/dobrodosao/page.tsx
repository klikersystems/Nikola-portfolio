import type { Metadata } from 'next'
import { Pregled } from '@/components/kupovina/pregled'
import { OkvirLevka } from '@/components/levak/okvir'
import { Dugme } from '@/components/osnovno'
import { dobrodosao as t } from '@/content/kupovina'
import { MEJL, opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, robots: { index: false, follow: false } }

export default function Dobrodosao() {
  return (
    <OkvirLevka posleKase>
      <main className="mx-auto flex w-full max-w-190 flex-col items-center px-6 pt-12 pb-22.5 text-center tel:pt-8 tel:pb-14">
        <span aria-hidden="true" className="kliker-miruje" />
        <h1 className="mt-12 text-h2 leading-[1.04] tracking-h2 text-balance">{t.naslov}</h1>
        <p className="mt-5 max-w-[30em] text-20 text-siva-c8">{t.opis}</p>
        {podesavanja.portal ? (
          <Dugme mesto="portal" href={podesavanja.portal} className="mt-9 w-full max-w-120">
            {t.dugme}
          </Dugme>
        ) : (
          <>
            <span aria-disabled="true" className="dugme dugme-belo mt-9 w-full max-w-120">
              {t.dugme}
            </span>
            <p className="mt-2.5 text-16 text-siva-a8">{t.uskoro}</p>
          </>
        )}
        <section className="mt-15 w-full">
          <h2 className="mb-6 text-podnaslov">{t.uzeo}</h2>
          <Pregled />
        </section>
        <p className="mt-9 text-18 text-siva-a8">
          {t.spam}{' '}
          <a href={`mailto:${MEJL}`} className="border-b border-siva-8a">
            {MEJL}
          </a>
          .
        </p>
      </main>
    </OkvirLevka>
  )
}
