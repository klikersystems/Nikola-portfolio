import { gdeSiTi } from './pocetna'

// Tekstovi za /partnerstvo. Ovde se piše „mi“, jer partnerstvo vodi cela ekipa.

export const partnerstvo = {
  naslovStrane: 'Kliker Partnerstvo',
  opisStrane: 'Ti snimaš, mi gradimo. Za stručnjake i kreatore sa 50.000+ pratilaca: strategija, KlikerOS, prodaja i marketing.',
  uvod: 'Kliker Partnerstvo',
  naslov: 'Ti snimaš, mi gradimo.',
  opis: 'Za stručnjake i kreatore sa 50.000+ pratilaca koji uče ljude konkretnoj veštini. Ti praviš sadržaj, a mi preuzimamo strategiju, KlikerOS, prodaju i marketing.',
  dugme: 'Prijavi se za partnerstvo',
  drugoDugme: 'Kako radimo',
  slika: gdeSiTi.kartice[1].slika,

  video: {
    naslov: 'Zašto publika sama ne kupuje',
    opis: 'Kratak video o tome šta stoji između tvojih pregleda i prodaje, i kako to rešavamo.',
  },

  razlika: {
    naslov: 'Zašto pregledi ne plaćaju račune',
    sada: 'Većina kreatora',
    posle: 'Kreator u partnerstvu',
    redovi: [
      ['Juri preglede i lajkove', 'Prodaje ljudima koji ga već prate'],
      ['Deli besplatne vodiče koje niko ne otvori', 'Nudi mali proizvod koji od pratioca pravi kupca'],
      ['Nepoznatom čoveku odmah nudi najskuplje', 'Vodi kupca od manje kupovine ka većoj'],
      ['Prodaje u porukama i ručno šalje podatke za uplatu', 'Kupovina, isporuka i mejlovi idu sami'],
      ['Ima proizvode koji nemaju veze jedan s drugim', 'Svaki proizvod vodi u sledeći'],
    ],
  },

  model: {
    naslov: 'Ko šta radi',
    ti: { naslov: 'Ti', stavke: ['Snimaš sadržaj', 'Deliš znanje sa nama', 'Pregledaš i odobriš'] },
    mi: {
      naslov: 'Mi',
      stavke: [
        { naslov: 'Strategija', opis: 'Šta tvoji ljudi traže, koja ponuda ide prva i koliko košta.' },
        { naslov: 'KlikerOS', opis: 'Stranice, naplata, isporuka i mejlovi, na našem sistemu.' },
        { naslov: 'Prodaja', opis: 'Put od prve kupovine do najskupljeg programa.' },
        { naslov: 'Marketing', opis: 'Lansiranje, mejlovi i merenje svakog koraka.' },
      ],
    },
  },

  faze: {
    naslov: 'Šta gradimo za 12 nedelja',
    opis: 'Šest faza koje se delom preklapaju. Kod svake piše šta radimo mi, a šta ostaje tebi.',
    ja: 'Naš deo',
    ti: 'Tvoj deo',
    imas: 'Na kraju imaš',
    stavke: [
      { naslov: 'Istraživanje', kada: 'Nedelje 1 i 2', ja: 'Čitamo komentare, poruke i pitanja tvoje publike i tražimo šta bi stvarno platili.', ti: 'Daješ nam uvid u pitanja koja dobijaš.', imas: 'Potvrđenu temu proizvoda' },
      { naslov: 'Ponuda', kada: 'Nedelje 2 i 3', ja: 'Slažemo obećanje, cenu i redosled proizvoda, od prvog do najskupljeg.', ti: 'Pregledaš i odobriš.', imas: 'Jasnu ponudu i raspored proizvoda' },
      { naslov: 'Proizvod', kada: 'Od 3. do 7. nedelje', ja: 'Izvlačimo znanje iz tebe kroz razgovor, pišemo lekcije i montiramo.', ti: 'Pričaš sa nama i snimaš lekcije.', imas: 'Gotov proizvod koji možeš da prodaješ' },
      { naslov: 'Prodajni put', kada: 'Od 5. do 9. nedelje', ja: 'Pravimo stranicu, plaćanje, mejlove i merenje.', ti: 'Pogledaš kako te stranica predstavlja.', imas: 'Put od objave do uplate koji radi bez tebe' },
      { naslov: 'Sledeća kupovina', kada: 'Od 8. do 10. nedelje', ja: 'Slažemo šta kupac dobija posle prve kupovine i ko se kvalifikuje za skuplji program.', ti: 'Kažeš koliko ljudi možeš da primiš.', imas: 'Razlog da se kupac vrati' },
      { naslov: 'Lansiranje', kada: 'Od 10. do 12. nedelje', ja: 'Pišemo plan objava i poruke za lansiranje, pa čitamo prve rezultate.', ti: 'Objavljuješ svojoj publici.', imas: 'Prve kupce i spisak šta se popravlja sledeće' },
    ],
  },

  zaKoga: {
    naslov: 'Za koga je partnerstvo',
    da: 'Javi se ako',
    ne: 'Nismo jedno za drugo ako',
    daStavke: [
      'Imaš 50.000+ pratilaca',
      'Učiš ljude konkretnoj veštini',
      'Redovno objavljuješ i ljudi ti pišu',
      'Možeš da odvojiš 2 do 3 sata nedeljno i staneš pred kameru',
    ],
    neStavke: ['Tražiš garanciju zarade', 'Nećeš da staneš pred kameru', 'Živiš od sponzora i ne želiš svoj proizvod', 'Hoćeš prihod, a da ti ne učestvuješ'],
    drugo: 'Imaš manje od 50.000 pratilaca?',
    drugoLink: { tekst: 'Kreni od besplatnog 30-dnevnog plana', href: '/newsletter' },
  },

  prijava: {
    naslov: 'Prijavi se za partnerstvo',
    opis: 'Napiši ko si i gde si sada. Ako vidimo da se uklapamo, javljamo ti se da zakažemo poziv.',
  },

  pitanja: {
    naslov: 'Pitanja pre prijave',
    stavke: [
      { pitanje: 'Šta je posle prijave?', odgovor: 'Pogledamo tvoj profil i odgovore. Ako se uklapamo, zakazujemo poziv. Ako ne, i to ti kažemo.' },
      { pitanje: 'Koliko košta?', odgovor: 'Zavisi od toga šta već imaš. O ceni i uslovima pričamo na pozivu, a dobijaš ih i pisano, pre nego što se na bilo šta obavežeš.' },
      { pitanje: 'Nemam gotov proizvod. Je li to problem?', odgovor: 'Nije. Proizvod pravimo zajedno, kad proverimo šta tvoji ljudi traže.' },
      { pitanje: 'Koliko mog vremena odlazi?', odgovor: 'Oko 2 do 3 sata nedeljno, za razgovor, odobravanje i snimanje.' },
    ],
  },
}
