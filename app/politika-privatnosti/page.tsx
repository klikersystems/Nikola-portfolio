import type { Metadata } from 'next'
import { Zaglavlje } from '@/components/zaglavlje'
import { futer, opste } from '@/content/pocetna'

export const metadata: Metadata = { title: `${futer.politika} | ${opste.ime}`, description: 'Koje podatke uzimam, zašto i kako da ih obrišeš.' }

// Pre prodaje treninga dopuniti spisak servisa onim koji obrađuje plaćanje. Tekst čeka pregled pravnika.
export default function PolitikaPrivatnosti() {
  return (
    <div className="min-h-dvh bg-bela leading-[1.6] text-siva-1a">
      <Zaglavlje nazad="Nazad na početnu" />
      <main className="dokument mx-auto max-w-190 px-6 pt-22 pb-27.5">
          <h1 className="text-[clamp(42px,6vw,76px)] leading-[1.02] tracking-[-.03em]">{futer.politika}</h1>
          <p className="mt-5.5 mb-11! text-siva-55">Poslednja izmena: 28. decembar 2026.</p>
          <p className="text-21 leading-normal">Ukratko: uzimam samo ono što mi treba da ti odgovorim, da ti šaljem pismo koje si tražio i da vidim kako sajt radi. Tvoje podatke ne prodajem. U svakom trenutku možeš da tražiš da ih obrišem.</p>

          <h2>Ko čuva tvoje podatke</h2>
          <p>Sajt nikolamirkovic.com vodi Nikola Mirković preko firme Kliker Systems LLC, 30 N Gould St Ste N, Sheridan, WY 82801, SAD. Za sve u vezi sa podacima piši na <a href="mailto:office@kliker.systems">office@kliker.systems</a>.</p>

          <h2>Koje podatke uzimam</h2>
          <ul>
          <li><strong className="font-bold">Kad se prijaviš na pismo:</strong> mejl adresu.</li>
          <li><strong className="font-bold">Kad se prijaviš za saradnju:</strong> ime, mejl, telefon ako ga ostaviš, link ka tvom profilu i ono što napišeš o svom poslu.</li>
          <li><strong className="font-bold">Kad kupiš trening:</strong> podatke o porudžbini. Broj kartice obrađuje servis za plaćanje, ja ga ne vidim.</li>
          <li><strong className="font-bold">Kad otvoriš sajt:</strong> IP adresu, približnu lokaciju, vrstu uređaja i pregledača i strane koje si gledao.</li>
          </ul>
          <p>Ne tražim osetljive podatke, na primer o zdravlju ili veri. Molim te da ih ne šalješ ni u prijavi.</p>

          <h2>Zašto ih koristim</h2>
          <ul>
          <li>Da ti pošaljem pismo, ako si dao pristanak.</li>
          <li>Da pregledam prijavu, odgovorim ti i ispunim dogovor.</li>
          <li>Da isporučim kupljeni trening i rešim povraćaj novca.</li>
          <li>Da sajt radi, da bude bezbedan i da vidim šta ljudima koristi. To je moj legitimni interes.</li>
          <li>Da ispunim zakonske obaveze, na primer za račune.</li>
          <li>Da ti prikažem ili izmerim reklame, samo ako to prihvatiš.</li>
          </ul>

          <h2>Ko još može da ih obradi</h2>
          <p>Koristim servise bez kojih sajt i mejlovi ne rade. Oni podatke obrađuju za mene, a ne za svoje reklame:</p>
          <ul>
          <li>Vercel i AWS, za rad sajta i čuvanje podataka</li>
          <li>Resend, za slanje mejlova</li>
          <li>Google Analytics, za statistiku poseta</li>
          </ul>

          <h2>Kolačići</h2>
          <p>Neophodni kolačići služe da sajt radi i da zapamti tvoja podešavanja. Kolačiće za statistiku i reklame uključujem tek kad ih prihvatiš, a pristanak možeš da povučeš u svakom trenutku.</p>

          <h2>Prenos van tvoje zemlje</h2>
          <p>Serveri su u Sjedinjenim Američkim Državama. Kad podaci odlaze tamo, oslanjam se na standardne ugovorne klauzule. Kopiju možeš da tražiš mejlom.</p>

          <h2>Koliko dugo ih čuvam</h2>
          <p>Najduže godinu dana, a onda ih brišem ili uklanjam sve po čemu možeš da budeš prepoznat. Mejl za pismo čuvam dok se ne odjaviš. Račune čuvam onoliko koliko zakon traži.</p>

          <h2>Koja prava imaš</h2>
          <ul>
          <li>Da vidiš koje podatke imam i dobiješ kopiju</li>
          <li>Da ih ispravim ili obrišem</li>
          <li>Da ograničiš obradu ili joj se usprotiviš</li>
          <li>Da ih preneseš kod nekog drugog</li>
          <li>Da povučeš pristanak. Za pismo je dovoljan link za odjavu na dnu svakog mejla.</li>
          </ul>
          <p>Pošalji zahtev na <a href="mailto:office@kliker.systems">office@kliker.systems</a>. Ako misliš da nešto nije u redu, u Srbiji možeš da se obratiš Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti, a u drugim zemljama svom nadležnom organu.</p>

          <h2>Bezbednost</h2>
          <p>Koristim tehničke i organizacione mere zaštite. Nijedan prenos preko interneta ipak nije potpuno siguran, pa ti to ne mogu ni obećati.</p>

          <h2>Maloletnici</h2>
          <p>Sajt nije namenjen mlađima od 18 godina i njihove podatke ne prikupljam svesno. Ako primetiš da se to desilo, javi mi da ih obrišem.</p>

          <h2>Izmene</h2>
          <p>Ako nešto promenim, ovde ću objaviti novu verziju sa novim datumom na vrhu.</p>
      </main>
    </div>
  )
}
