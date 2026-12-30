import type { Metadata } from 'next'
import { Dokument } from '@/components/strane/dokument'
import { MEJL, opste } from '@/content/pocetna'
import { firma } from '@/content/pravno'

export const metadata: Metadata = { title: `Uslovi korišćenja | ${opste.ime}`, description: 'Pravila kupovine i povraćaj novca.' }

const Mejl = () => <a href={`mailto:${MEJL}`}>{MEJL}</a>

// Tekst čeka pregled pravnika.
export default function Uslovi() {
  return (
    <Dokument naslov="Uslovi korišćenja" izmena="30. decembar 2026.">
      <p className="text-21 leading-normal">
        Ukratko: kupuješ digitalne proizvode za svoju upotrebu, novac možeš da tražiš nazad u roku od 7 dana, a zaradu ti niko ne garantuje.
      </p>

      <h2>Ko prodaje</h2>
      <p>
        Sajt nikolamirkovic.com vodi Nikola Mirković preko firme {firma.ime}, {firma.adresa}. Piši na <Mejl />.
      </p>

      <h2>Šta kupuješ</h2>
      <p>Digitalne proizvode i pristup alatima u KlikerOS portalu. Ništa ne stiže poštom. Podaci za pristup ti stižu na mejl posle uplate.</p>

      <h2>Cena i plaćanje</h2>
      <p>Cena je prikazana pre plaćanja. Dodatke i ponude posle kase kupuješ samo ako ih sam prihvatiš. Ako neki proizvod ima mesečnu naplatu, to piše pre nego što ga dodaš.</p>

      <h2 id="povracaj">Povraćaj novca</h2>
      <p>
        Ako ti proizvod ne leži, piši na <Mejl /> u roku od 7 dana od kupovine, sa mejla kojim si kupio. Vraćam ti ceo iznos na karticu kojom si platio. Posle povraćaja prestaje i pristup tom proizvodu.
      </p>
      <p>Ovo važi za proizvode sa sajta. Za Kliker Partnerstvo važe uslovi iz posebnog ugovora. Prava koja imaš po zakonu svoje zemlje ostaju ista.</p>

      <h2>Rezultati nisu garancija</h2>
      <p>Rezultati na sajtu pripadaju pojedinačnim klijentima. Tvoj zavisi od tvog znanja, publike, ponude i rada. Ništa na sajtu nije obećanje zarade, ni pravni ili finansijski savet.</p>

      <h2>Sadržaj koji pravi AI</h2>
      <p>Neki alati prave tekst pomoću AI, od tvojih odgovora. Takav tekst može da sadrži greške, pa ga pročitaj pre nego što ga upotrebiš.</p>

      <h2>Šta smeš, a šta ne</h2>
      <ul>
        <li>Nacrt koji dobiješ, šablone i tekstove koristiš u svom poslu.</li>
        <li>Ne smeš da preprodaješ ili deliš moje materijale, ni da daješ svoj pristup drugima.</li>
      </ul>

      <h2>Izmene</h2>
      <p>Ako nešto promenim, ovde ću objaviti novu verziju sa novim datumom na vrhu. Za kupovinu važe uslovi od dana kad si kupio.</p>
    </Dokument>
  )
}
