'use client'

import type { Proizvod } from '@/content/kupovina'
import { odluci } from '@/lib/porudzbina'
import { Dugme } from '../osnovno'

type Props = { proizvod: Proizvod; da: { tekst: string; href: string }; ne: { tekst: string; href: string } }

/** „Da“ dodaje jednim klikom, „ne“ vodi dalje. Dok naplata nije povezana, oba samo vode na sledeću stranu. */
export function Odluka({ proizvod, da, ne }: Props) {
  return (
    <div className="flex flex-col items-start gap-y-5 tel:items-stretch tel:text-center">
      <Dugme mesto={`${proizvod}-da`} href={da.href} onClick={() => odluci(proizvod, true)}>
        {da.tekst}
      </Dugme>
      <a
        href={ne.href}
        data-cta={`${proizvod}-ne`}
        onClick={() => odluci(proizvod, false)}
        className="leading-11 text-siva-c8 underline decoration-1 underline-offset-6"
      >
        {ne.tekst}
      </a>
    </div>
  )
}
