import { KrugZaSkok } from '../osnovno'

type Props = { grupa: string; stavke: { naslov: string; opis: string }[]; className?: string }

/** Spisak po kom kliker skače: krug, naslov i jedna rečenica. */
export function Spisak({ grupa, stavke, className = '' }: Props) {
  return (
    <ul className={`flex flex-col gap-8.5 ${className}`}>
      {stavke.map((s) => (
        <li key={s.naslov} data-row="d" className="red-tamni flex gap-6.5">
          <KrugZaSkok grupa={grupa} className="mt-1" />
          <div>
            <h3 className="text-28 leading-[1.2]">{s.naslov}</h3>
            <p className="mt-2 max-w-[32em] text-siva-b4">{s.opis}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
