import { MEJL, pitanja } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'

export function Pitanja() {
  const stavke = podesavanja.povracajNovca ? [...pitanja.stavke, pitanja.povracaj] : pitanja.stavke
  return (
    <section id="pitanja" className="sadrzaj pt-17.5 pb-30 tel:py-15">
      <div className="mx-auto max-w-225">
        <h2 className="text-center">{pitanja.naslov}</h2>
        <div className="mt-12 border-b border-siva-33">
          {stavke.map((s, i) => (
            <details key={s.pitanje} open={i === 0} className="pitanje border-t border-siva-33">
              <summary className="py-4 font-serif text-25 leading-[1.35]">{s.pitanje}</summary>
              <p className="pb-5 text-siva-c4">{s.odgovor}</p>
            </details>
          ))}
        </div>
        <p className="mt-7 text-center text-siva-c4">
          {pitanja.drugo}
          <a href={`mailto:${MEJL}`} className="border-b border-siva-8a">
            {MEJL}
          </a>
        </p>
      </div>
    </section>
  )
}
