type Props = { naslov: string; stavke: { pitanje: string; odgovor: string }[] }

export function PitanjaSpisak({ naslov, stavke }: Props) {
  return (
    <section className="sadrzaj pb-25 tel:pb-10">
      <div className="mx-auto max-w-225">
        <h2 className="text-center">{naslov}</h2>
        <div className="mt-12 border-b border-siva-33">
          {stavke.map((s, i) => (
            <details key={s.pitanje} open={i === 0} className="pitanje border-t border-siva-33">
              <summary className="py-4 font-serif text-25 leading-[1.35]">{s.pitanje}</summary>
              <p className="pb-5 text-siva-c4">{s.odgovor}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
