import type { StaticImageData } from 'next/image'
import covekTelefon from '@/slike/covek-telefon.webp'
import bunarKlikeri from '@/slike/bunar-klikeri.webp'
import dvojaVrata from '@/slike/dvoja-vrata-kraj.webp'
import kartica1 from '@/slike/kartica-1-fioka.webp'
import kartica2 from '@/slike/kartica-2-postolje.webp'
import kartica3 from '@/slike/kartica-3-izlog.webp'
import kartica4 from '@/slike/kartica-4-ruka.webp'
import kofer from '@/slike/kofer.webp'
import koverta from '@/slike/koverta-sveca.webp'
import masina from '@/slike/masina-merenje.webp'
import mikrofon from '@/slike/mikrofon.webp'
import okvirVideo from '@/slike/okvir-video.webp'
import portret from '@/slike/nikola-portret.webp'
import prviEkranSlika from '@/slike/prvi-ekran-kugla-planina.webp'
import raskrsnica from '@/slike/raskrsnica-suma.webp'
import sakeBiljka from '@/slike/sake-biljka.webp'
import vrataLanci from '@/slike/vrata-lanci.webp'

// Svi tekstovi početne strane, redom kojim stoje.

/** Slika i šta se na njoj pomera, vidi components/gravura/recepti.ts. */
export type Slika = { src: StaticImageData; alt: string }

export const MEJL = 'office@kliker.systems'

export const opste = {
  ime: 'Nikola Mirković',
  naslovStrane: 'Nikola Mirković | Pravim put od pratioca do kupca',
  opisStrane:
    'Trenerima, koučevima i edukatorima pravim put od objave do kupovine. Vidi gde ti prodaja curi i izaberi svoj put.',
  /** Prvi put: kreatori koji tek grade ponudu. */
  putPlan: { tekst: 'Hoću 30-dnevni plan', href: '/newsletter' },
  /** Drugi put: 50.000+ pratilaca. */
  putPartnerstvo: { tekst: 'Imam 50.000+ pratilaca', href: '/partnerstvo' },
}

export const meni = [
  { naziv: 'Kako radim', href: '/#kako' },
  { naziv: 'Rezultati', href: '/rezultati' },
  { naziv: 'Partnerstvo', href: '/partnerstvo' },
]

export const prviEkran = {
  naslov: ['Pretvori ono što znaš', 'u predvidiv prihod.'],
  opis: 'Trenerima, koučevima, edukatorima i stručnjacima pravim put od objave do kupovine. Novi pratioci ti ne trebaju. Treba ti nešto što ovi mogu da kupe.',
  slika: {
    src: prviEkranSlika,
    alt: 'Gravura: čovek na steni gleda u ogroman stakleni kliker koji lebdi iznad planina',
  } satisfies Slika,
}

export const video = {
  naslov: 'Kako pratilac postane kupac',
  opis: 'Ceo mehanizam u jednom videu, od objave do uplate. Pogledaj ga pre nego što izabereš svoj put.',
  uskoro: 'Video stiže uskoro',
  pusti: 'Pusti video',
  dugme: 'Pronađi svoj put',
  okvir: okvirVideo,
}

export const brojke = {
  stavke: [
    { broj: '10.000+ €', opis: 'mesečno, Danica, health coach. Pre toga 2.000 do 3.000 €' },
    { broj: 'oko 10.000 €', opis: 'za manje od mesec dana, Ivana, putovanja' },
    { broj: '250+ kurseva', opis: 'prodala Jelena, vokalni trener, uz rast sa 1.000 na 200.000+ pratilaca' },
  ],
  napomena: 'Rezultati pojedinačnih klijenata, nisu garancija.',
  logotipi: 'Firme sa kojima sam radio',
}

export const prepoznavanje = {
  naslov: 'Možda ti je ovo poznato',
  recenice: [
    'Snimaš, montiraš, objavljuješ. I tako svaki dan.',
    'Ljudi ti pišu: „Svaka čast, baš mi je ovo trebalo.“',
    'Telefon ne prestaje da zvoni, a račun stoji.',
    'Onda neko sa pet puta manje pratilaca objavi da je rasprodao program.',
    'Ne zna više od tebe. Samo je svojim ljudima dao nešto da kupe.',
  ],
  slika: {
    src: covekTelefon,
    alt: 'Gravura: čovek u mračnoj sobi drži telefon iz kog klikeri odlaze u tamu',
  } satisfies Slika,
}

