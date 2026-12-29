import Image from 'next/image'
import { gdeSiTi, ponude } from '@/content/pocetna'
import { Tacka } from '../osnovno'
import { Kartice } from './kartice'
import { PonudaSam, PonudaZajedno } from './ponude'

/** Kartice, raskrsnica i dve ponude. Deo .put-otvoren je sakriven dok se ne izabere. */
export function Put() {
  return (
    <section id="put" className="@container/put">
      <div className="sadrzaj pt-22.5 pb-10 tel:pt-16">
        <Tacka gde="l" />
        <h2>{gdeSiTi.naslov}</h2>
        <p className="mt-5 mb-11 max-w-[34em] text-20 text-siva-b4">{gdeSiTi.opis}</p>
        <Kartice />
        <Tacka gde="l" className="block" />
      </div>
      <div className="put-otvoren relative">
        <Image
          src={ponude.slika.src}
          alt={ponude.slika.alt}
          quality={85}
          sizes="(max-width: 760px) 180vw, 100vw"
          className="aspect-2200/943 w-full tel:aspect-4/3 tel:object-cover"
        />
        <span data-pt="self" data-hole="0.044" className="absolute top-4/5 left-1/2" />
      </div>
      <div className="put-otvoren sadrzaj pt-6 pb-25">
        <Tacka gde="l" className="hidden h-px tel:block" />
        <div className="relative flex flex-wrap gap-x-24 gap-y-16 tel:gap-14">
          <span data-pt="self" data-side="n" className="absolute top-7.5 left-1/2 tel:hidden" />
          <span data-pt="self" data-side="n" className="absolute bottom-0 left-1/2 tel:hidden" />
          <PonudaSam />
          <PonudaZajedno />
        </div>
      </div>
    </section>
  )
}
