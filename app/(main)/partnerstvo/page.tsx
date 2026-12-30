import type { Metadata } from 'next'
import Link from 'next/link'
import { FormaPrijave } from '@/components/prijava/forma'
import { Kliker } from '@/components/kliker/kliker'
import { KrugZaSkok } from '@/components/osnovno'
import { Futer } from '@/components/sekcije/futer'
import { Rezultati } from '@/components/sekcije/rezultati'
import { VideoRam } from '@/components/sekcije/video'
import { PitanjaSpisak } from '@/components/strane/pitanja-spisak'
import { Spisak } from '@/components/strane/spisak'
import { Uvod } from '@/components/strane/uvod'
import { Zaglavlje } from '@/components/zaglavlje'
import { opste } from '@/content/pocetna'
import { partnerstvo as t } from '@/content/partnerstvo'
import { podesavanja } from '@/content/podesavanja'

export const metadata: Metadata = { title: `${t.naslovStrane} | ${opste.ime}`, description: t.opisStrane }

/** Partnerstvo za kreatore sa 50.000+ pratilaca. Sve vodi na formu u dnu strane. */
export default function Partnerstvo() {
  return (
    <main id="vrh" className="relative isolate overflow-clip bg-crna">
      <Zaglavlje />
      <Uvod
        uvod={t.uvod}
        naslov={t.naslov}
        opis={t.opis}
        slika={t.slika}
        recept="postolje"
        prvo={{ href: '#prijava', tekst: t.dugme }}
        drugo={{ href: '#faze', tekst: t.drugoDugme }}
      />

      <section className="sadrzaj pb-25 text-center tel:pb-15">
        <h2>{t.video.naslov}</h2>
        <p className="mx-auto mt-5 max-w-[32em] text-20 text-siva-c8">{t.video.opis}</p>
        <VideoRam id={podesavanja.vslPartnerstvoId} />
      </section>

      <section className="bg-bela text-crna">
        <div className="sadrzaj py-25 tel:py-16">
          <h2 className="mb-13 max-w-[12em] tel:mb-9">{t.razlika.naslov}</h2>
          <table className="w-full border-collapse text-left">
            <thead className="text-16 text-siva-4a tel:sr-only">
              <tr>
                <th scope="col" className="w-1/2 pr-8 pb-4 font-normal">{t.razlika.sada}</th>
                <th scope="col" className="pb-4 font-normal">{t.razlika.posle}</th>
              </tr>
            </thead>
            <tbody>
              {t.razlika.redovi.map(([sada, posle]) => (
                <tr key={sada} className="border-t border-siva-c8 align-baseline tel:block tel:py-5">
                  <td className="py-5.5 pr-8 text-20 text-siva-4a tel:block tel:p-0 tel:text-18">{sada}</td>
                  <td className="py-5.5 font-serif text-26 leading-[1.25] tel:mt-2 tel:block tel:p-0 tel:text-25">{posle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sadrzaj grid grid-cols-2 gap-x-18 gap-y-12 pt-27.5 tel:grid-cols-1 tel:pt-15">
        <h2 className="col-span-full">{t.model.naslov}</h2>
        <div>
          <h3 className="text-podnaslov">{t.model.ti.naslov}</h3>
          <ul className="mt-5 font-serif text-25 leading-[1.35]">
            {t.model.ti.stavke.map((x) => (
              <li key={x} className="border-t border-siva-33 py-4">
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-9 text-podnaslov">{t.model.mi.naslov}</h3>
          <Spisak grupa="model" stavke={t.model.mi.stavke} />
        </div>
      </section>

      <section id="faze" className="sadrzaj pt-27.5 pb-15 tel:pt-15 tel:pb-5">
        <h2 className="max-w-[13em]">{t.faze.naslov}</h2>
        <p className="mt-5.5 mb-14 max-w-[34em] text-20 text-siva-b4 tel:mb-10">{t.faze.opis}</p>
        {t.faze.stavke.map((f) => (
          <div
            key={f.naslov}
            data-row="d"
            className="red-tamni grid grid-cols-[26px_minmax(0,5fr)_minmax(0,8fr)] gap-x-6.5 gap-y-4 border-t border-siva-4a py-8 tel:grid-cols-[26px_minmax(0,1fr)] tel:gap-x-4.5"
          >
            <KrugZaSkok grupa="faze" className="mt-1.25" />
            <div>
              <h3 className="text-[32px] leading-tight">{f.naslov}</h3>
              <p className="mt-1.5 text-siva-b4">{f.kada}</p>
            </div>
            <dl className="grid grid-cols-[110px_minmax(0,1fr)] gap-x-5 gap-y-2.5 tel:col-start-2 tel:block">
              {[
                [t.faze.ja, f.ja],
                [t.faze.ti, f.ti],
                [t.faze.imas, f.imas],
              ].map(([sta, opis], i) => (
                <div key={sta} className="contents">
                  <dt className="text-16 leading-[27px] text-siva-a8 tel:mt-3">{sta}</dt>
                  <dd className={i === 2 ? 'text-bela' : 'text-siva-c8'}>{opis}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>

      <Rezultati />

      <section className="border-t border-siva-33">
        <div className="sadrzaj pt-25 pb-25 tel:py-15">
          <h2 className="mb-13 tel:mb-9">{t.zaKoga.naslov}</h2>
          <div className="grid grid-cols-2 gap-x-18 gap-y-12 tel:grid-cols-1">
            {[
              { naslov: t.zaKoga.da, stavke: t.zaKoga.daStavke, boja: 'text-bela' },
              { naslov: t.zaKoga.ne, stavke: t.zaKoga.neStavke, boja: 'text-siva-a8' },
            ].map((s) => (
              <div key={s.naslov}>
                <h3 className="font-sans text-20 text-siva-b4">{s.naslov}</h3>
                <ul className={`mt-5 font-serif text-25 leading-[1.35] ${s.boja}`}>
                  {s.stavke.map((x) => (
                    <li key={x} className="border-t border-siva-33 py-4">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-11 text-siva-c4">
            {t.zaKoga.drugo}{' '}
            <Link href={t.zaKoga.drugoLink.href} className="border-b border-siva-8a text-bela">
              {t.zaKoga.drugoLink.tekst}
            </Link>
            .
          </p>
        </div>
      </section>

      <PitanjaSpisak naslov={t.pitanja.naslov} stavke={t.pitanja.stavke} />

      <section id="prijava" className="scroll-mt-6 border-t border-siva-33">
        <div className="mx-auto max-w-225 px-6 pt-25 pb-30 tel:pt-15 tel:pb-16">
          <h2>{t.prijava.naslov}</h2>
          <p className="mt-5 mb-14 max-w-[34em] text-20 text-siva-c8 tel:mb-10">{t.prijava.opis}</p>
          <FormaPrijave />
        </div>
      </section>

      <Futer />
      <Kliker />
    </main>
  )
}
