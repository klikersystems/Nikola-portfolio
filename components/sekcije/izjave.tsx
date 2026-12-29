import type { ReactNode } from 'react'
import { izjave } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { Zvezdica } from '../ikone'
import { PraznoMesto, Tacka } from '../osnovno'

const Zvezdice = ({ opis }: { opis: string }) => (
  <span role="img" aria-label={opis} className="inline-flex gap-1 text-bela">
    {[1, 2, 3, 4, 5].map((n) => (
      <Zvezdica key={n} />
    ))}
  </span>
)

/** Red koji se na telefonu prevlači u stranu. */
const Prevlacenje = ({ className, children }: { className: string; children: ReactNode }) => (
  <div
    className={`grid tel:-mx-6 tel:flex tel:snap-x tel:snap-mandatory tel:scroll-p-6 tel:gap-3.5 tel:overflow-x-auto tel:px-6 tel:pb-1.5 tel:[scrollbar-width:none] tel:[&>*]:shrink-0 tel:[&>*]:snap-start tab:gap-x-5.5 tab:gap-y-7 ${className}`}
  >
    {children}
  </div>
)

export function Izjave() {
  const { ocena, izjave: video, poruke } = podesavanja
  if (!video.length && !poruke.length) return null
  const opisOcene = ocena ? izjave.ocena(ocena.prosek, ocena.broj) : null

  return (
    <section id="izjave" className="sadrzaj pt-10 pb-25 tel:py-15">
      <Tacka gde="l" />
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-18 gap-y-5">
        <h2>{izjave.naslov}</h2>
        {opisOcene && (
          <p className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5 text-siva-c4">
            <Zvezdice opis={opisOcene} />
            <span>{opisOcene}</span>
          </p>
        )}
      </div>
      {video.length > 0 && (
        <Prevlacenje className="grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-7 gap-y-10 tel:[&>*]:w-4/5 tab:grid-cols-3">
          {video.map((v) => (
            <figure key={v.ime} className="min-w-0">
              <PraznoMesto className="aspect-4/5 text-16">Video: {v.ime}</PraznoMesto>
              <figcaption className="mt-4.5">
                {opisOcene && <Zvezdice opis={opisOcene} />}
                {v.recenica && <span className="mt-3 block font-serif text-25 leading-[1.3]">{v.recenica}</span>}
                <span className="mt-2.5 block text-siva-b4">{v.opis}</span>
              </figcaption>
            </figure>
          ))}
        </Prevlacenje>
      )}
      {poruke.length > 0 && (
        <>
          <h3 className="mt-[clamp(56px,6vw,88px)] mb-7 text-podnaslov leading-[1.15] tracking-h3">{izjave.poruke}</h3>
          <Prevlacenje className="grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4 tel:[&>*]:w-[66%] tab:grid-cols-4">
            {poruke.map((p) => (
              <PraznoMesto key={p} className="aspect-3/4 text-16">
                {p}
              </PraznoMesto>
            ))}
          </Prevlacenje>
        </>
      )}
      <Tacka gde="l" className="mt-10 block" />
    </section>
  )
}
