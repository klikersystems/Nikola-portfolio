import { prepoznavanje } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'

export function Prepoznavanje() {
  return (
    <section className="sadrzaj grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-center gap-x-6 pt-20 pb-5 tel:grid-cols-1 tel:pt-15 tab:grid-cols-1">
      <div className="relative z-1 min-w-0">
        <h2 className="font-sans text-20 leading-normal tracking-normal text-siva-b4">{prepoznavanje.naslov}</h2>
        <div className="mt-7.5 flex flex-col gap-6.5 font-serif text-[clamp(25px,2.6vw,37px)] leading-[1.24] tracking-[-.018em]">
          {prepoznavanje.recenice.map((r) => (
            <p key={r} data-lit="1">
              {r}
            </p>
          ))}
        </div>
      </div>
      <Gravura
        slika={prepoznavanje.slika}
        recept="telefon"
        sizes="(max-width: 1040px) 135vw, 1100px"
        className="relative -mr-[clamp(0px,4vw,60px)] aspect-6/7 min-w-0 tel:-mx-6 tel:aspect-6/7 tab:mx-auto tab:w-full tab:max-w-170"
      />
    </section>
  )
}
