import { ponude, rezultati } from './pocetna'

// Kasa i strane posle nje, redom: autopilot, osnova (samo ko odbije autopilot), prva prodaja,
// dobrodošao. Ponude posle kase se nigde javno ne pominju i Google ih ne vidi. Cene su u podesavanja.ts.

export const PUT_KUPOVINE = {
  kasa: '/prvi-potez',
  autopilot: '/autopilot',
  osnova: '/osnova',
  prvaProdaja: '/prva-prodaja',
  dobrodosao: '/dobrodosao',
} as const

/** Nazivi svega što može da bude u porudžbini, za pregled na kraju. */
export const PROIZVODI = {
  prviPotez: 'Prvi potez',
  skripte: 'Prepiši i naplati: Skripte bez Zoom poziva',
  autopilot: 'KlikerOS Autopilot',
  osnova: 'KlikerOS Osnova',
  prvaProdaja: 'Prva prodaja za 30 dana',
} as const
export type Proizvod = keyof typeof PROIZVODI

export const kasa = {
  naslov: 'Tvoja porudžbina',
  opis: 'AI alat i tvoj PDF nacrt',
  dodatak: { oznaka: 'Dodaj uz porudžbinu', opis: 'Gotove poruke za prodaju u četu. Prepišeš, prilagodiš i pošalješ, bez zakazivanja poziva.' },
  ukupno: 'Ukupno',
  jednom: 'Plaćaš jednom.',
  placanje: 'Podaci o kartici dolaze ovde kad se poveže naplata.',
  dugme: 'Plati',
  rok: 'Ova cena važi još',
  rokOpis: 'Do kraja ove cene',
  redovnaCena: 'Redovna cena',
}

const napomena = 'Naplaćuje se sa iste kartice, bez ponovnog unosa. Ako ti ne leži, vraćam ti novac u roku od 7 dana.'

export const autopilot = {
  naslovStrane: PROIZVODI.autopilot,
  uvod: 'Uplata je prošla. Pre nego što kreneš, pogledaj ovo.',
  naslov: 'Imaš plan. Kako sad da napraviš levak?',
  opis: 'KlikerOS Autopilot je gotov sistem: stranice, naplata i mejlovi su već povezani. Ti upišeš svoj tekst.',
  slika: rezultati.stavke[1].slika,
  dobijas: 'Šta dobijaš',
  stavke: [
    { naslov: 'Gotove stranice', opis: 'Za prijavu, za prodaju i za naplatu. Biraš šablon i menjaš tekst.' },
    { naslov: 'Ponuda posle ponude', opis: 'Mesto gde kupac može da doda još nešto, uz kupovinu i odmah posle nje.' },
    { naslov: 'Mejlovi koji idu sami', opis: 'Kupac dobija prave poruke i kad nisi pored telefona.' },
    { naslov: 'Pregled kupaca', opis: 'Vidiš ko je kupio, ko je stao i dokle je stigao.' },
  ],
  bonusi: {
    naslov: 'Uz to dobijaš i dva bonusa',
    stavke: [
      { naslov: 'Štek ideja za proizvode', opis: 'Kad ti zatreba sledeći proizvod, ne krećeš od praznog papira.' },
      { naslov: 'Gotovi AI promptovi za kreatore', opis: 'Za pravljenje proizvoda, ponude i prodaje. Kopiraš i popuniš.' },
    ],
    cena: 'Besplatno',
  },
  nalog: (cena: string) => `KlikerOS nalog je prvih 45 dana besplatan. Posle toga košta ${cena} mesečno.`,
  da: 'Da, dodaj u porudžbinu',
  ne: 'Ne, hvala',
  napomena,
}

export const osnova = {
  naslovStrane: PROIZVODI.osnova,
  uvod: 'U redu. Možda ti za početak treba manje.',
  naslov: 'Uzmi samo osnovu.',
  opis: 'KlikerOS Osnova je startni paket šablona. Dovoljno da postaviš prvu ponudu i kreneš.',
  slika: rezultati.stavke[2].slika,
  dobijas: 'Šta dobijaš',
  stavke: [
    { naslov: 'Startni šabloni', opis: 'Stranice za najčešći način prodaje, spremne da upišeš svoj tekst.' },
    { naslov: 'Osnove prodajnog puta', opis: 'Šta ide prvo, šta posle i zašto.' },
  ],
  bez: 'Štek ideja i gotovi AI promptovi idu samo uz Autopilot.',
  da: 'Da, dodaj u porudžbinu',
  ne: 'Ne, hvala',
  napomena,
}

export const prvaProdaja = {
  naslovStrane: PROIZVODI.prvaProdaja,
  uvod: 'Još jedna stvar, ako ne želiš sam.',
  naslov: 'Prva prodaja za 30 dana, uz mene.',
  opis: 'Kratak sprint u kom te vodim kroz prvo lansiranje, od nacrta do objavljene ponude.',
  slika: ponude.slika,
  dobijas: 'Kako te vodim',
  stavke: [
    { naslov: 'Znaš šta je sledeće', opis: 'Lansiranje je podeljeno na korake, pa radiš jednu po jednu stvar.' },
    { naslov: 'Imaš koga da pitaš', opis: 'Kad zapneš, dobiješ odgovor umesto da staneš.' },
    { naslov: 'Ponuda izlazi pred ljude', opis: 'Cilj sprinta je da je objaviš i pokažeš pravim kupcima, a ne da je doteruješ.' },
  ],
  bez: 'Trideset dana je koliko sprint traje. Prodaju ti ne garantujem, jer zavisi od tvoje ponude, publike i rada.',
  da: 'Da, dodaj u porudžbinu',
  ne: 'Ne, hvala. Vodi me do alata',
  napomena,
}

export const dobrodosao = {
  naslovStrane: 'Dobrodošao',
  naslov: 'Dobrodošao. Sve je spremno.',
  opis: 'Pristupni podaci su ti stigli na mejl. Uđi u portal i pokreni Prvi potez.',
  uzeo: 'Tvoja porudžbina',
  bezSpiska: 'Spisak svega što si kupio je u mejlu.',
  dugme: 'Otvori KlikerOS portal',
  uskoro: 'Link ka portalu dolazi ovde.',
  spam: 'Ako mejl ne vidiš, pogledaj i u neželjenoj pošti ili mi piši na',
}
