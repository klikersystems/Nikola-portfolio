import type { ReactNode } from 'react'
import Image from 'next/image'
import klikerSlika from '@/slike/kliker.webp'
import { opste, ponude } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { Dugme, Oznaka, PraznoMesto } from '../osnovno'
import { Cena } from './cena'

/** Leva šina po kojoj kliker silazi niz izabranu ponudu. */
const Sina = ({ strana }: { strana: 'a' | 'b' }) => (
  <div className="flex w-6.5 flex-none flex-col justify-between tel:hidden">
    <span className="krug mt-3" data-pt="self" data-side={strana} />
    <span className="krug" data-pt="self" data-side={strana} />
  </div>
)

function Ponuda(p: { id: string; strana: 'a' | 'b'; naslov: string; opis: ReactNode; stavke: string[][]; className: string; children: ReactNode }) {
  return (
    <article
      id={p.id}
      className={`flex min-w-0 flex-[1_1_420px] scroll-mt-24 gap-6.5 transition-opacity duration-500 ${p.className}`}
    >
      <Sina strana={p.strana} />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-ponuda leading-[1.1] tracking-h3">{p.naslov}</h3>
        <p className="mt-4.5 text-20">{p.opis}</p>
        <dl className="mt-6">
          {p.stavke.map(([sta, opis]) => (
            <div key={sta} className="border-t border-siva-33 py-3">
              <dt className="text-16 text-siva-a8">{sta}</dt>
              <dd className="mt-0.5">{opis}</dd>
            </div>
          ))}
        </dl>
        {p.children}
      </div>
    </article>
  )
}

export function PonudaSam() {
  const t = ponude.sam
  return (
    <Ponuda
      id="sam"
      strana="a"
      naslov={t.naslov}
      opis={
        <>
          {t.opis[0]}
          <strong className="border-b border-bela font-normal">{t.opis[1]}</strong>
          {t.opis[2]}
        </>
      }
      stavke={t.stavke}
      className="put-b:opacity-60"
    >
      <div className="mt-auto pt-7">
        <Cena
          cena={podesavanja.cena}
          redovnaCena={podesavanja.redovnaCena}
          rok={podesavanja.rok}
          povracajNovca={podesavanja.povracajNovca}
        />
        {podesavanja.bedzevi.length > 0 && (
          <div className="mt-5.5 grid grid-cols-3 gap-2.5">
            {podesavanja.bedzevi.map((b) => (
              <PraznoMesto key={b} className="h-14 text-15">
                {b}
              </PraznoMesto>
            ))}
          </div>
        )}
      </div>
    </Ponuda>
  )
}

export function PonudaZajedno() {
  const t = ponude.zajedno
  const slobodno = podesavanja.slobodnaMesta
  return (
    <Ponuda
      id="prijava"
      strana="b"
      naslov={t.naslov}
      opis={t.opis}
      stavke={t.stavke}
      className="put-a:opacity-60 ispod:put-b:-order-1"
    >
      <div className="pt-7">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-siva-33 pt-4.5 pb-6.5">
          <span aria-hidden="true" className="flex gap-2.5">
            {[0, 1, 2, 3].map((k) => (
              <Image
                key={k}
                src={klikerSlika}
                alt=""
                sizes="34px"
                className={`size-8.5 brightness-180 ${slobodno === null || k < slobodno ? '' : 'opacity-22'}`}
              />
            ))}
          </span>
          <span>
            {slobodno === null ? t.mestaBezBroja : t.mesta(slobodno)}
            <Oznaka tekst="podesi broj" className="text-siva-a8" />
          </span>
        </div>
        <Dugme mesto="ponuda" href="/prijava" className="tel:w-full">
          {opste.prijaviSeZaSaradnju}
        </Dugme>
      </div>
      <p className="mt-3.5 text-16 text-siva-a8">{t.napomena}</p>
    </Ponuda>
  )
}
