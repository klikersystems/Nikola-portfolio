import { merim } from '@/content/pocetna'
import { Gravura } from '../gravura/gravura'
import { podesavanja } from '@/content/podesavanja'
import { Dugme, KrugZaSkok, PraznoMesto } from '../osnovno'

/** Sto tačaka u četiri reda, prvih n je upaljeno. */
function tackice(n: number) {
  let upaljene = ''
  let ugasene = ''
  for (let k = 0; k < 100; k++) {
    const t = `M${8 + (k % 25) * 16} ${8 + Math.floor(k / 25) * 16}h.01`
    if (k < n) upaljene += t
    else ugasene += t
  }
  return { upaljene, ugasene }
}

export function Merim() {
  return (
    <section id="merim" className="relative">
      <div className="sadrzaj pt-30 pb-5 tel:pt-16">
        <h2 className="max-w-[12em]">{merim.naslov}</h2>
        <p className="mt-6 max-w-[34em] text-20 text-siva-c8">{merim.opis}</p>
      </div>
      <Gravura
        slika={merim.slika}
        sizes="(max-width: 760px) 120vw, (max-width: 1680px) 100vw, 1680px"
        className="relative mx-auto aspect-2200/943 w-full max-w-420 tel:aspect-2/1"
      />
      <div className="sadrzaj pt-6 pb-10">
        {merim.kapije.map((k) => {
          const t = tackice(k.broj)
          return (
            <div
              key={k.naslov}
              data-row="d"
              className="red-tamni flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-siva-4a py-6 tel:grid tel:grid-cols-[minmax(0,1fr)_auto] tel:items-start tel:gap-x-4 tel:gap-y-3.5 tab:flex-nowrap tab:gap-6"
            >
              <div className="flex min-w-0 flex-[1_1_380px] gap-6.5 tab:flex-[1_1_250px]">
                <KrugZaSkok grupa="meri" className="mt-1.25" />
                <div>
                  <h3 className="text-28 leading-tight">{k.naslov}</h3>
                  <p className="mt-1.5 text-siva-c4">{k.opis}</p>
                </div>
              </div>
              <svg
                viewBox="0 0 400 64"
                role="img"
                aria-label={`${k.broj} od 100 ljudi ${k.sta}`}
                strokeLinecap="round"
                fill="none"
                className="h-auto max-w-115 min-w-0 flex-[1_1_300px] tel:col-span-full tel:row-start-2 tel:w-full tel:max-w-none tab:flex-[1_1_220px]"
              >
                {t.ugasene && <path d={t.ugasene} strokeWidth="8" className="stroke-siva-3d" />}
                <path d={t.upaljene} strokeWidth="10" className="stroke-bela" />
              </svg>
              <div className="flex-[0_0_190px] tel:col-start-2 tel:row-start-1 tel:max-w-32 tel:text-right tab:flex-[0_0_130px]">
                <span className="block font-serif text-[46px] leading-none tracking-h3">{k.broj}</span>
                <span className="mt-1.5 block text-16 text-siva-c4">{k.sta}</span>
              </div>
            </div>
          )
        })}
        <p className="border-t border-siva-4a pt-5.5 text-16 text-siva-a8">{merim.napomena}</p>
      </div>
      <div className="sadrzaj pt-17.5 pb-10 tel:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-x-18 gap-y-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <h3 className="text-podnaslov leading-[1.15] tracking-h3">{merim.klikerOs.naslov}</h3>
            <p className="mt-4.5 max-w-[34em] text-20 text-siva-c8">{merim.klikerOs.opis}</p>
          </div>
          <Dugme mesto="klikeros" href="/partnerstvo" boja="crno" className="tel:w-full">
            {merim.klikerOs.dugme}
          </Dugme>
        </div>
        {podesavanja.klikerOs.length > 0 && (
          <div className="mt-11 grid grid-cols-3 gap-5 tel:grid-cols-1">
            {podesavanja.klikerOs.map((s) => (
              <PraznoMesto key={s} className="aspect-16/10 text-16">
                {s}
              </PraznoMesto>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
