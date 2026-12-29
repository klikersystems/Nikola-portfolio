import type { StaticImageData } from 'next/image'
import covekTelefon from '@/slike/covek-telefon.webp'
import daskeBunar from '@/slike/daske-bunar.webp'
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

export type Slika = { src: StaticImageData; alt: string }

export const MEJL = 'office@kliker.systems'

export const opste = {
  ime: 'Nikola Mirković',
  naslovStrane: 'Nikola Mirković | Pravim put od pratioca do kupca',
  opisStrane:
    'Trenerima, koučevima i edukatorima pravim put od objave do kupovine. Vidi gde ti prodaja curi i izaberi svoj put.',
  prijaviSe: 'Prijavi se',
  prijaviSeZaSaradnju: 'Prijavi se za saradnju',
  krecemSam: 'Hoću da krenem sam',
}

export const meni = [
  { naziv: 'Rezultati', href: '#rezultati' },
  { naziv: 'Gde si ti', href: '#put' },
  { naziv: 'Kako radim', href: '#kako' },
  { naziv: 'Ko sam ja', href: '#ja' },
]
export const meniPismo = { naziv: 'Pismo utorkom', href: '#pismo' }

export const prviEkran = {
  naslov: ['Imaš pratioce,', 'a para nema?'],
  opis: 'Trenerima, koučevima, edukatorima i stručnjacima pravim put od objave do kupovine. Novi pratioci ti ne trebaju. Treba ti nešto što ovi mogu da kupe.',
  prati: 'Prati kliker.',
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
    { broj: '20.000 €', opis: 'za 45 dana, Danica, health coach' },
    { broj: 'oko 10.000 €', opis: 'za manje od mesec dana, Ivana, putovanja' },
    { broj: '250+ kurseva', opis: 'prodala Jelena, vokalni trener' },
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
    src: daskeBunar,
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
      kadar: '50% 50%',
    },
    {
      ko: 'Ivana Živojinović, Travel Akademija. Imala je publiku, nije imala proizvod.',
      rezultat: 'Oko 10.000 € za manje od mesec dana',
      opis: 'Osam godina iskustva, oko 20.000 pratilaca i samo ideja. Prodaja je išla preko prijava, bez ijedne reklame.',
      slika: { src: kofer, alt: 'Gravura: stari kofer na planinskom putu iz kog izlazi zvezdano nebo' } satisfies Slika,
      kadar: '50% 70%',
    },
    {
      ko: 'Danica Gomilanović, health coach. Prodavala je, ali je sve išlo preko nje.',
      rezultat: '20.000 € za 45 dana',
      opis: 'Pre toga je kroz poruke prodavala za 2.000 do 3.000 € mesečno. Dodao sam stranicu i upitnik koji propušta prave ljude.',
      slika: { src: sakeBiljka, alt: 'Gravura: dve šake drže mladu biljku koja svetli' } satisfies Slika,
      kadar: '50% 50%',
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
    },
    {
      naslov: 'Imaš publiku, a nemaš proizvod',
      opis: 'Ljudi ti pišu i traže savet. Kad pitaju šta mogu da kupe, nemaš odgovor.',
      primer: 'Ovako je počela Ivana',
      slika: { src: kartica2, alt: 'Gravura: gomila ljudi stoji oko praznog postolja' } satisfies Slika,
    },
    {
      naslov: 'Imaš proizvod, a nemaš prodaju',
      opis: 'Kurs ili program stoji gotov. Objaviš ga, kupi ga par ljudi i onda tišina.',
      primer: 'Ovako je počela Jelena',
      slika: { src: kartica3, alt: 'Gravura: osvetljen izlog sa klikerom u praznoj ulici' } satisfies Slika,
    },
    {
      naslov: 'Prodaješ, ali sve ide preko tebe',
      opis: 'Poruke, pozivi, časovi. Kalendar je pun i više od toga ne možeš sam.',
      primer: 'Ovako je počela Danica',
      slika: { src: kartica4, alt: 'Gravura: ruka drži klikere na koncima' } satisfies Slika,
    },
  ],
  izaberi: 'Ovo sam ja',
  izabrano: 'Izabrano',
  pitanje: 'Koliko te ljudi prati?',
  do20: 'do 20.000',
  preko20: 'više od 20.000',
  nisamSiguran: 'Nisam siguran, pokaži mi oba puta',
  mojPut: 'Pokaži mi moj put',
  preporuka: {
    zakljucano: 'Izaberi jednu karticu da nastaviš.',
    otkljucano: 'Kad izabereš, reći ću ti kojim putem da kreneš.',
    josPitanje: 'Još samo ovo, pa ti kažem kojim putem.',
    // Kad su ponude jedna pored druge / jedna ispod druge.
    smer: {
      a: { pored: 'Skreni levo.', ispod: 'Kreni sam.' },
      b: { pored: 'Skreni desno.', ispod: 'Radimo zajedno.' },
    },
    kartica1: 'Publika dolazi brže kad se zna šta nudiš, zato prvo složi jednu ponudu.',
    kartica2do20: 'Pitaj svoje ljude šta ih muči i napravi im prvu malu ponudu.',
    kartica2preko20: 'Dovoljno ljudi već čeka da im nešto ponudiš, pa ti pravim ceo put odjednom.',
    kartica3: 'Prvo ću naći zašto proizvod stoji, pa tek onda praviti stranicu i mejlove.',
    kartica4: 'Treba ti put kojim ljudi kupuju i kad nisi pored telefona.',
  },
}

