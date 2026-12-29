import Image from 'next/image'
import { prepoznavanje } from '@/content/pocetna'
import { Tacka } from '../osnovno'

export function Prepoznavanje() {
  return (
    <section className="sadrzaj flex flex-wrap items-center gap-x-18 gap-y-12 pt-32.5 pb-15 tel:pt-15">
      <div className="min-w-0 flex-[1_1_520px]">
        <Tacka gde="l" />
        <h2 className="font-sans text-20 leading-normal tracking-normal text-siva-b4">{prepoznavanje.naslov}</h2>
        <div className="mt-7.5 flex flex-col gap-6.5 font-serif text-recenica leading-[1.22] tracking-[-.018em]">
          {prepoznavanje.recenice.map((r) => (
            <p key={r} data-lit="1">
              {r}
            </p>
          ))}
        </div>
        <Tacka gde="l" />
      </div>
      <Image
        src={prepoznavanje.slika.src}
        alt={prepoznavanje.slika.alt}
        quality={85}
        sizes="(max-width: 600px) 90vw, 520px"
        className="aspect-4/5 w-full max-w-130 min-w-0 flex-[1_1_360px] object-cover tel:aspect-square tab:mx-auto"
      />
    </section>
  )
}
