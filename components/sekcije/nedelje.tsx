import { nedelje } from '@/content/pocetna'

export function Nedelje() {
  return (
    <section className="bg-bela text-crna">
      <div className="sadrzaj relative py-25 tel:py-16">
        {/* Kliker dolazi iznad prve pločice, pa tek onda skoči na nju. */}
        <span data-pt="self" className="absolute top-15 left-[70%]" />
        <div className="mb-13">
          <h2>{nedelje.naslov}</h2>
          <p className="mt-4.5 max-w-[28em] text-siva-4a">{nedelje.opis}</p>
        </div>
        <span data-pt="self" data-g="faze" className="-mt-7.5 mb-7.5 ml-[70%] block w-0" />
        {nedelje.faze.map((f) => (
          <div
            key={f.naslov}
            data-row="b"
            className="grid grid-cols-12 items-center gap-y-2.5 border-t border-siva-c8 py-4.75 tel:gap-y-8"
          >
            <div className="col-span-5 pr-6 tel:col-span-full">
              <span className="faza-naziv block font-serif text-25 leading-tight">{f.naslov}</span>
              <span className="text-16 text-siva-4a">{f.opis}</span>
            </div>
            <div className="col-[6/-1] grid h-9 grid-cols-12 tel:col-span-full">
              <div
                data-pt="self"
                data-top="1"
                data-g="faze"
                style={{ gridColumn: `${f.od} / ${f.do + 1}` }}
                className="plocica flex items-center justify-center text-15 whitespace-nowrap"
              >
                {f.od}–{f.do}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