export const gdeCuri = {
  naslov: 'Pažnju već imaš. Evo gde ti curi.',
  stavke: [
    { naslov: 'Prodaješ samo u porukama', opis: 'Svaki kupac traži tvoje vreme, a dan ima 24 sata.' },
    { naslov: 'Imaš kurs koji niko ne kupuje', opis: 'Napravio si ga pre nego što si proverio da li ga neko traži.' },
    { naslov: 'Posle prve kupovine nema ničega', opis: 'Čovek ti veruje, platio je i hteo bi još, a ti nemaš šta da mu ponudiš.' },
    { naslov: 'Kad ti staneš, staje i prodaja', opis: 'Nedelju dana bez objave znači nedelju dana bez para.' },
  ],
  slika: {
    src: bunarKlikeri,
    alt: 'Gravura: klikeri propadaju kroz rupe u daskama u bunar bez dna',
  } satisfies Slika,
}

export const rezultati = {
  naslov: 'Nisu počeli od miliona',
  stavke: [
    {
      ko: 'Jelena Krstić, vokalni trener. Imala je proizvod, nije imala prodaju.',
      rezultat: 'Od oko 1.000 do preko 200.000 pratilaca',
      opis: 'Kurs je bio gotov, ali ga niko nije kupovao. Posle toga je prodala više od 250 kurseva i rasprodala tri radionice.',
      slika: { src: mikrofon, alt: 'Gravura: mikrofon iz kog se šire krugovi zvuka' } satisfies Slika,
      recept: 'mikrofon' as const,
      kadar: 0.5,
    },
    {
      ko: 'Ivana Živojinović, Travel Akademija. Imala je publiku, nije imala proizvod.',
      rezultat: 'Oko 10.000 € za manje od mesec dana',
      opis: 'Osam godina iskustva, oko 20.000 pratilaca i samo ideja. Prodaja je išla preko prijava, bez ijedne reklame.',
      slika: { src: kofer, alt: 'Gravura: stari kofer na planinskom putu iz kog izlazi zvezdano nebo' } satisfies Slika,
      recept: 'kofer' as const,
      kadar: 0.7,
    },
    {
      ko: 'Danica Gomilanović, health coach. Prodavala je, ali je sve išlo preko nje.',
      rezultat: 'Sa 2.000 do 3.000 € na više od 10.000 € mesečno',
      opis: 'Ranije je sve prodavala kroz poruke. Dodao sam stranicu i upitnik koji propušta prave ljude.',
      slika: { src: sakeBiljka, alt: 'Gravura: dve šake drže mladu biljku koja svetli' } satisfies Slika,
      recept: 'biljka' as const,
      kadar: 0.5,
    },
  ],
  napomena: 'Ovo su rezultati pojedinačnih klijenata i nisu garancija da će tvoj biti isti.',
}

export const izjave = {
  naslov: 'Neka ti oni kažu',
  ocena: (prosek: string, broj: string) => `${prosek} od 5, na osnovu ${broj} ocena`,
  poruke: 'Poruke koje dobijam posle',
}

