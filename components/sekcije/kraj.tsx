import Image from 'next/image'
import klikerSlika from '@/slike/kliker.webp'
import { kraj, opste } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import { Dugmad, Dugme } from '../osnovno'

export function Kraj() {
  return (
    <section className="relative">
      <div className="relative">
        <Gravura
          slika={kraj.slika}
          recept="dvojaVrata"
          sizes="(max-width: 760px) 180vw, 100vw"
          className="relative aspect-2200/943 w-full tel:aspect-4/3"
        />
        <Image
          src={klikerSlika}
          alt=""
          sizes="10vw"
          className="absolute top-[77.5%] left-1/2 w-[5.6%] -translate-1/2 rounded-full bg-crna shadow-[0_0_70px_8px_rgba(255,255,255,.55)] brightness-190 tel:w-[9.8%]"
        />
      </div>
      <div className="sadrzaj pt-11 pb-22.5 text-center">
        <h2>{kraj.naslov}</h2>
        <Dugmad className="mt-9 justify-center">
          <Dugme mesto="kraj" href={opste.putPlan.href}>
            {opste.putPlan.tekst}
          </Dugme>
          <Dugme mesto="kraj" href={opste.putPartnerstvo.href} boja="crno">
            {opste.putPartnerstvo.tekst}
          </Dugme>
        </Dugmad>
      </div>
    </section>
  )
}
