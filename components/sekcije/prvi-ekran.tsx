import { meni, opste, prviEkran } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import { MeniDugme } from '../navigacija'
import { Dugmad, Dugme } from '../osnovno'

export function PrviEkran() {
  return (
    <section className="relative h-[clamp(640px,100vh,840px)] tel:h-[clamp(660px,100svh,820px)]">
      <Gravura
        slika={prviEkran.slika}
        recept="kugla"
        preload
        fetchPriority="high"
        sizes="(max-width: 760px) 790px, (max-width: 1493px) 1493px, 100vw"
        className="absolute inset-0 [--px:.82] tel:top-5.5 tel:h-[min(56%,440px)] tel:[--px:.98] tel:[--py:0] tab:[--px:.92]"
      />
      <div className="absolute inset-0 tel:bg-linear-to-b tel:from-transparent tel:from-26% tel:to-crna tel:to-55% tab:bg-[linear-gradient(to_right,rgba(0,0,0,.88)_28%,transparent_78%)]" />
      <div className="sadrzaj relative flex h-full flex-col justify-between pt-7 pb-14 tel:pt-3.5 tel:pb-6.5">
        <header className="flex flex-wrap justify-between gap-x-10 gap-y-1 leading-11">
          <a href="#vrh" className="font-serif text-23">
            {opste.ime}
          </a>
          <MeniDugme />
          <nav aria-label="Glavna navigacija" className="flex flex-wrap gap-x-7 tel:hidden">
            {meni.map((l) => (
              <a key={l.href} href={l.href}>
                {l.naziv}
              </a>
            ))}
          </nav>
        </header>
        <div>
          <h1 className="text-[clamp(50px,6.1vw,92px)] leading-[.98] tracking-h1 tel:text-[clamp(38px,11.4vw,54px)]">
            {prviEkran.naslov[0]} <br className="tel:hidden" />
            {prviEkran.naslov[1]}
          </h1>
          <p className="mt-7 max-w-125 text-21 leading-[1.45] text-siva-dc tel:mt-4.5 tel:text-18">{prviEkran.opis}</p>
          <Dugmad className="mt-9 tel:mt-6">
            <Dugme mesto="prvi-ekran" href={opste.putPlan.href}>{opste.putPlan.tekst}</Dugme>
            <Dugme mesto="prvi-ekran" href={opste.putPartnerstvo.href} boja="crno">
              {opste.putPartnerstvo.tekst}
            </Dugme>
          </Dugmad>
        </div>
      </div>
    </section>
  )
}