export const gdeSiTi = {
  naslov: 'Gde si ti sada?',
  opis: 'Skoro svako ko mi se javi stoji na jednom od ova četiri mesta. Izaberi karticu koja zvuči kao ti i tvoj put se otvara ispod.',
  kartice: [
    {
      naslov: 'Imaš znanje, a nemaš publiku',
      opis: 'Radiš uživo ili jedan na jedan. Znaš posao, ali te na mrežama još niko ne traži.',
      primer: 'Tek krećeš',
      slika: { src: kartica1, alt: 'Gravura: zatvorena fioka u kojoj svetli kliker' } satisfies Slika,
      recept: 'fioka' as const,
    },
    {
      naslov: 'Imaš publiku, a nemaš proizvod',
      opis: 'Ljudi ti pišu i traže savet. Kad pitaju šta mogu da kupe, nemaš odgovor.',
      primer: 'Ovako je počela Ivana',
      slika: { src: kartica2, alt: 'Gravura: gomila ljudi stoji oko praznog postolja' } satisfies Slika,
      recept: 'postolje' as const,
    },
    {
      naslov: 'Imaš proizvod, a nemaš prodaju',
      opis: 'Kurs ili program stoji gotov. Objaviš ga, kupi ga par ljudi i onda tišina.',
      primer: 'Ovako je počela Jelena',
      slika: { src: kartica3, alt: 'Gravura: osvetljen izlog sa klikerom u praznoj ulici' } satisfies Slika,
      recept: 'izlog' as const,
    },
    {
      naslov: 'Prodaješ, ali sve ide preko tebe',
      opis: 'Poruke, pozivi, časovi. Kalendar je pun i više od toga ne možeš sam.',
      primer: 'Ovako je počela Danica',
      slika: { src: kartica4, alt: 'Gravura: ruka drži klikere na koncima' } satisfies Slika,
      recept: 'ruka' as const,
    },
  ],
  izaberi: 'Ovo sam ja',
  izabrano: 'Izabrano',
  pitanje: 'Koliko te ljudi prati?',
  do50: 'do 50.000',
  preko50: 'više od 50.000',
  nisamSiguran: 'Nisam siguran, pokaži mi oba puta',
  mojPut: 'Pokaži mi moj put',
  preporuka: {
    zakljucano: 'Izaberi jednu karticu da nastaviš.',
    otkljucano: 'Kad izabereš, reći ću ti kojim putem da kreneš.',
    josPitanje: 'Još samo ovo, pa ti kažem kojim putem.',
    // Kad su ponude jedna pored druge / jedna ispod druge.
    smer: {
      a: { pored: 'Skreni levo.', ispod: 'Kreni sam.' },
      b: { pored: 'Skreni desno.', ispod: 'Idemo u partnerstvo.' },
    },
    // Po kartici, za put „a“ (do 50.000 pratilaca) i put „b“ (više od 50.000).
    kartica1: { a: 'Publika dolazi brže kad se zna šta nudiš, zato prvo složi jednu ponudu.', b: '' },
    kartica2: {
      a: 'Pitaj svoje ljude šta ih muči i napravi im prvu malu ponudu.',
      b: 'Dovoljno ljudi već čeka da im nešto ponudiš, pa ti gradimo ceo put odjednom.',
    },
    kartica3: {
      a: 'Vrati se na ponudu i proveri da li je to ono što tvoji ljudi traže.',
      b: 'Prvo ćemo naći zašto proizvod stoji, pa tek onda praviti stranicu i mejlove.',
    },
    kartica4: {
      a: 'Složi ponudu koju čovek može da kupi i bez razgovora sa tobom.',
      b: 'Treba ti put kojim ljudi kupuju i kad nisi pored telefona.',
    },
  },
}

export const ponude = {
  preporuka: 'Tvoj put',
  slika: {
    src: raskrsnica,
    alt: 'Gravura: šumska staza se račva, levo uska staza, desno kameni most, a na račvanju svetli kliker',
  } satisfies Slika,
  sam: {
    naslov: 'Krećeš sam',
    opis: 'Uzmeš plan „Od znanja do prve naplate“ i radiš po danima, svojim tempom.',
    cena: 'Besplatno',
    ispodCene: 'Za kreatore do 50.000 pratilaca',
    dobijas: 'U planu dobijaš',
    stavke: [
      'Kako da izabereš šta od svog znanja prodaješ',
      'Kako da složiš prvu ponudu i odrediš cenu',
      'Kako da je pokažeš ljudima i naplatiš',
      'Korake za 30 dana, redom',
      'Jedno pismo utorkom, uz plan',
    ],
  },
  zajedno: {
    naslov: 'Kliker Partnerstvo',
    opis: 'Ti snimaš, mi gradimo. Za stručnjake i kreatore sa 50.000+ pratilaca.',
    cena: 'Uslovi na pozivu',
    dobijas: 'U partnerstvu preuzimamo',
    stavke: [
      'Strategiju: ponudu, proizvod i cenu',
      'KlikerOS: stranice, naplatu i mejlove',
      'Prodaju, od prve kupovine do najskupljeg programa',
      'Marketing i lansiranje',
      'Merenje svakog koraka',
    ],
    mesta: (n: number) => `Slobodno ${n} od 4 mesta`,
    mestaBezBroja: 'Najviše četiri kreatora u isto vreme',
    napomena: 'Prijaviš se, pogledamo tvoj profil i, ako se uklapamo, zakazujemo poziv.',
  },
}