export const ponude = {
  slika: {
    src: raskrsnica,
    alt: 'Gravura: šumska staza se račva, levo uska staza, desno kameni most, a na račvanju svetli kliker',
  } satisfies Slika,
  sam: {
    naslov: 'Krećeš sam',
    opis: ['Trening ', 'Prva ponuda za 7 dana', '. Od znanja koje već imaš složiš jednu ponudu i pokažeš je pravim ljudima.'],
    stavke: [
      ['Za koga je', 'Imaš znanje bez publike, ili publiku do 20.000 ljudi bez proizvoda'],
      ['Koliko traje', '7 dana'],
      ['Ko radi', 'Ti, uz moj trening i gotove primere'],
      ['Šta imaš na kraju', 'Jednu jasnu ponudu i prve razgovore sa kupcima'],
    ],
    rok: 'Ova cena važi još',
    rokOpis: 'Do kraja ove cene',
    redovnaCena: 'Redovna cena',
    dugme: 'Javi mi kad trening krene',
    povracaj: 'Ako ti ne leži, vraćam ti novac u roku od 7 dana.',
  },
  zajedno: {
    naslov: 'Radimo zajedno',
    opis: 'Gradim ti ceo put do kupovine. Ti daješ znanje i snimaš, ostalo je na meni.',
    stavke: [
      ['Za koga je', 'Publika preko 20.000, proizvod koji stoji, ili prodaja koja ide samo preko tebe'],
      ['Koliko traje', '12 nedelja, najviše četiri kreatora u isto vreme'],
      ['Ko radi', 'Ja, uz tvoje znanje i tvoje lice pred kamerom'],
      ['Šta imaš na kraju', 'Ponudu, proizvod, stranicu, mejlove i prvo lansiranje'],
    ],
    mesta: (n: number) => `Slobodno ${n} od 4 mesta`,
    mestaBezBroja: 'Najviše četiri kreatora u isto vreme',
    napomena: 'Prijaviš se, ja pogledam tvoj profil, pa ti pisano šaljem predlog i cenu. Bez obaveznog poziva.',
  },
}

export const stepenici = {
  naslov: 'Jedan kupac, pet stepenika',
  opis: 'Prvi proizvod nije kraj, nego početak. Svaki sledeći stepenik čeka onoga ko je prethodni već prošao.',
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
  opis: 'Većina pogađa zašto prodaja ne ide. Ja merim. Brojim koliko ljudi stigne do svakog koraka, pa tačno znam gde odustaju i šta se popravlja prvo. Brat i ja za to pravimo i svoj softver.',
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
}

export const koSamJa = {
  naslov: 'Jedno znanje, prodato na pet načina.',
  pasusi: [
    'Ja sam Nikola. Počeo sam tako što sam vodio rast jednoj vokalnoj trenerici. Završio sam prodajući isto njeno znanje kao kurs, časove, mini kurseve, radionice i nagradne igre.',
    'Tada mi je kliknulo. Znanje je jedno, a posao je napraviti put do njega.',
  ],
  firma: {
    pre: 'Danas ',
    link: 'Kliker Systems',
    posle: ' vodim sa bratom Jovanom. Ja smišljam ponudu i prodaju i s tobom pričam ja. On se brine da tehnika radi.',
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
    { pitanje: 'Koliko košta saradnja?', odgovor: 'Zavisi od toga šta već imaš. Cenu i uslove dobijaš pisano, posle prijave, pre nego što se na bilo šta obavežeš.' },
    { pitanje: 'Da li moram na poziv?', odgovor: 'Ne moraš. Popuniš prijavu, ja pogledam tvoj profil i odgovorim ti pisano.' },
    { pitanje: 'Vodiš li i reklame?', odgovor: 'Reklame nisu deo ovih 12 nedelja. Prvo pravim put koji prodaje publici koju već imaš.' },
  ],
  // Prikazuje se samo kad je u podešavanjima povracajNovca: true.
  povracaj: { pitanje: 'Šta ako mi trening ne legne?', odgovor: 'Javi mi se u roku od 7 dana od kupovine i vraćam ti novac.' },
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
  opis: 'Jedno pismo nedeljno o tome kako se od znanja prave pare. Prvi ćeš saznati i kad trening krene.',
  polje: 'Tvoj mejl',
  primer: 'ime@mejl.com',
  dugme: 'Piši mi',
  greska: 'Nešto nije prošlo. Probaj ponovo ili mi piši na ',
  slika: {
    src: koverta,
    alt: 'Gravura: koverta zapečaćena klikerom pored sveće, mastila i pera',
  } satisfies Slika,
  prava: '© 2026 Kliker Systems LLC',
  politika: 'Politika privatnosti',
  uslovi: { naziv: 'Uslovi korišćenja', href: 'https://www.kliker.systems/terms-and-conditions' },
  firma: { naziv: 'Kliker Systems', href: 'https://www.kliker.systems' },
  naVrh: 'Nazad na vrh',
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
