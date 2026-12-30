import type { Slika } from '@/content/pocetna'
import type { ImeRecepta } from '../gravura/recepti'
import { Gravura } from '../gravura/gravura'
import { Dugmad, Dugme } from '../osnovno'

type Dugme = { href: string; tekst: string }
type Props = { uvod?: string; naslov: string; opis: string; slika: Slika; recept: ImeRecepta; prvo: Dugme; drugo?: Dugme }

/** Prvi ekran unutrašnjih strana: tekst levo, gravura desno, na telefonu gravura iznad. */
export function Uvod({ uvod, naslov, opis, slika, recept, prvo, drugo }: Props) {
  return (
    <section className="sadrzaj grid grid-cols-2 items-center gap-x-18 pt-6 pb-25 tel:flex tel:flex-col-reverse tel:items-stretch tel:gap-y-7 tel:pt-0 tel:pb-14 tab:gap-x-10">
      <div>
        {uvod && <p className="mb-4 text-20 text-siva-b4">{uvod}</p>}
        <h1 className="text-[clamp(44px,6vw,88px)] leading-none tracking-h1 text-balance">{naslov}</h1>
        <p className="mt-7 max-w-[27em] text-21 leading-[1.45] text-siva-dc tel:mt-4.5 tel:text-18">{opis}</p>
        <Dugmad className="mt-9 tel:mt-6">
          <Dugme mesto="uvod" href={prvo.href}>
            {prvo.tekst}
          </Dugme>
          {drugo && (
            <Dugme mesto="uvod" href={drugo.href} boja="crno">
              {drugo.tekst}
            </Dugme>
          )}
        </Dugmad>
      </div>
      <Gravura
        slika={slika}
        recept={recept}
        preload
        fetchPriority="high"
        sizes="(max-width: 760px) 90vw, 620px"
        className="relative aspect-square w-full tel:aspect-4/3"
      />
    </section>
  )
}