export const stepenici = {
  naslov: 'Creator Revenue Ladder',
  opis: 'Jedan kupac, pet stepenika. Prvi proizvod nije kraj, nego početak. Svaki sledeći stepenik čeka onoga ko je prethodni već prošao.',
  stavke: [
    { naslov: 'Besplatno', opis: 'Objave i nedeljno pismo. Ljudi vide da znaš o čemu pričaš.' },
    { naslov: 'Prvi proizvod', opis: 'Mali i jasan. Rešava jedan problem i od pratioca pravi kupca.' },
    { naslov: 'Dodatak', opis: 'Ono što kupcu treba odmah posle: šabloni, primeri, alat.' },
    { naslov: 'Program', opis: 'Grupa ili kurs, za one koji hoće ceo put uz tebe.' },
    { naslov: 'Rad sa tobom', opis: 'Najskuplje i samo za malo njih, jer je tvoje vreme ograničeno.' },
  ],
}

export const nedelje = {
  naslov: 'Dvanaest nedelja, šest faza',
  opis: 'Faze se preklapaju. Dok ti snimaš lekcije, ja već gradim stranice.',
  faze: [
    { naslov: 'Istraživanje', opis: 'Šta tvoji ljudi traže i šta bi platili', od: 1, do: 2 },
    { naslov: 'Ponuda', opis: 'Obećanje, cena i redosled stepenika', od: 2, do: 3 },
    { naslov: 'Proizvod', opis: 'Ja pišem i montiram, ti snimaš', od: 3, do: 7 },
    { naslov: 'Prodajni put', opis: 'Stranice, plaćanje, mejlovi, merenje', od: 5, do: 9 },
    { naslov: 'Sledeća kupovina', opis: 'Šta kupac dobija posle prve', od: 8, do: 10 },
    { naslov: 'Lansiranje', opis: 'Plan, objave i analiza prvih rezultata', od: 10, do: 12 },
  ],
}

export const merim = {
  naslov: 'Vidim svaki korak, od objave do uplate',
  opis: 'Većina pogađa zašto prodaja ne ide. Ja merim. Brojim koliko ljudi stigne do svakog koraka, pa tačno znam gde odustaju i šta se popravlja prvo.',
  slika: {
    src: masina,
    alt: 'Gravura: mašina od mesinga i stakla kroz koju prolaze klikeri, a čovek ih posmatra lupom',
  } satisfies Slika,
  kapije: [
    { naslov: 'Objava', opis: 'Koja dovodi ljude, a koja samo preglede', broj: 100, sta: 'klikne na link' },
    { naslov: 'Stranica', opis: 'Ko ostane da čita i gde ode', broj: 58, sta: 'pročita ponudu' },
    { naslov: 'Prijava ili korpa', opis: 'Ko krene, pa stane', broj: 12, sta: 'krene. Ovo popravljam prvo.' },
    { naslov: 'Uplata', opis: 'Šta se prodaje i odakle je kupac došao', broj: 7, sta: 'kupi' },
    { naslov: 'Sledeća kupovina', opis: 'Ko se vrati i kada', broj: 3, sta: 'kupi ponovo' },
  ],
  napomena: 'Primer na 100 ljudi, da vidiš kako čitam put. Ovo nisu podaci klijenta.',
  klikerOs: {
    naslov: 'KlikerOS dobijaš uz partnerstvo',
    opis: 'Ovo ne brojim ručno. Imam svoj softver, KlikerOS, i na njemu radi ceo tvoj put do kupovine. U partnerstvu ga dobijaš i ti, pa sve vidiš kao i ja.',
    dugme: 'Vidi kako radimo',
  },
}

