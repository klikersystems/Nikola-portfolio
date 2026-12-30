import Link from 'next/link'
import { futer, mreze, opste } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import { IkonaMreze } from '../ikone'
import { KolaciciDugme } from '../kolacici'
import { Dugme } from '../osnovno'

/** Pravne strane, u novom tabu da ne prekinu kupovinu. */
export const PravniLinkovi = () =>
  futer.pravne.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noopener">
      {l.naziv}
    </a>
  ))

export function Futer() {
  return (
    <footer className="sadrzaj border-t border-siva-33 pt-11 pb-9 text-siva-c4">
      <div id="pismo" className="mb-11 flex flex-wrap items-center gap-x-18 gap-y-8 border-b border-siva-33 pt-3 pb-14">
        <Gravura
          slika={futer.slika}
          recept="sveca"
          sizes="380px"
          className="relative aspect-4/3 w-full min-w-0 flex-[0_1_380px]"
        />
        <div className="max-w-full min-w-0 flex-[1_1_440px]">
          <h2 className="text-pismo text-bela tel:text-h2-telefon">{futer.naslov}</h2>
          <p className="mt-4 mb-6.5 text-20">{futer.opis}</p>
          <Dugme mesto="futer" href={opste.putPlan.href} className="tel:w-full">
            {futer.dugme}
          </Dugme>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <a href="#vrh" className="font-serif text-26 leading-11 text-bela">
          {opste.ime}
        </a>
        <div className="flex flex-wrap gap-2.5 text-bela">
          {mreze.map((m) => (
            <a
              key={m.naziv}
              href={m.href}
              aria-label={m.naziv}
              data-mreza={m.naziv}
              className="inline-flex size-12 items-center justify-center rounded-full border border-siva-4a"
            >
              <IkonaMreze naziv={m.naziv} />
            </a>
          ))}
        </div>
      </div>
      <nav aria-label="Strane" className="mt-6 flex flex-wrap gap-x-7 leading-11 text-bela">
        {futer.strane.map((s) => (
          <Link key={s.href} href={s.href}>
            {s.naziv}
          </Link>
        ))}
      </nav>
      <div className="mt-2 flex flex-wrap justify-between gap-x-10 text-16 leading-11">
        <span>{futer.prava}</span>
        <span className="flex flex-wrap gap-x-7">
          <PravniLinkovi />
          <KolaciciDugme />
          <a href={futer.firma.href}>{futer.firma.naziv}</a>
          <a href="#vrh">{futer.naVrh}</a>
        </span>
      </div>
    </footer>
  )
}
