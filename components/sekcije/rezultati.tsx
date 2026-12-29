import Image from 'next/image'
import { rezultati } from '@/content/pocetna'
import { Oznaka, Tacka } from '../osnovno'

export function Rezultati() {
  return (
    <section id="rezultati" className="sadrzaj pt-15 pb-25 tel:pb-15">
      <Tacka gde="l" />
      <h2 className="mb-14">{rezultati.naslov}</h2>
      {rezultati.stavke.map((s) => (
        <article
          key={s.ko}
          className="flex scroll-mt-24 flex-wrap items-center justify-between gap-x-18 gap-y-7 border-t border-siva-33 py-9 last-of-type:border-b"
        >
          <div className="min-w-0 flex-[1_1_420px]">
            <p className="text-siva-b4">{s.ko}</p>
            <h3 className="mt-3.5 text-podnaslov leading-[1.15] tracking-h3">
              {s.rezultat}
              <Oznaka tekst="potvrdi" className="text-siva-a0" />
            </h3>
            <p className="mt-4 max-w-[30em] text-siva-c4">{s.opis}</p>
          </div>
          <Image
            src={s.slika.src}
            alt={s.slika.alt}
            quality={85}
            sizes="(max-width: 520px) 90vw, 470px"
            style={{ objectPosition: s.kadar }}
            className="aspect-3/2 w-full min-w-0 flex-[0_1_470px] object-cover"
          />
        </article>
      ))}
      <p className="mt-6 text-16 text-siva-a8">{rezultati.napomena}</p>
      <Tacka gde="l" />
    </section>
  )
}