export const koSamJa = {
  naslov: 'Jedno znanje, prodato na pet načina.',
  pasusi: [
    'Ja sam Nikola. Počeo sam tako što sam vodio rast jednoj vokalnoj trenerici. Završio sam prodajući isto njeno znanje kao kurs, časove, mini kurseve, radionice i nagradne igre.',
    'Tada mi je kliknulo. Znanje je jedno, a posao je napraviti put do njega.',
  ],
  firma: {
    pre: 'Danas vodim ',
    link: 'Kliker Systems',
    posle: '. Smišljam ponudu, gradim prodaju i s tobom pričam lično ja.',
  },
  slika: { src: portret, alt: 'Nikola Mirković, portret u stilu gravure' } satisfies Slika,
}

export const komeNeMogu = {
  naslov: 'Kome ne mogu da pomognem',
  stavke: [
    'Ko traži garanciju zarade',
    'Ko neće da stane pred kameru',
    'Ko traži nekog da mu vodi mreže',
    'Ko živi od sponzora i ne želi svoj proizvod',
  ],
  slika: {
    src: vrataLanci,
    alt: 'Gravura: teška vrata zaključana lancima i katancem, a kliker stoji na stepeniku ispred',
  } satisfies Slika,
}

export const pitanja = {
  naslov: 'Pitaju me često',
  stavke: [
    { pitanje: 'Nemam proizvod. Može li ipak?', odgovor: 'Može. Važno je da imaš znanje koje ljudi traže i publiku koja ti veruje. Proizvod pravim tek kad proverim da li ga neko traži.' },
    { pitanje: 'Koliko košta partnerstvo?', odgovor: 'Zavisi od toga šta već imaš. O ceni i uslovima pričamo na pozivu, a dobijaš ih i pisano, pre nego što se na bilo šta obavežeš.' },
    { pitanje: 'Kako izgleda prijava za partnerstvo?', odgovor: 'Popuniš prijavu, a ja pogledam tvoj profil. Ako se uklapamo, zakazujemo poziv.' },
    { pitanje: 'Imam manje od 50.000 pratilaca. Odakle da krenem?', odgovor: 'Od besplatnog 30-dnevnog plana. Vodi te od znanja koje imaš do prve naplate.' },
  ],
  drugo: 'Imaš drugo pitanje? Piši mi na ',
}

export const kraj = {
  naslov: 'Kliker je stao. Ti si na potezu.',
  slika: {
    src: dvojaVrata,
    alt: 'Gravura: kliker miruje na kamenom podu ispred dvoja otvorena vrata iz kojih izlazi svetlo',
  } satisfies Slika,
}

export const futer = {
  naslov: 'Nisi još siguran? Pišem ti utorkom.',
  opis: 'Uz prvo pismo dobijaš i besplatan 30-dnevni plan „Od znanja do prve naplate“.',
  dugme: 'Hoću 30-dnevni plan',
  greska: 'Nešto nije prošlo. Probaj ponovo ili mi piši na ',
  slika: {
    src: koverta,
    alt: 'Gravura: koverta zapečaćena klikerom pored sveće, mastila i pera',
  } satisfies Slika,
  prava: '© 2026 Kliker Systems LLC',
  politika: 'Politika privatnosti',
  pravne: [
    { naziv: 'Politika privatnosti', href: '/privatnost' },
    { naziv: 'Uslovi korišćenja', href: '/uslovi' },
    { naziv: 'Kontakt', href: '/kontakt' },
  ],
  firma: { naziv: 'Kliker Systems', href: 'https://www.kliker.systems' },
  naVrh: 'Nazad na vrh',
  strane: [
    { naziv: '30-dnevni plan', href: '/newsletter' },
    { naziv: 'Rezultati', href: '/rezultati' },
    { naziv: 'Partnerstvo', href: '/partnerstvo' },
  ],
}

export const mreze = [
  { naziv: 'Instagram', href: 'https://www.instagram.com/klikersystems/' },
  { naziv: 'YouTube', href: 'https://www.youtube.com/@kliker.systems' },
  { naziv: 'LinkedIn', href: 'https://www.linkedin.com/company/klikersystems' },
  { naziv: 'WhatsApp', href: 'https://wa.me/381695834156' },
  { naziv: 'Mejl', href: `mailto:${MEJL}` },
] as const

export const gledaju = (broj: string) => `${broj} ljudi sada gleda ovu stranu`

export const nemaStrane = { naslov: 'Ova strana ne postoji.', dugme: 'Nazad na početnu' }
