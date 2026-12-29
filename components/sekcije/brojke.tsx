import { brojke } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { Oznaka, PraznoMesto, Tacka } from '../osnovno'

export function Brojke() {
  return (
    <section aria-label="Rezultati ukratko" className="sadrzaj">
      <Tacka gde="l" className="block" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-14 gap-y-8 border-t border-siva-4a pt-10 pb-7 tel:gap-5.5 tel:pt-7.5 tel:pb-5 tab:grid-cols-3 tab:gap-x-5.5 tab:gap-y-7">
        {brojke.stavke.map((s) => (
          <a key={s.broj} href="#rezultati">
            <span className="block font-serif text-[42px] leading-[1.1] tracking-h3 tel:text-[36px] tab:text-[33px] tab:whitespace-nowrap">
              {s.broj}
            </span>
            <span className="mt-2 block text-siva-c4">{s.opis}</span>
          </a>
        ))}
      </div>
      <p className="text-16 text-siva-a8">
        {brojke.napomena}
        <Oznaka tekst="potvrdi brojke" />
      </p>
      {podesavanja.logotipi.length > 0 && (
        <div className="mt-16">
          <p className="mb-5 text-siva-b4">{brojke.logotipi}</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5 tel:grid-cols-3 tel:gap-2.5 tab:grid-cols-6">
            {podesavanja.logotipi.map((l) => (
              <PraznoMesto key={l} className="h-18 text-16 tel:h-14">
                {l}
              </PraznoMesto>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
