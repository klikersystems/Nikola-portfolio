import Image from 'next/image'
import klikerSlika from '@/slike/kliker.webp'
import { kraj, opste } from '@/content/pocetna'
import { Dugmad, Dugme, Tacka } from '../osnovno'

export function Kraj() {
  return (
    <section className="relative">
      <div className="relative">
        <Tacka gde="r" className="absolute top-0" />
        <Image
          src={kraj.slika.src}
          alt={kraj.slika.alt}
          quality={85}
          sizes="(max-width: 760px) 180vw, 100vw"
          className="aspect-2200/943 w-full tel:aspect-4/3 tel:object-cover"
        />
        <span data-pt="self" data-hole="0.027" className="absolute top-[77.5%] left-1/2" />
        <Image
          data-kraj
          src={klikerSlika}
          alt=""
          sizes="10vw"
          className="absolute top-[77.5%] left-1/2 w-[5.6%] -translate-1/2 rounded-full bg-crna shadow-[0_0_70px_8px_rgba(255,255,255,.55)] brightness-190 tel:w-[9.8%]"
        />
      </div>
      <div className="sadrzaj pt-11 pb-22.5 text-center">
        <h2>{kraj.naslov}</h2>
        <Dugmad className="mt-9 justify-center">
          <Dugme mesto="kraj" href="#sam" boja="crno">
            {opste.krecemSam}
          </Dugme>
          <Dugme mesto="kraj" href="#prijava">{opste.prijaviSeZaSaradnju}</Dugme>
        </Dugmad>
      </div>
    </section>
  )
}
