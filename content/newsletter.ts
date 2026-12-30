import { futer } from './pocetna'

// Tekstovi za /newsletter i /newsletter-hvala.

export const newsletter = {
  naslovStrane: 'Od znanja do prve naplate',
  opisStrane: 'Besplatan 30-dnevni plan: šta da radiš svakog dana, od znanja koje imaš do prve naplate.',
  gore: { tekst: 'Imaš 50.000+ pratilaca?', href: '/partnerstvo' },
  oznaka: 'Besplatan 30-dnevni plan',
  naslov: 'Od znanja do prve naplate.',
  opis: 'Plan po danima za kreatore, trenere i stručnjake koji imaju šta da nauče druge, a nemaju šta da prodaju.',
  slika: futer.slika,
  dobijas: {
    naslov: 'Šta je u planu',
    stavke: [
      { naslov: 'Izbor teme', opis: 'Kako da od svega što znaš izabereš ono što ljudi traže.' },
      { naslov: 'Prva ponuda', opis: 'Kako da je složiš, odrediš cenu i napišeš običnim rečima.' },
      { naslov: 'Prva naplata', opis: 'Kako da ponudu pokažeš ljudima i pitaš ih za kupovinu.' },
    ],
  },
  dokaz: 'Radio sam sa njima',
  forma: {
    korak: (n: number) => `Korak ${n} od 2`,
    mejl: 'Tvoj mejl',
    primer: 'ime@mejl.com',
    dalje: 'Pošalji mi plan',
    ime: 'Kako se zoveš',
    faza: 'Gde si trenutno?',
    kraj: 'Završi',
    saljem: 'Šaljem...',
    nazad: 'Promeni mejl',
    greskaIme: 'Upiši ime.',
    greskaFaza: 'Izaberi gde si trenutno.',
    napomena: 'Uz plan ti stiže i jedno pismo utorkom. Odjaviš se jednim klikom.',
  },
}

export const newsletterHvala = {
  naslovStrane: 'Plan je poslat',
  naslov: 'Plan je u tvom inboxu.',
  opis: 'Otvori mejl i potvrdi adresu da bi ga preuzeo. Ako ga ne vidiš, pogledaj i u neželjenoj pošti.',
  most: {
    uvod: 'Ne želiš da nagađaš sam?',
    naslov: 'Uzmi Prvi potez.',
    opis: (cena: string) =>
      `Besplatan plan je isti za sve. Prvi potez je AI alat koji za oko 10 minuta napravi nacrt baš za tebe: šta da prodaješ, po kojoj ceni i kojim redom. Košta ${cena}.`,
    dugme: 'Pogledaj Prvi potez',
  },
}
