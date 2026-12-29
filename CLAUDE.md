# nikolamirkovic.com

Sajt ličnog brenda na srpskom. Cilj: prijave za saradnju i mejl adrese. Sa Nikolom razgovaraj na srpskom, kratko i bez tehničkog žargona.

## Pre rada pročitaj

1. `SPECIFIKACIJA.md`: šta se pravi i kako se ponaša
2. `referenca/index.html`: radni uzor, izgled i motor klikera se prenose odavde
3. `referenca/snimci/`: kako izgleda svaka sekcija i svako stanje

## Pravila

- Pravi se **isti sajt**, ne „inspirisan“ njime. Ne menjaj raspored, tekst, slike ni redosled bez Nikolinog pristanka. Ako misliš da nešto treba drugačije, predloži i sačekaj.
- Referencu prenesi u čiste komponente. Ne ubacuj `index.html` u sajt, ne koristi njegov mali pogon za šablone i ne prevodi stilove slepo u duge nizove klasa. Boje, pisma i razmaci idu u Tailwind temu.
- Motor klikera prenesi sa istim brojevima (specifikacija 5.2). Putanja se nikad ne crta.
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
