import type { ReactNode } from 'react'
import { prijava } from '@/content/prijava'
import type { PoljePrijave } from '@/lib/provera'

const izgled =
  'block w-full rounded-none border-b border-bela bg-crna text-[22px] text-bela aria-invalid:border-b-2 disabled:opacity-55'

type Props = {
  ime: PoljePrijave
  greska?: string
  neObavezno?: boolean
  vrsta?: 'text' | 'email' | 'tel'
  popuni?: string
  primer?: string
  /** Spisak mogućnosti, umesto polja za kucanje. */
  izbor?: readonly string[]
  dugacko?: boolean
}

/** Jedno polje: natpis, samo donja linija, a greška običnim rečima ispod. */
export function Polje({ ime, greska, neObavezno, vrsta = 'text', popuni, primer, izbor, dugacko }: Props) {
  const zajednicko = {
    id: ime,
    name: ime,
    'aria-required': !neObavezno,
    'aria-invalid': !!greska,
    'aria-describedby': greska ? `${ime}-greska` : undefined,
  }
  let polje: ReactNode
  if (izbor) {
    polje = (
      <span className="relative block">
        <select {...zajednicko} defaultValue="" className={`${izgled} h-14.5 cursor-pointer appearance-none pr-10`}>
          <option value="" disabled>
            {prijava.izaberi}
          </option>
          {izbor.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-4.5 right-1 size-5.5 fill-none stroke-current text-bela">
          <path d="M5 9l7 7 7-7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    )
  } else if (dugacko) {
    polje = <textarea {...zajednicko} rows={3} className={`${izgled} field-sizing-content min-h-28 resize-none py-3 leading-[1.4]`} />
  } else {
    polje = <input {...zajednicko} type={vrsta} autoComplete={popuni} placeholder={primer} className={`${izgled} h-14.5`} />
  }
  return (
    <div>
      <label htmlFor={ime} className="block text-siva-b4">
        {prijava.polja[ime]}
        {neObavezno && <span className="text-siva-a8">, {prijava.neObavezno}</span>}
      </label>
      {polje}
      {greska && (
        <p id={`${ime}-greska`} className="mt-2 text-bela">
          {greska}
        </p>
      )}
    </div>
  )
}
