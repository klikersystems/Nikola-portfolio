import { gdeSiTi } from './pocetna'

// Tekstovi za /prvi-potez, prodajnu stranu sa kasom. Ponude posle plaćanja se ovde NE pominju,
// vidi content/kupovina.ts.

export const prviPotez = {
  naslovStrane: 'Prvi potez',
  opisStrane: 'Odgovoriš na pitanja i za oko 10 minuta dobiješ PDF nacrt: šta da prodaješ, po kojoj ceni i kojim redom.',
  naslov: 'Znaš posao. Za 10 minuta saznaj šta da prodaješ.',
  opis: 'Prvi potez je AI alat koji ti postavlja pitanja o tvom znanju i publici, pa od odgovora složi PDF nacrt: koji proizvod da napraviš, koliko da košta i šta da uradiš prvo.',
  kupi: 'Hoću Prvi potez',
  slika: gdeSiTi.kartice[0].slika,

  problem: {
    naslov: 'Zašto još nemaš šta da prodaš',
    stavke: [
      { naslov: 'Imaš previše ideja', opis: 'Kurs, knjiga, časovi, grupa. Svaka zvuči dobro, pa ne kreneš ni sa jednom.' },
      { naslov: 'Ne znaš koliko da naplatiš', opis: 'Nisko ti je krivo, visoko te je strah. Cena ostane za sutra.' },
      { naslov: 'Učiš umesto da prodaješ', opis: 'Još jedan video, još jedan savet, a ponude i dalje nema.' },
    ],
  },

  nacrt: {
    naslov: 'Šta piše u PDF nacrtu',
    opis: 'Šest delova, složenih od tvojih odgovora.',
    stavke: [
      { naslov: 'Gde si sada', opis: 'Šta već imaš i koja prilika ti je najbliža.' },
      { naslov: 'Ideja za proizvod', opis: 'Šta da napraviš, u kom obliku i po čemu se razlikuje.' },
      { naslov: 'Ponuda', opis: 'Šta obećavaš, šta ulazi u cenu i koliko košta.' },
      { naslov: 'Put do prodaje', opis: 'Kako čovek od pratioca stigne do kupovine.' },
      { naslov: 'Prvi koraci', opis: 'Šta radiš prvo, šta posle toga i šta može da sačeka.' },
      { naslov: 'Šta dalje', opis: 'Kako da nacrt sprovedeš u delo.' },
    ],
  },

  kako: {
    naslov: 'Kako ide',
    stavke: [
      { naslov: 'Odgovaraš na pitanja', opis: 'Jedno po jedno, u KlikerOS portalu. Traje oko 10 minuta.' },
      { naslov: 'Proveriš odgovore', opis: 'Pre nego što se nacrt napravi, sve možeš da ispraviš.' },
      { naslov: 'Preuzmeš PDF', opis: 'Nacrt je tvoj i možeš da ga otvoriš kad god hoćeš.' },
    ],
    slika: gdeSiTi.kartice[2].slika,
  },

  garancija: {
    naslov: 'Ako ti ne legne, vraćam ti novac.',
    opis: 'Javi mi se u roku od 7 dana od kupovine. Zaradu ti ne garantujem, jer ona zavisi od toga šta sprovedeš.',
  },

  // Dok naplata nije uključena, na pravom sajtu ovo stoji umesto kase.
  uskoro: { opis: 'Prvi potez uskoro kreće. Uzmi besplatan 30-dnevni plan i javiću ti čim bude spreman.', dugme: 'Hoću besplatan plan' },

  pitanja: {
    naslov: 'Pitanja pre kupovine',
    stavke: [
      { pitanje: 'Ko piše nacrt?', odgovor: 'Piše ga AI, po mom načinu rada i samo od tvojih odgovora. Što jasnije odgovoriš, nacrt će biti bolji.' },
      { pitanje: 'Po čemu se razlikuje od besplatnog plana?', odgovor: 'Besplatan 30-dnevni plan je isti za sve. Prvi potez piše o tvom znanju, tvojoj publici i tvojoj ceni.' },
      { pitanje: 'Da li mi treba publika?', odgovor: 'Ne treba. Nacrt polazi od onoga što imaš sada, pa makar to bilo samo znanje.' },
      { pitanje: 'Kako dobijam pristup?', odgovor: 'Odmah posle uplate, na mejl ti stižu podaci za KlikerOS portal. Alat pokrećeš tamo.' },
    ],
  },
}
