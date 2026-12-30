import type { ReactNode } from 'react'
import { opste, ponude } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { IkonaKvacica } from '../ikone'
import { Dugme, Oznaka, PraznoMesto } from '../osnovno'

type Props = {
  id: string
  /** Put kome kartica pripada. Preporučena kartica je bela, vidi .ponuda u globals.css. */
  put: 'a' | 'b'
  naslov: string
  opis: ReactNode
  cena: ReactNode
  ispodCene: ReactNode
  dugmad: ReactNode
  dobijas: string
  stavke: string[]
  napomena?: string
}

/** Kartica ponude. Redovi obe kartice stoje u istoj visini, jer dele redove mreže. */
function Ponuda(p: Props) {
  return (
    <article
      id={p.id}
      data-put={p.put}
      className="ponuda row-span-5 ispod:put-b:data-[put=b]:-order-1 grid min-w-0 scroll-mt-24 grid-rows-subgrid gap-y-0 border p-10 tel:px-6 tel:py-8 tab:p-8"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-ponuda leading-[1.1] tracking-h3">{p.naslov}</h3>
          <span className="ponuda-znak mt-2 flex-none border border-current px-3 py-1 text-16">{ponude.preporuka}</span>
        </div>
        <p className="mt-4 text-20">{p.opis}</p>
      </div>
      <div className="flex flex-col justify-end pt-8">{p.cena}</div>
      <p className="ponuda-tise pt-3 text-16">{p.ispodCene}</p>
      <div className="flex flex-col gap-3 pt-7">{p.dugmad}</div>
      <div className="ponuda-linija mt-8 border-t pt-6.5">
        <h4 className="ponuda-tise text-16">{p.dobijas}</h4>
        <ul className="mt-3.5 flex flex-col gap-3">
          {p.stavke.map((s) => (
            <li key={s} className="flex gap-3.5">
              <IkonaKvacica />
              <span>{s}</span>
            </li>
          ))}
        </ul>
        {p.napomena && <p className="ponuda-tise mt-6 text-16">{p.napomena}</p>}
      </div>
    </article>
  )
}

const Cena = ({ children }: { children: string }) => (
  <span className="font-serif text-podnaslov leading-[1.15] tracking-h3">{children}</span>
)

function PonudaSam() {
  const t = ponude.sam
  return (
    <Ponuda
      id="sam"
      put="a"
      naslov={t.naslov}
      opis={t.opis}
      cena={<Cena>{t.cena}</Cena>}
      ispodCene={t.ispodCene}
      dugmad={
        <Dugme mesto="ponuda" href={opste.putPlan.href}>
          {opste.putPlan.tekst}
        </Dugme>
      }
      dobijas={t.dobijas}
      stavke={t.stavke}
    />
  )
}

function PonudaZajedno() {
  const t = ponude.zajedno
  const slobodno = podesavanja.slobodnaMesta
  return (
    <Ponuda
      id="zajedno"
      put="b"
      naslov={t.naslov}
      opis={t.opis}
      cena={<Cena>{t.cena}</Cena>}
      ispodCene={
        <>
          {slobodno === null ? t.mestaBezBroja : t.mesta(slobodno)}
          <Oznaka tekst="podesi broj" className="" />
        </>
      }
      dugmad={
        <Dugme mesto="ponuda" href={opste.putPartnerstvo.href}>
          {opste.putPartnerstvo.tekst}
        </Dugme>
      }
      dobijas={t.dobijas}
      stavke={t.stavke}
      napomena={t.napomena}
    />
  )
}

/** Dve kartice jedna pored druge, a na užem ekranu jedna ispod druge. */
export function Ponude() {
  return (
    <>
      <div className="grid grid-cols-2 gap-x-7 ispod:grid-cols-1 ispod:gap-y-6">
        <PonudaSam />
        <PonudaZajedno />
      </div>
      {podesavanja.bedzevi.length > 0 && (
        <div className="mx-auto mt-7 grid max-w-130 grid-cols-3 gap-2.5">
          {podesavanja.bedzevi.map((b) => (
            <PraznoMesto key={b} className="h-14 text-15">
              {b}
            </PraznoMesto>
          ))}
        </div>
      )}
    </>
  )
}
