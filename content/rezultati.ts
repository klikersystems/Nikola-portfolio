import { rezultati } from './pocetna'

// Tekstovi za /rezultati. Samo ono što je već potvrđeno, bez novih brojki.

const [jelena, ivana, danica] = rezultati.stavke
export const studije = {
  naslovStrane: 'Rezultati',
  opisStrane: 'Šta je kod Jelene, Ivane i Danice stajalo, šta je promenjeno i kako se završilo.',
  naslov: 'Šta se desi kad znanje dobije put do kupca.',
  opis: 'Tri kreatora, tri različita početka. Kod svakog piše šta je stajalo, šta je promenjeno i kako se završilo.',
  redovi: { pre: 'Pre', promena: 'Šta se promenilo', posle: 'Posle' },
  stavke: [
    { ...jelena, ime: 'Jelena Krstić', posao: 'Vokalni trener', pre: 'Oko 1.000 pratilaca i gotov kurs koji niko nije kupovao.', promena: 'Isto znanje je dobilo više oblika: kurs, časove, mini kurseve i radionice.', posle: 'Više od 200.000 pratilaca, više od 250 prodatih kurseva i tri rasprodate radionice.' },
    { ...ivana, ime: 'Ivana Živojinović', posao: 'Travel Akademija', pre: 'Osam godina iskustva, oko 20.000 pratilaca i samo ideja.', promena: 'Od ideje je nastao proizvod, a prodaja je išla preko prijava, bez ijedne reklame.', posle: 'Oko 10.000 € za manje od mesec dana.' },
    { ...danica, ime: 'Danica Gomilanović', posao: 'Health coach', pre: 'Prodavala je kroz poruke, za 2.000 do 3.000 € mesečno.', promena: 'Dobila je stranicu i upitnik koji propušta prave ljude.', posle: 'Više od 10.000 € mesečno.' },
  ],
  kraj: 'Koji je tvoj sledeći korak?',
}
