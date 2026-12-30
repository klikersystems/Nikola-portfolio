# nikolamirkovic.com

Sajt ličnog brenda na srpskom. Cilj: prijave za saradnju i mejl adrese. Sa Nikolom razgovaraj na srpskom, kratko i bez tehničkog žargona.

## Pre rada pročitaj

1. `SPECIFIKACIJA.md`: šta se pravi i kako se ponaša
2. `referenca/index.html`: radni uzor, izgled i motor klikera se prenose odavde
3. `referenca/snimci/`: kako izgleda svaka sekcija i svako stanje

## Pravila

- Pravi se **isti sajt**, ne „inspirisan“ njime. Ne menjaj raspored, tekst, slike ni redosled bez Nikolinog pristanka. Ako misliš da nešto treba drugačije, predloži i sačekaj.
- Referencu prenesi u čiste komponente. Ne ubacuj `index.html` u sajt, ne koristi njegov mali pogon za šablone i ne prevodi stilove slepo u duge nizove klasa. Boje, pisma i razmaci idu u Tailwind temu.
- Kliker ne putuje niz stranu (Nikolina odluka, 29. 12. 2026). Pojavljuje se samo na krugovima u spiskovima i skače sa jednog na drugi: `components/kliker/motor.ts`.
- Gravure se pokreću kodom: `components/gravura/recepti.ts`. AI video (Higgsfield) samo gde Nikola odobri, za sada bunar: `components/gravura/snimak.tsx`, fajlovi u `public/snimci/`. Krediti se ne troše bez njegovog „da“. Nikolin portret miruje.
- Strane glavnog sajta, `app/(main)`, sa malim menijem: `/`, `/rezultati`, `/partnerstvo` (forma je na strani), `/privatnost`, `/uslovi`, `/kontakt`.
- Strane levka, `app/(funnel)`, bez menija: `/newsletter` → `/newsletter-hvala` → `/prvi-potez` (17 €, jedan dodatak od 17 €, kasa na strani) → `/autopilot` (197 €) → `/osnova` (97 €, samo posle „ne“) → `/prva-prodaja` (97 €) → `/dobrodosao`. Mali link ka partnerstvu ima samo `/newsletter`.
- Dva puta sa početne: do 50.000 pratilaca na `/newsletter`, preko 50.000 na `/partnerstvo`.
- Ponude posle kase se nigde javno ne pominju, nemaju linkove i Google ih ne indeksira.
- Na `/partnerstvo` se piše „mi“, svuda drugde „ja“.
- Svi proizvodi su na srpskom i rade na KlikerOS-u. GoHighLevel se ne pominje.
- Nikola ubacuje sirov materijal (izjave, poruke, logotipe, snimke ekrana) u `materijal/`. Taj folder ne ide ni u git ni na sajt.
- Svi tekstovi i brojke su u `content/`, prekidači u `content/podesavanja.ts`.
- Nepotvrđen podatak se ne prikazuje. Ništa u uglastim zagradama ne sme da stigne do posetioca. Ne izmišljaj brojke, izjave, ocene ni broj posetilaca.
- Sadržaj postoji u HTML-u sa servera i kad je strana „zaključana“ kod kartica.
- Klijentski kod samo gde mora. Poštuj `prefers-reduced-motion`.
- Merenje isključivo preko `lib/merenje.ts`, i tek posle pristanka. Bez ličnih podataka.
- Tajne su samo u `.env.local` i na Vercelu. Nikad u kodu, u gitu ni u izveštaju.
- Tekst na srpskom: „ja“ i „ti“, kratko, bez dugih crta, bez engleskih izraza kad postoji srpska reč.
- Za Next.js, Tailwind, GSAP i Resend proveri aktuelnu dokumentaciju pre pisanja.
- Ne objavljuj na pravi domen i ne menjaj DNS bez Nikolinog izričitog „da“.

## Posle svake faze

1. Pokreni proveru tipova, lint i build.
2. Uporedi snimke na 390, 820 i 1440px sa referencom i popravi razlike.
3. Napiši izveštaj po obrascu iz `POCNI-OVDE.md`.
