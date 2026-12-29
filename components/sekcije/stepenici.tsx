import type { CSSProperties } from 'react'
import { stepenici } from '@/content/pocetna'
import { KrugZaSkok, Tacka } from '../osnovno'

export function Stepenici() {
  return (
    <section id="kako" className="sadrzaj pt-22.5 pb-27.5 tel:py-15">
      <Tacka gde="l" className="block" />
      <h2 className="max-w-[13em]">{stepenici.naslov}</h2>
      <p className="mt-5.5 mb-7 max-w-[34em] text-20 text-siva-b4">{stepenici.opis}</p>
      <Tacka gde="l" className="mb-7 block" />
      {stepenici.stavke.map((s, i) => (
        <div
          key={s.naslov}
          data-row="d"
          style={{ '--pomeraj': `${i * 7}%` } as CSSProperties}
          className="red-tamni ml-(--pomeraj) flex gap-6.5 border-t border-siva-4a py-5.5 tel:ml-0"
        >
          <KrugZaSkok grupa="step" className="mt-1.25" />
          <div className="flex flex-1 flex-wrap gap-x-8 gap-y-1">
            <h3 className="flex-[0_0_230px] text-28 leading-tight">{s.naslov}</h3>
            <p className="mt-1 flex-[1_1_260px] text-siva-c4">{s.opis}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
