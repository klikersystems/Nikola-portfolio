'use client'

import { useState } from 'react'
import { kasa as t, PROIZVODI, PUT_KUPOVINE } from '@/content/kupovina'
import { zapamtiPorudzbinu } from '@/lib/porudzbina'
import { Dugme } from '../osnovno'

/** Kasa: Prvi potez i tačno jedan dodatak, koji nije unapred označen. */
export function Porudzbina({ cena, cenaSkripti }: { cena: number; cenaSkripti: number }) {
  const [skripte, setSkripte] = useState(false)
  const ukupno = cena + (skripte ? cenaSkripti : 0)

  return (
    <>
      <div className="flex items-baseline justify-between gap-5 border-y border-siva-33 py-5">
        <div>
          <p className="font-serif text-28 leading-tight">{PROIZVODI.prviPotez}</p>
          <p className="mt-1 text-siva-b4">{t.opis}</p>
        </div>
        <span className="font-serif text-28 whitespace-nowrap">{cena} €</span>
      </div>

      <label className="mt-7 flex cursor-pointer items-start gap-4.5 border border-dashed border-siva-7a p-5 transition-colors hover:border-bela has-checked:border-solid has-checked:border-bela">
        <input
          type="checkbox"
          checked={skripte}
          onChange={() => setSkripte((s) => !s)}
          className="mt-1 size-5.5 flex-none appearance-none border border-siva-7a bg-crna checked:border-bela checked:bg-bela checked:bg-(image:--kvacica) checked:bg-center"
        />
        <span className="min-w-0 flex-1">
          <span className="block text-16 text-siva-b4">{t.dodatak.oznaka}</span>
          <span className="mt-1 block font-serif text-23 leading-tight">{PROIZVODI.skripte}</span>
          <span className="mt-1.5 block text-16 text-siva-b4">{t.dodatak.opis}</span>
        </span>
        <span className="font-serif text-23 whitespace-nowrap">+{cenaSkripti} €</span>
      </label>

      <div className="mt-8 flex items-baseline justify-between border-t border-bela pt-5">
        <span className="text-20">{t.ukupno}</span>
        <output className="font-serif text-[46px] leading-none">{ukupno} €</output>
      </div>
      <p className="mt-1.5 text-right text-16 text-siva-a8">{t.jednom}</p>
      <p className="mt-7 border border-dashed border-siva-55 p-6 text-center text-siva-b4">{t.placanje}</p>
      <Dugme
        mesto="kasa"
        href={PUT_KUPOVINE.autopilot}
        onClick={() => zapamtiPorudzbinu(skripte ? ['prviPotez', 'skripte'] : ['prviPotez'])}
        className="mt-5 w-full"
      >
        {t.dugme} {ukupno} €
      </Dugme>
    </>
  )
}
