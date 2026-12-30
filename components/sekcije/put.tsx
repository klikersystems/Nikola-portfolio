import { gdeSiTi, ponude } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import { Kartice } from './kartice'
import { Ponude } from './ponude'

/** Kartice, raskrsnica i dve ponude. Deo .put-otvoren je sakriven dok se ne izabere. */
export function Put() {
  return (
    <section id="put" className="@container/put">
      <div className="sadrzaj pt-22.5 pb-10 tel:pt-16">
        <h2>{gdeSiTi.naslov}</h2>
        <p className="mt-5 mb-11 max-w-[34em] text-20 text-siva-b4">{gdeSiTi.opis}</p>
        <Kartice />
      </div>
      <div className="put-otvoren relative">
        <Gravura
          slika={ponude.slika}
          recept="raskrsnica"
          sizes="(max-width: 760px) 180vw, 100vw"
          className="relative aspect-2200/943 w-full tel:aspect-4/3"
        />
      </div>
      <div className="put-otvoren sadrzaj pt-6 pb-25">
        <Ponude />
      </div>
    </section>
  )
}
