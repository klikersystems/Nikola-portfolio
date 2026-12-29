import Image from 'next/image'
import { komeNeMogu } from '@/content/pocetna'

export function KomeNeMogu() {
  return (
    <section className="sadrzaj flex flex-wrap items-center gap-x-18 gap-y-12 pt-25 pb-17.5 tel:py-15">
      <div className="min-w-0 flex-[1_1_420px]">
        <h2>{komeNeMogu.naslov}</h2>
        <ul className="mt-9 font-serif text-25 leading-[1.35]">
          {komeNeMogu.stavke.map((s) => (
            <li key={s} className="border-t border-siva-33 py-4">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <Image
        src={komeNeMogu.slika.src}
        alt={komeNeMogu.slika.alt}
        quality={85}
        sizes="(max-width: 640px) 90vw, 560px"
        className="aspect-4/5 w-full max-w-140 min-w-0 flex-[1_1_400px] object-cover tab:mx-auto"
      />
    </section>
  )
}
