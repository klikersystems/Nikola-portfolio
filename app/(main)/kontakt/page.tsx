import type { Metadata } from 'next'
import { Dokument } from '@/components/strane/dokument'
import { MEJL, mreze, opste } from '@/content/pocetna'
import { firma, kontakt as t } from '@/content/pravno'

export const metadata: Metadata = { title: `${t.naslov} | ${opste.ime}`, description: t.opisStrane }

export default function Kontakt() {
  return (
    <Dokument naslov={t.naslov}>
      <h2>{t.podrska}</h2>
      <p>{t.podrskaOpis}</p>
      <p className="font-serif text-28">
        <a href={`mailto:${MEJL}`}>{MEJL}</a>
      </p>
      <h2>{t.firma}</h2>
      <p>
        {firma.ime}
        <br />
        {firma.adresa}
        <br />
        {t.zastupa}
      </p>
      <h2>{t.mreze}</h2>
      <ul>
        {mreze.slice(0, 4).map((m) => (
          <li key={m.naziv}>
            <a href={m.href}>{m.naziv}</a>
          </li>
        ))}
      </ul>
    </Dokument>
  )
}
