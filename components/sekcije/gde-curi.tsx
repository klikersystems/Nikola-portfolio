import Image from 'next/image'
import { gdeCuri } from '@/content/pocetna'
import { KrugZaSkok } from '../osnovno'

export function GdeCuri() {
  return (
    <section className="sadrzaj flex flex-wrap items-center gap-x-18 gap-y-12 pt-32.5 pb-25 tel:py-15">
      <Image
        src={gdeCuri.slika.src}
        alt={gdeCuri.slika.alt}
        quality={85}
        sizes="(max-width: 640px) 90vw, 560px"
        className="aspect-4/5 w-full max-w-140 min-w-0 flex-[1_1_380px] object-cover tel:aspect-square tab:mx-auto"
      />
      <div className="min-w-0 flex-[1_1_460px]">
        <h2>{gdeCuri.naslov}</h2>
        <div className="mt-14 flex flex-col gap-8.5">
          {gdeCuri.stavke.map((s) => (
            <div key={s.naslov} data-row="d" className="red-tamni flex gap-6.5">
              <KrugZaSkok grupa="curi" className="mt-1" />
              <div>
                <h3 className="text-28 leading-[1.2]">{s.naslov}</h3>
                <p className="mt-2 text-siva-b4">{s.opis}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
