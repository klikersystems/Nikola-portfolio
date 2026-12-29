import Image from 'next/image'
import { futer, koSamJa } from '@/content/pocetna'
import { Tacka } from '../osnovno'

export function KoSamJa() {
  return (
    <section id="ja" className="sadrzaj flex flex-wrap items-end gap-x-18 gap-y-12 pt-27.5 tel:py-15">
      <Tacka gde="r" className="-mt-10 -mb-12 h-px basis-full" />
      <div className="min-w-0 flex-[1_1_460px] pb-22.5">
        <h2>{koSamJa.naslov}</h2>
        <div className="mt-8 max-w-[32em] space-y-5 text-20 text-siva-d0">
          {koSamJa.pasusi.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {koSamJa.firma.pre}
            <a href={futer.firma.href} className="border-b border-siva-8a">
              {koSamJa.firma.link}
            </a>
            {koSamJa.firma.posle}
          </p>
        </div>
      </div>
      <Image
        src={koSamJa.slika.src}
        alt={koSamJa.slika.alt}
        quality={85}
        sizes="(max-width: 720px) 90vw, 640px"
        className="w-full max-w-160 min-w-0 flex-[1_1_460px] self-end mask-r-from-78% mask-r-to-100%"
      />
    </section>
  )
}
