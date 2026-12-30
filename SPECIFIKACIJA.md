# nikolamirkovic.com: specifikacija sajta

Ovo je jedini dokument koji opisuje ceo sajt: šta je na strani, šta se dešava kad posetilac nešto uradi, kako izgleda, kako se kreće i šta treba povezati.

**Šta je izvor istine**

| Pitanje | Gde je odgovor |
|---|---|
| Tačan izgled, razmaci, boje, kretanje | `referenca/index.html` (radi u pregledaču, sav kod je unutra) |
| Kako izgleda svaki deo na računaru i telefonu | `referenca/snimci/` |
| Tačni tekstovi | Dodatak A u ovom dokumentu i referenca |
| Zašto je nešto tako | Poglavlje 11 |
| Šta je novo i ne postoji u referenci | Označeno sa **[NOVO]** |

Ako se ovaj dokument i referenca razlikuju u izgledu, važi referenca. Ako se razlikuju u ponašanju formi, podataka i merenja, važi ovaj dokument.

> **Izmenjeno 30. 12. 2026.** Strane, put kupca, cene i granica od 50.000 pratilaca su novi (Nikolina odluka). Važi ono što piše u `CLAUDE.md` i `content/`. Gde se ovaj dokument razlikuje u strukturi, tekstu ili cenama, ostao je kao istorija. Izgled i ponašanje važe i dalje.

---

## 1. Cilj

Lični brend Nikole Mirkovića (Kliker Systems) za kreatore, trenere, koučeve, edukatore i stručnjake na Balkanu. Sajt je ceo na srpskom, latinicom, u prvom licu („ja“) i obraća se sa „ti“.

Poruka: pratioci već postoje, nedostaje put do kupovine.

Sajt ima dva ishoda, po važnosti:

1. **Prijava za saradnju** (12 nedelja, najviše 4 kreatora u isto vreme). Ovo je glavna konverzija.
2. **Mejl adresa**: nedeljno pismo utorkom i lista čekanja za trening „Prva ponuda za 7 dana“ od 17 $.

Motiv sajta je stakleni kliker. Kreće iz prvog ekrana, putuje sa posetiocem niz stranu, skače po tačkama i pločicama i na kraju staje ispred dvoja vrata: „Kliker je stao. Ti si na potezu.“

---

## 2. Tehnologija

- **Next.js** (App Router, TypeScript), **Tailwind CSS v4**, **GSAP** sa `@gsap/react`.
- **Resend** i **React Email** za mejlove.
- **Vercel** za hosting. Politika privatnosti već navodi Vercel, AWS, Resend i Google Analytics. Ako se bilo koji servis doda ili promeni, menja se i ona.
- Provereno 29. decembra 2026: next 16.5.3, react 19.3.1, tailwindcss 4.3.5, gsap 3.15.1, @gsap/react 2.1.2, resend 6.51.2, react-email 6.11.23. Traži Node 20.9 ili noviji. Pre instalacije proveri zvaničnu dokumentaciju za tu verziju, ne oslanjaj se na sećanje.

Predlog strukture:

```
app/
  layout.tsx                 fontovi, metadata, JSON-LD, pristanak, merenje
  page.tsx                   početna
  prijava/page.tsx           forma za saradnju            [NOVO]
  prijava/hvala/page.tsx     potvrda posle prijave         [NOVO]
  pismo/potvrda/page.tsx     potvrda mejl adrese           [NOVO]
  politika-privatnosti/page.tsx
  blog/ i video/             MDX strane, faza 3            [NOVO]
  api/ ili server actions    prijava, pismo
  sitemap.ts, robots.ts, opengraph-image
components/sekcije/          jedna komponenta po sekciji
components/kliker/           motor klikera
content/pocetna.ts           svi tekstovi i brojke
content/podesavanja.ts       prekidači, rok, broj mesta, cena
lib/merenje.ts               jedna funkcija za sve događaje
lib/poreklo.ts               UTM parametri
```

Tekstovi i brojke ne smeju da budu razbacani po komponentama. Nikola mora da može da promeni cenu, rok, broj mesta ili rečenicu na jednom mestu.

---

## 3. Dizajn

### Boje

| Uloga | Vrednost |
|---|---|
| Pozadina | `#000` |
| Tekst | `#fff` |
| Sporedni tekst na crnom | `#dcdcdc`, `#d0d0d0`, `#c8c8c8`, `#c4c4c4`, `#b4b4b4`, `#b0b0b0` |
| Napomene i oznake | `#a8a8a8` |
| Linije | `#333`, `#4a4a4a`, na dugmadima `#7a7a7a` |
| Prazna mesta za sadržaj | `#161616` |
| Bela sekcija („Dvanaest nedelja“) | pozadina `#fff`, tekst `#000`, sporedno `#4a4a4a`, linije `#c8c8c8`, prazna pločica `#e4e4e4` |

Nema nijedne druge boje. Nema zaobljenih uglova, osim krugova i klikera. Nema senki, osim sjaja oko klikera na play dugmetu i na kraju strane. Nema obojenih gradijenata.

### Pisma

- Naslovi i istaknute rečenice: **Hedvig Letters Serif**, težina 400.
- Sve ostalo: **Hedvig Letters Sans**, težina 400.
- Učitati preko `next/font/google` sa skupovima `latin` i `latin-ext`, jer bez drugog slova č, ć, š, ž i đ dolaze iz zamenskog fonta.
- Osnovni tekst 18px, visina reda 1.5. Veći uvodni tekst 20 do 21px. Ništa ispod 15px.
- H1: `clamp(50px, 8vw, 116px)`, visina reda .98, razmak slova -.035em.
- H2: `clamp(36px, 5vw, 72px)`, 1.04, -.028em, `text-wrap: balance`.

### Raspored

- Širina sadržaja najviše 1376px, bočni razmak `clamp(24px, 5vw, 72px)`.
- Prelomi: telefon do 760px, tablet 761 do 1040px, računar iznad toga. Pravila za telefon i tablet su u CSS delu reference i prenose se u celini.
- Dugme: visina najmanje 60px (56px na telefonu), tekst 19px, okvir 1px beli. Glavno je belo sa crnim tekstom, sporedno je crno sa belim okvirom. Prelaskom miša boje se zamenjuju. Na telefonu dugmad idu preko cele širine.
- Sve što se dodiruje mora da bude visoko najmanje 44px. Izuzetak su linkovi unutar rečenice.

### Slike

Sve su crno-bele gravure sa linijama na čistoj crnoj, bez vidljive ivice, pa se stapaju sa pozadinom. Ne menjati im boju i ne stavljati ih u okvir ili karticu. Nove slike moraju da budu u istom stilu.

| Fajl u `slike/` | Gde se koristi |
|---|---|
| `prvi-ekran-kugla-planina` | Prvi ekran, preko cele širine |
| `okvir-video` | Ram oko VSL videa |
| `covek-telefon` | „Možda ti je ovo poznato“ |
| `bunar-klikeri` | „Evo gde ti curi“ |
| `mikrofon`, `kofer`, `sake-biljka` | Rezultati: Jelena, Ivana, Danica |
| `kartica-1-fioka`, `kartica-2-postolje`, `kartica-3-izlog`, `kartica-4-ruka` | Četiri kartice „Gde si ti sada?“ |
| `raskrsnica-suma` | Raskrsnica iznad dve ponude |
| `masina-merenje` | „Vidim svaki korak“ |
| `nikola-portret` | „Ko sam ja“, providna pozadina |
| `vrata-lanci` | „Kome ne mogu da pomognem“ |
| `dvoja-vrata-kraj` | Poslednji ekran |
| `koverta-sveca` | Pismo u futeru |
| `kliker` | Kliker koji putuje, mesta (2 od 4), play dugme, kliker na kraju |

---

## 4. Sekcije redom

Tačni tekstovi su u Dodatku A. Snimci su u `referenca/snimci/` sa istim brojevima (`racunar-` i `telefon-`), a stanja posle klika počinju sa `stanje-`.

| # | Sekcija | Sidro | Šta je unutra |
|---|---|---|---|
| 1 | Prvi ekran | `#vrh` | Ime, meni, naslov, opis, dva dugmeta, „Prati kliker.“ sa krugom iz kog kliker kreće |
| 2 | VSL video | `#video` | Naslov, opis, gravirani ram 16:9 sa play dugmetom od klikera, dugme „Pronađi svoj put“ koje vodi na kartice |
| 3 | Brojke i logotipi | | Tri rezultata koji vode na `#rezultati`, napomena, 6 mesta za logotipe |
| 4 | Prepoznavanje | | Pet rečenica koje se pale jedna po jedna dok kliker prolazi |
| 5 | Gde ti curi | | Četiri problema, kliker skače sa tačke na tačku |
| 6 | Rezultati | `#rezultati` | Jelena, Ivana, Danica, napomena da nije garancija |
| 7 | Izjave | `#izjave` | Ocena, tri video izjave, četiri poruke. Na telefonu se prevlače u stranu |
| 8 | Gde si ti sada? | `#put` | Četiri kartice. **Ovde strana staje**, vidi 5.1 |
| 9 | Raskrsnica i dve ponude | `#sam`, `#prijava` | Šuma sa dva puta, „Krećeš sam“ (tajmer, 17 $) i „Radimo zajedno“ (broj mesta, prijava) |
| 10 | Pet stepenika | `#kako` | Stepenice, svaka pomerena za 7% udesno (na telefonu ravno) |
| 11 | Dvanaest nedelja | | Jedina bela sekcija. Kliker skače po pločicama i one se pune crnom |
| 12 | Vidim svaki korak | `#merim` | Mašina, pet kapija sa po 100 tačaka, od 100 do 3 osobe |
| 13 | Ko sam ja | `#ja` | Priča i portret |
| 14 | Kome ne mogu da pomognem | | Levo četiri stavke, desno vrata u lancima |
| 15 | Pitaju me često | `#pitanja` | Pet pitanja, prvo je otvoreno, plus i minus sa desne strane |
| 16 | Kraj | | Kliker staje ispred dvoja vrata, dva dugmeta |
| 17 | Futer | `#pismo` | Pismo utorkom, mreže, linkovi |

---

## 5. Šta se dešava kad...

### 5.1 Izbor puta (najvažnija logika)

**Strana staje kod kartica dok posetilac ne izabere.** Sekcije 9 do 17 i futer su do tada sakriveni klasom na korenu (`.lock`).

Dok je zaključano:

- Ispod kartica piše „Izaberi jednu karticu da nastaviš.“ i link „Nisam siguran, pokaži mi oba puta“.
- Kad posetilac dođe do dna, kartice poskoče jedna za drugom (14px, 520ms, razmak 130ms). Isto se desi kad pokuša da skroluje dalje, najviše jednom u 1,6 sekundi.

Šta otključava stranu:

| Radnja | Rezultat |
|---|---|
| Kartica 1 „Imaš znanje, a nemaš publiku“ | Put A („Krećeš sam“) |
| Kartica 2 „Imaš publiku, a nemaš proizvod“ | Još **ne** otključava. Pojavi se pitanje „Koliko te ljudi prati?“ |
| → „do 20.000“ | Put A |
| → „više od 20.000“ | Put B („Radimo zajedno“) |
| Kartica 3 „Imaš proizvod, a nemaš prodaju“ | Put B |
| Kartica 4 „Prodaješ, ali sve ide preko tebe“ | Put B |
| „Nisam siguran, pokaži mi oba puta“ | Otključano, nijedan put nije istaknut |
| Bilo koji link ka sakrivenoj sekciji (meni, „Prijavi se“, dugmad) | Prvo se otključa, pa se skroluje do nje |
| Otvaranje strane sa sidrom u adresi (`/#prijava`, `/#kako`...) | Otključano od početka |

Posle izbora:

- Izabrana kartica ima beli okvir i na dugmetu piše „Izabrano“. Ostale tri su na 55% vidljivosti. Izbor može da se promeni u svakom trenutku.
- Ispod kartica se pojavi rečenica sa preporukom (Dodatak A). Na računaru kaže „Skreni levo.“ ili „Skreni desno.“, a na telefonu „Kreni sam.“ ili „Radimo zajedno.“, jer su ponude tamo jedna ispod druge.
- Na telefonu se pojavi i dugme „Pokaži mi moj put“, koje vodi na preporučenu ponudu. Ako je put B, ta ponuda je na telefonu prva.
- Strana se sama pomeri do preporuke, a put se otvara odozgo nadole (0,9 sekundi).
- Kliker ide niz preporučenu stranu. Preporučena ponuda je bela kartica sa oznakom „Tvoj put“, a druga je crna. Dok se ne izabere, bela je „Radimo zajedno“ (odluka 29. 12. 2026).

**[NOVO] za pravi sajt:**

- Sav sadržaj mora da postoji u HTML-u sa servera. Klasu `.lock` dodaje tek JavaScript, pre prvog crtanja. Bez JavaScript-a strana je cela otključana. Tako Google vidi sve, a strana ne trepne.
- Dok je strana zaključana, futer se ne vidi, pa link ka politici privatnosti mora da stoji i u obaveštenju o kolačićima.
- Izbor se pamti u `sessionStorage`, pa povratak sa prijave ne zaključava stranu ponovo.
- Ponude stoje jedna ispod druge već ispod oko 1020px, a referenca na tabletu ipak kaže „Skreni levo/desno“. Na pravom sajtu tekst za telefon, dugme „Pokaži mi moj put“ i redosled ponuda važe uvek kad su ponude jedna ispod druge.
- Prekidač `zaustaviKodKartica` u podešavanjima isključuje zaustavljanje bez menjanja koda.

### 5.2 Kliker

> **Zamenjeno 29. 12. 2026.** Kliker više ne putuje niz stranu. Pojavljuje se samo na krugovima u spiskovima. Važi ono što piše u `CLAUDE.md` i `components/kliker/motor.ts`, a opis ispod je ostao kao istorija.

Jedan element od 44px (24px na telefonu) sa `mix-blend-mode: difference`, da se vidi i na beloj sekciji. Ne prima klikove i sakriven je za čitače ekrana.

Kreće se po nevidljivim tačkama `data-pt` u rasporedu:

- `l` i `r`: sredina leve ili desne margine. `self`: sredina samog elementa.
- `data-g`: grupa po kojoj **skače** umesto da se kotrlja: `curi`, `step`, `faze`, `meri`.
- `data-top`: staje na gornju ivicu elementa (pločice).
- `data-hole`: na raskrsnici i na kraju se stapa sa klikerom nacrtanim na slici.
- `data-side`: tačka važi samo za put A, put B ili kad nema izbora (`n`).

Ponašanje:

- Prati visinu od 50% do 62% prozora, sve niže kako se strana bliži kraju. Pomera se za 14% razlike po kadru. Između tačaka ide u krivoj, nikad oštro, i okreće se srazmerno pređenom putu.
- Skok traje 430ms, 170ms ako kasni više od dve tačke, 680ms za dalek skok (360ms ako kasni). Luk je visok 30px, za dalek skok 70px, plus 16% visinske razlike.
- Kad sleti: odskoči 15px uz gašenje. Pločica se ulegne i vrati (420ms), a krug pusti beli talas (650ms).
- Ako posetilac preskoči više od 1,5 ekrana, kliker se premesti i postepeno pojavi za 450ms. Nikad ne sme da iskoči odjednom.
- Pločica se puni crnom sleva nadesno (450ms) kad je kliker dodirne, a prazni kad se posetilac vrati nagore. Rečenice u sekciji 4 idu sa 30% na 100% vidljivosti.
- **Putanja se ne crta.** Nema linije.
- Uz `prefers-reduced-motion` kliker miruje na početku, sve je upaljeno, nema skokova ni glatkog skrolovanja.

**Kako preneti:** motor je u referenci u metodama `measure`, `jump`, `hit`, `paint`, `frame` i dobro je podešen. Prenesi ga kao TypeScript klasu koju pokreće `gsap.ticker`, sa istim brojevima. Nemoj ga pisati iznova preko ScrollTrigger-a, jer se tada gube skokovi i hvatanje. Merenje tačaka radi pri promeni veličine i rasporeda (`ResizeObserver`), a ne u svakom kadru.

GSAP koristi za ulazak sekcija, poskakivanje kartica, otvaranje puta i pločice. Ne uvodi glatko skrolovanje (Lenis i slično), jer usporava telefon i kvari osećaj zaustavljanja.

### 5.3 Ostalo

| Kad | Šta se desi |
|---|---|
| Posetilac skroluje nagore, a prešao je 900px | Spusti se gornja traka sa „Prijavi se“. Kad krene nadole, sakrije se |
| Klikne na ikonicu menija (telefon) | Meni preko celog ekrana. Zatvara se na X i na izbor linka. **[NOVO]** i na Escape, fokus ostaje unutra, a pozadina se ne skroluje |
| Pređe 2400px | Jednom iskoči prozorčić „[broj] ljudi sada gleda ovu stranu“, nestane posle 8 sekundi, na X ili kad se dođe do kartica. **Na pravom sajtu je isključen**, vidi poglavlje 9 |
| Prođe minut | Tajmer se osveži. Reči se menjaju po padežu: 1 dan, 2 dana, 5 dana; 1 sat, 3 sata, 5 sati; 1 minut, 2 minuta |
| Istekne rok | Tajmer i precrtana cena nestaju, prikazuje se puna cena |
| Klikne „Javi mi kad trening krene“ | Vodi na pismo u futeru. **[NOVO]** adresa se beleži i kao lista čekanja za trening |
| Klikne na pitanje | Otvori se odgovor, plus postaje minus |
| Pošalje mejl za pismo | Umesto polja piše potvrda, vidi 6.2 |
| Klikne „Prijavi se za saradnju“ u prvom ekranu, traci, meniju ili na kraju | Ide na `#prijava`, na opis saradnje |
| Klikne „Prijavi se za saradnju“ u samoj ponudi | **[NOVO]** otvara `/prijava` |
| Klikne na play | **[NOVO]** tek tada se učitava video, vidi 6.4 |

---

## 6. Forme i povezivanje [NOVO]

### 6.1 Prijava za saradnju, `/prijava`

Isti izgled kao ostatak: crna pozadina, polja samo sa donjom linijom, velika slova, jedno belo dugme. Bez menija koji odvlači, samo ime i link nazad.

| Polje | Obavezno | Napomena |
|---|---|---|
| Ime | da | |
| Mejl | da | |
| Link ka profilu | da | prihvati i `@ime` |
| Koliko te ljudi prati | da | do 5.000, 5.000 do 20.000, 20.000 do 100.000, preko 100.000 |
| Gde si sada | da | iste četiri mogućnosti kao kartice, unapred izabrano ako je posetilac već izabrao |
| Šta znaš i kome pomažeš | da | kratak tekst |
| Šta si do sada prodavao i kako je išlo | ne | kratak tekst |
| Telefon | ne | |

Napomena ispod dugmeta: „Prijaviš se, ja pogledam tvoj profil, pa ti pisano šaljem predlog i cenu. Bez obaveznog poziva.“ i link ka politici privatnosti.

Tok:

1. Provera u pregledaču i ponovo na serveru (zod). Greška stoji pored polja, napisana običnim rečima.
2. Zaštita od robota: skriveno polje, najkraće vreme popunjavanja i ograničenje broja slanja po IP adresi. Bez CAPTCHA zagonetki.
3. Server šalje Nikoli mejl sa svim odgovorima, izabranom karticom i poreklom posete. `Reply-To` je adresa kandidata.
4. Server šalje kandidatu potvrdu.
5. Tek kad je mejl Nikoli prihvaćen, ide na `/prijava/hvala`. Ako slanje ne uspe, uneti podaci ostaju u formi i piše: „Nešto nije prošlo. Probaj ponovo ili mi piši na office@kliker.systems.“ **Prijava ne sme tiho da nestane.**
6. Isti zahtev poslat dva puta ne sme da napravi dve prijave (`Idempotency-Key`).

`/prijava/hvala` kaže šta sledi i do kada stiže odgovor `[Nikola: koliko dana?]`. Ne indeksira se.

### 6.2 Pismo utorkom

1. Posetilac upiše mejl. Server pošalje mejl sa linkom za potvrdu, potpisanim i sa rokom od 48 sati.
2. Na strani piše: „Još jedan klik. Poslao sam ti mejl da potvrdiš adresu.“
3. Klik na link otvara `/pismo/potvrda`, a server tek tada dodaje kontakt u Resend. Tekst: „Upao si. Vidimo se u utorak.“

Dvostruka potvrda čuva domen od lažnih adresa, a mejlove od spama. To je izmena u odnosu na referencu, gde potvrda stoji odmah.

U Resend-u se kontakti dele na **segmente**: `Pismo utorkom` i `Čeka trening`. Stari pojam *Audiences* je zastareo, pa ga ne koristiti. Svako pismo mora da ima link za odjavu. Uz kontakt se čuva odakle je došao (`izvor`, `kampanja`).

Pisma se šalju iz Resend-a (Broadcasts), ne sa sajta.

### 6.3 Resend

- Domen za slanje se potvrđuje DNS zapisima (SPF, DKIM, DMARC). Predlog: `mail.nikolamirkovic.com`, da eventualni problem sa pismima ne utiče na glavni domen.
- Pošiljalac: `Nikola Mirković <nikola@mail.nikolamirkovic.com>`.
- Tri mejla u React Email: nova prijava za Nikolu, potvrda kandidatu, potvrda adrese za pismo. Jednostavni, skoro kao običan mejl, bez gravura i bez velikih slika.

Promenljive okruženja (napravi `.env.example`, a prave vrednosti samo u `.env.local` i na Vercelu):

```
RESEND_API_KEY=
RESEND_FROM=
PRIJAVE_STIZU_NA=
RESEND_SEGMENT_PISMO=
RESEND_SEGMENT_TRENING=
TAJNA_ZA_POTVRDU=
NEXT_PUBLIC_SITE_URL=https://nikolamirkovic.com
NEXT_PUBLIC_GA_ID=
```

### 6.4 VSL video

- Do klika se prikazuju samo ram i kliker sa trouglom. Nikakav kod sa YouTube-a ili Vimeo-a se ne učitava pre klika, jer bi usporio stranu.
- Posle klika video se otvara u istom prostoru, 16:9, sa zvukom.
- ID videa je u podešavanjima. Dok ga nema, piše „Video stiže uskoro“ i klik ne radi ništa.

---

## 7. Merenje [NOVO]

Sve ide kroz jednu funkciju `izmeri(dogadjaj, podaci)` u `lib/merenje.ts`. Komponente nikad ne zovu Google direktno.

| Događaj | Kada | Podaci |
|---|---|---|
| `video_pusten`, `video_napredak` | klik na play; 25, 50, 75, 100% | procenat |
| `kartice_vidjene` | pola sekcije 8 je na ekranu | |
| `kartica_izabrana` | klik na karticu | 1 do 4 |
| `velicina_publike` | odgovor na pitanje | do ili preko 20.000 |
| `izbor_preskocen` | „Nisam siguran“ | |
| `put_otvoren` | strana se otključa | a, b, oba ili link |
| `ponuda_vidjena` | ponuda je na ekranu | sam, zajedno |
| `cta_klik` | svako glavno dugme | koje i u kojoj sekciji |
| `prijava_pocetak` | prvi unos u formu | |
| `prijava_greska` | neuspelo slanje | koje polje, nikad sadržaj |
| **`prijava_poslata`** | server je potvrdio | put, veličina publike. **Glavna konverzija** |
| `pismo_poslato` | mejl za potvrdu poslat | izvor |
| **`pismo_potvrdjeno`** | klik na link u mejlu | izvor. **Konverzija** |
| `mreza_klik` | ikonice u futeru | koja |

Najvažniji odnos za praćenje: `kartice_vidjene` → `put_otvoren`. Ako ispod 60% ljudi prođe, isključiti zaustavljanje i uporediti. Granica od 60% je početna pretpostavka, ne istraživanje.

**Poreklo posete:** UTM parametri i `referrer` se pri prvom dolasku čuvaju u `sessionStorage` i šalju uz prijavu i pismo. Tako se u samom mejlu vidi koji YouTube video je doveo čoveka.

**Pristanak:** Google Analytics se uključuje tek kad posetilac prihvati. Obaveštenje je malo, u dnu ekrana, sa dugmadima „Prihvatam“ i „Ne, hvala“ iste veličine. Izbor može da se promeni preko linka u futeru. Pošto će neki odbiti, tačan broj prijava se uvek čita iz mejlova, a Analytics služi za odnose i izvore.

Lični podaci (ime, mejl, tekst prijave) nikad ne idu u analitiku.

---

## 8. Brzina, pristupačnost i Google [NOVO]

### Brzina, mereno na telefonu

- LCP ispod 2,5 s, INP ispod 200 ms, CLS ispod 0,1. Lighthouse za telefon najmanje 90 za brzinu i 95 za ostalo.
- Slika prvog ekrana se učitava prva (`next/image` sa `preload`, od Next.js 16 zamenjuje `priority`). Sve ostale se učitavaju kad zatrebaju, sa tačnim `sizes`, u AVIF ili WebP.
- Sekcije su serverske komponente. Klijentski kod imaju samo: kliker, kartice i ponude, meni, tajmer, forme, video, pristanak.
- GSAP i kliker se pokreću posle prvog crtanja i ne smeju da zadrže prikaz teksta.
- Tajmer se prvo crta na klijentu u prostoru koji je već rezervisan, da nema razlike između servera i pregledača.

### Pristupačnost

Sve radi tastaturom, fokus je vidljiv, kartice su prava dugmad sa `aria-pressed`, preporuka se najavljuje čitaču ekrana, slike imaju opise iz reference, a kontrast je najmanje 4,5:1.

### Google

- `lang="sr-Latn"`, jedan H1 po strani, kanonska adresa, `sitemap.xml`, `robots.txt`.
- Naslov početne: „Nikola Mirković | Pravim put od pratioca do kupca“. Opis: „Trenerima, koučevima i edukatorima pravim put od objave do kupovine. Vidi gde ti prodaja curi i izaberi svoj put.“ Oba su predlog, Nikola potvrđuje.
- JSON-LD: `Person` (Nikola), `Organization` (Kliker Systems LLC), `WebSite`, `FAQPage`, i `VideoObject` kad VSL postoji. **Ne dodavati ocene u JSON-LD** dok ne postoje prave.
- Slika za deljenje: crna, kliker i naslov, 1200x630, za svaku stranu.

### Nove strane

- `/video/[slug]`: jedna strana po YouTube videu. Video, kratak odgovor na vrhu, tekst, dugme ka `/#put`. Pišu se kao MDX, pa je nova strana jedan novi fajl.
- `/blog/[slug]`: isti sistem.
- `/yt/[slug]`: kratak link za opis videa, preusmerava uz UTM oznake. Tako se svaki video meri posebno.
- Zajednički delovi (naslov, dugmad, pismo, futer) su komponente, da nova strana ne traži novi dizajn.

---

## 9. Šta ne sme na pravi sajt dok nije potvrđeno

Napravi `content/podesavanja.ts` sa prekidačima. Ako vrednost nije potvrđena, element se **ne prikazuje**. Nijedan tekst u uglastim zagradama ne sme da stigne do posetioca. Dodaj proveru u build koja pada ako nađe `[` u prikazanom tekstu.

| Šta | Stanje | Dok nije spremno |
|---|---|---|
| Brojke: Jelena, Ivana, Danica | čekaju potvrdu | na probnoj verziji prikaži, za objavu mora potvrda |
| 467 $ kao redovna cena | čeka potvrdu | bez precrtane cene, samo 17 $ |
| Rok 31. januar 2027. u 20 h | primer | bez tajmera |
| „Slobodno 2 od 4 mesta“ | primer | „Najviše četiri kreatora u isto vreme“ |
| Povraćaj u roku od 7 dana | čeka potvrdu | bez te rečenice i bez petog pitanja |
| „[broj] ljudi sada gleda“ | nema podatka | isključeno. Uključiti samo sa stvarnim brojem |
| Ocene i zvezdice | nema podatka | bez zvezdica |
| Logotipi, bedževi, poruke, video izjave | stižu od Nikole | sakrij taj deo, a ne prazna polja |
| VSL | još nije snimljen | ram sa „Video stiže uskoro“ ili cela sekcija sakrivena |
| Politika privatnosti | čeka pravnika | tekst je u `referenca/privatnost.html` |

---

## 10. Kada je gotovo

- [ ] Uporedni snimci na 390, 820 i 1440px se slažu sa `referenca/snimci/`.
- [ ] Svi načini otključavanja iz 5.1 radi, na telefonu i računaru.
- [ ] Kliker skače po sve četiri grupe, a pri brzom skrolovanju ne iskače i ne leti u ćošak.
- [ ] Nema vodoravnog skrolovanja ni na jednoj širini od 360px naviše.
- [ ] Bez JavaScript-a se vidi ceo sadržaj.
- [ ] Probna prijava je stigla Nikoli i kandidatu. Kad se Resend ključ namerno pokvari, posetilac vidi grešku, a podaci ostaju.
- [ ] Probno pismo: potvrda, kontakt u pravom segmentu, odjava radi.
- [ ] Svaki događaj iz poglavlja 7 se vidi u Analytics DebugView, i nijedan pre pristanka.
- [ ] Lighthouse za telefon ispunjava poglavlje 8.
- [ ] Provereno na pravom iPhone-u i Android telefonu.

---

## 11. Kako smo došli do ovoga

Odluke iz razgovora između Nikole i Claude-a, da se ne vraćaju stare ideje.

**Polazna želja:** crno-beli, minimalan i elegantan sajt ličnog brenda, dubok i mističan, u stilu gravure, jedinstven i na nivou Awwwards primera. Uzori za osećaj bili su nicolasstories.com, thedankoe.com i eden.so, ali se od njih ništa ne kopira.

| Odluka | Razlog |
|---|---|
| Strana ostaje duga | Nikola je izričito tražio da se ne skraćuje |
| Ne pominjati „Leverage Pad“ | Zamenjeno sa „Prva ponuda za 7 dana“ |
| Ne pominjati Niš | Nikolina odluka |
| Piše se „ja“, ne „mi“ | Lični brend. Na sajtu je samo Nikola (odluka 29. 12. 2026) |
| Bez linije putanje klikera | Bila je nacrtana, pa izbačena. Kliker sam priča priču |
| Kliker skače i boji pločice | Nikolina ideja |
| Strana staje kod kartica | Ranije se nije videlo da kartice treba da se kliknu |
| Link „Nisam siguran“ | Da niko ne ode zato što se ne pronalazi u karticama |
| Tajmer odvojen od cene | Ranije su bili slepljeni |
| Kliker dolazi iznad prve pločice, pa skoči | Ranije je izgledalo kao greška, pojavljivao se niotkuda |
| Pismo je u futeru | Ranije je bilo posebna sekcija |
| Vrata u lancima | Sekcija „Kome ne mogu da pomognem“ je bila prazna i dosadna |
| Pitanja su posebna, preko sredine | Ranije su bila pored prethodne sekcije |
| VSL odmah ispod prvog ekrana, u ramu | Video objašnjava ceo mehanizam. Mora da se istakne, a da se uklopi |
| Sekcija „Vidim svaki korak“ | Pokazuje da se sve meri, sa svojim softverom u izradi. Ime softvera se ne pominje |
| Prozorčić pomeren na 2400px | Da ne prekrije video |

**Pravila pisanja:** kratko, konkretno, bez dugih crta, bez naduvanih obećanja, bez engleskih izraza kad postoji srpska reč, uz napomenu da rezultati nisu garancija.

---

## Dodatak A: tačni tekstovi

Izvučeno direktno iz reference, redom kojim stoje na strani. Uglaste zagrade su mesta koja čekaju podatak.


### 1. Prvi ekran

Nikola Mirković  
Rezultati  
Gde si ti  
Kako radim  
Ko sam ja  
Prijavi se  
Imaš pratioce,  
a para nema?  
Trenerima, koučevima, edukatorima i stručnjacima pravim put od objave do kupovine. Novi pratioci ti ne trebaju. Treba ti nešto što ovi mogu da kupe.  
Prijavi se za saradnju  
Hoću da krenem sam  
Prati kliker.

### 2. VSL video

Kako pratilac postane kupac  
Ceo mehanizam u jednom videu, od objave do uplate. Pogledaj ga pre nego što izabereš svoj put.  
Video stiže uskoro  
Pronađi svoj put

### 3. Brojke i logotipi

20.000 €  
za 45 dana, Danica, health coach  
oko 10.000 €  
za manje od mesec dana, Ivana, putovanja  
250+ kurseva  
prodala Jelena, vokalni trener  
Rezultati pojedinačnih klijenata, nisu garancija. [potvrdi brojke]  
Firme sa kojima sam radio  
Logo 1  
Logo 2  
Logo 3  
Logo 4  
Logo 5  
Logo 6

### 4. Prepoznavanje

Možda ti je ovo poznato  
Snimaš, montiraš, objavljuješ. I tako svaki dan.  
Ljudi ti pišu: „Svaka čast, baš mi je ovo trebalo.“  
Telefon ne prestaje da zvoni, a račun stoji.  
Onda neko sa pet puta manje pratilaca objavi da je rasprodao program.  
Ne zna više od tebe. Samo je svojim ljudima dao nešto da kupe.

### 5. Gde ti curi

Pažnju već imaš. Evo gde ti curi.  
Prodaješ samo u porukama  
Svaki kupac traži tvoje vreme, a dan ima 24 sata.  
Imaš kurs koji niko ne kupuje  
Napravio si ga pre nego što si proverio da li ga neko traži.  
Posle prve kupovine nema ničega  
Čovek ti veruje, platio je i hteo bi još, a ti nemaš šta da mu ponudiš.  
Kad ti staneš, staje i prodaja  
Nedelju dana bez objave znači nedelju dana bez para.

### 6. Rezultati

Nisu počeli od miliona  
Jelena Krstić, vokalni trener. Imala je proizvod, nije imala prodaju.  
Od oko 1.000 do preko 200.000 pratilaca [potvrdi]  
Kurs je bio gotov, ali ga niko nije kupovao. Posle toga je prodala više od 250 kurseva i rasprodala tri radionice.  
Ivana Živojinović, Travel Akademija. Imala je publiku, nije imala proizvod.  
Oko 10.000 € za manje od mesec dana [potvrdi]  
Osam godina iskustva, oko 20.000 pratilaca i samo ideja. Prodaja je išla preko prijava, bez ijedne reklame.  
Danica Gomilanović, health coach. Prodavala je, ali je sve išlo preko nje.  
20.000 € za 45 dana [potvrdi]  
Pre toga je kroz poruke prodavala za 2.000 do 3.000 € mesečno. Dodao sam stranicu i upitnik koji propušta prave ljude.  
Ovo su rezultati pojedinačnih klijenata i nisu garancija da će tvoj biti isti.

### 7. Izjave

Neka ti oni kažu  
[ocena] od 5, na osnovu [broj] ocena  
Video: Jelena  
[Jedna rečenica iz videa]  
Jelena Krstić, vokalni trener  
Video: Ivana  
[Jedna rečenica iz videa]  
Ivana Živojinović, Travel Akademija  
Video: Danica  
[Jedna rečenica iz videa]  
Danica Gomilanović, health coach  
Poruke koje dobijam posle  
Poruka 1  
Poruka 2  
Poruka 3  
Poruka 4

### 8. Gde si ti sada?

Gde si ti sada?  
Skoro svako ko mi se javi stoji na jednom od ova četiri mesta. Izaberi karticu koja zvuči kao ti i tvoj put se otvara ispod.  
Imaš znanje, a nemaš publiku  
Radiš uživo ili jedan na jedan. Znaš posao, ali te na mrežama još niko ne traži.  
Tek krećeš  
Ovo sam ja  
Imaš publiku, a nemaš proizvod  
Ljudi ti pišu i traže savet. Kad pitaju šta mogu da kupe, nemaš odgovor.  
Ovako je počela Ivana  
Ovo sam ja  
Imaš proizvod, a nemaš prodaju  
Kurs ili program stoji gotov. Objaviš ga, kupi ga par ljudi i onda tišina.  
Ovako je počela Jelena  
Ovo sam ja  
Prodaješ, ali sve ide preko tebe  
Poruke, pozivi, časovi. Kalendar je pun i više od toga ne možeš sam.  
Ovako je počela Danica  
Ovo sam ja  
Kad izabereš, reći ću ti kojim putem da kreneš.

### 9. Dve ponude

Krećeš sam  
Trening Prva ponuda za 7 dana. Od znanja koje već imaš složiš jednu ponudu i pokažeš je pravim ljudima.  
Za koga je  
Imaš znanje bez publike, ili publiku do 20.000 ljudi bez proizvoda  
Koliko traje  
7 dana  
Ko radi  
Ti, uz moj trening i gotove primere  
Šta imaš na kraju  
Jednu jasnu ponudu i prve razgovore sa kupcima  
Ova cena važi još  
33  
dana  
7  
sati  
41  
minut  
467 $  
[potvrdi]  
17 $  
Javi mi kad trening krene  
Ako ti ne leži, vraćam ti novac u roku od 7 dana.  
Bedž 1  
Bedž 2  
Bedž 3  
Radimo zajedno  
Gradim ti ceo put do kupovine. Ti daješ znanje i snimaš, ostalo je na meni.  
Za koga je  
Publika preko 20.000, proizvod koji stoji, ili prodaja koja ide samo preko tebe  
Koliko traje  
12 nedelja, najviše četiri kreatora u isto vreme  
Ko radi  
Ja, uz tvoje znanje i tvoje lice pred kamerom  
Šta imaš na kraju  
Ponudu, proizvod, stranicu, mejlove i prvo lansiranje  
Slobodno 2 od 4 mesta [podesi broj]  
Prijavi se za saradnju  
Prijaviš se, ja pogledam tvoj profil, pa ti pisano šaljem predlog i cenu. Bez obaveznog poziva.

### 10. Pet stepenika

Jedan kupac, pet stepenika  
Prvi proizvod nije kraj, nego početak. Svaki sledeći stepenik čeka onoga ko je prethodni već prošao.  
Besplatno  
Objave i nedeljno pismo. Ljudi vide da znaš o čemu pričaš.  
Prvi proizvod  
Mali i jasan. Rešava jedan problem i od pratioca pravi kupca.  
Dodatak  
Ono što kupcu treba odmah posle: šabloni, primeri, alat.  
Program  
Grupa ili kurs, za one koji hoće ceo put uz tebe.  
Rad sa tobom  
Najskuplje i samo za malo njih, jer je tvoje vreme ograničeno.

### 11. Dvanaest nedelja

Dvanaest nedelja, šest faza  
Faze se preklapaju. Dok ti snimaš lekcije, ja već gradim stranice.  
Istraživanje  
Šta tvoji ljudi traže i šta bi platili  
1–2  
Ponuda  
Obećanje, cena i redosled stepenika  
2–3  
Proizvod  
Ja pišem i montiram, ti snimaš  
3–7  
Prodajni put  
Stranice, plaćanje, mejlovi, merenje  
5–9  
Sledeća kupovina  
Šta kupac dobija posle prve  
8–10  
Lansiranje  
Plan, objave i analiza prvih rezultata  
10–12

### 12. Vidim svaki korak

Vidim svaki korak, od objave do uplate  
Većina pogađa zašto prodaja ne ide. Ja merim. Brojim koliko ljudi stigne do svakog koraka, pa tačno znam gde odustaju i šta se popravlja prvo. Brat i ja za to pravimo i svoj softver.  
Objava  
Koja dovodi ljude, a koja samo preglede  
100  
klikne na link  
Stranica  
Ko ostane da čita i gde ode  
58  
pročita ponudu  
Prijava ili korpa  
Ko krene, pa stane  
12  
krene. Ovo popravljam prvo.  
Uplata  
Šta se prodaje i odakle je kupac došao  
7  
kupi  
Sledeća kupovina  
Ko se vrati i kada  
3  
kupi ponovo  
Primer na 100 ljudi, da vidiš kako čitam put. Ovo nisu podaci klijenta.

### 13. Ko sam ja

Jedno znanje, prodato na pet načina.  
Ja sam Nikola. Počeo sam tako što sam vodio rast jednoj vokalnoj trenerici. Završio sam prodajući isto njeno znanje kao kurs, časove, mini kurseve, radionice i nagradne igre.  
Tada mi je kliknulo. Znanje je jedno, a posao je napraviti put do njega.  
Danas vodim Kliker Systems. Smišljam ponudu, gradim prodaju i s tobom pričam lično ja.

### 14. Kome ne mogu da pomognem

Kome ne mogu da pomognem  
Ko traži garanciju zarade  
Ko neće da stane pred kameru  
Ko traži nekog da mu vodi mreže  
Ko živi od sponzora i ne želi svoj proizvod

### 15. Pitaju me često

Pitaju me često

- **Nemam proizvod. Može li ipak?** Može. Važno je da imaš znanje koje ljudi traže i publiku koja ti veruje. Proizvod pravim tek kad proverim da li ga neko traži.
- **Koliko košta saradnja?** Zavisi od toga šta već imaš. Cenu i uslove dobijaš pisano, posle prijave, pre nego što se na bilo šta obavežeš.
- **Da li moram na poziv?** Ne moraš. Popuniš prijavu, ja pogledam tvoj profil i odgovorim ti pisano.
- **Vodiš li i reklame?** Reklame nisu deo ovih 12 nedelja. Prvo pravim put koji prodaje publici koju već imaš.
- **Šta ako mi trening ne legne?** Javi mi se u roku od 7 dana od kupovine i vraćam ti novac.

Imaš drugo pitanje? Piši mi na office@kliker.systems

### 16. Kraj

Kliker je stao. Ti si na potezu.  
Hoću da krenem sam  
Prijavi se za saradnju

### 17. Futer

Nisi još siguran? Pišem ti utorkom.  
Jedno pismo nedeljno o tome kako se od znanja prave pare. Prvi ćeš saznati i kad trening krene.  
Tvoj mejl  
Piši mi  
Nikola Mirković  
© 2026 Kliker Systems LLC  
Politika privatnosti  
Uslovi korišćenja  
Kliker Systems  
Nazad na vrh

### Preporuka ispod kartica

| Stanje | Računar i tablet | Telefon |
|---|---|---|
| Zaključano, bez izbora | Izaberi jednu karticu da nastaviš. | isto |
| Otključano, bez izbora | Kad izabereš, reći ću ti kojim putem da kreneš. | isto |
| Kartica 1 | Skreni levo. Publika dolazi brže kad se zna šta nudiš, zato prvo složi jednu ponudu. | Kreni sam. Publika dolazi brže kad se zna šta nudiš, zato prvo složi jednu ponudu. |
| Kartica 2, pre odgovora | Još samo ovo, pa ti kažem kojim putem. | isto |
| Kartica 2, više od 20.000 | Skreni desno. Dovoljno ljudi već čeka da im nešto ponudiš, pa ti pravim ceo put odjednom. | Radimo zajedno. Dovoljno ljudi već čeka da im nešto ponudiš, pa ti pravim ceo put odjednom. |
| Kartica 2, do 20.000 | Skreni levo. Pitaj svoje ljude šta ih muči i napravi im prvu malu ponudu. | Kreni sam. Pitaj svoje ljude šta ih muči i napravi im prvu malu ponudu. |
| Kartica 3 | Skreni desno. Prvo ću naći zašto proizvod stoji, pa tek onda praviti stranicu i mejlove. | Radimo zajedno. Prvo ću naći zašto proizvod stoji, pa tek onda praviti stranicu i mejlove. |
| Kartica 4 | Skreni desno. Treba ti put kojim ljudi kupuju i kad nisi pored telefona. | Radimo zajedno. Treba ti put kojim ljudi kupuju i kad nisi pored telefona. |

### Opisi slika (alt)

| Slika | Opis |
|---|---|
| `prvi-ekran-kugla-planina` | Gravura: čovek na steni gleda u ogroman stakleni kliker koji lebdi iznad planina |
| `covek-telefon` | Gravura: čovek u mračnoj sobi drži telefon iz kog klikeri odlaze u tamu |
| `bunar-klikeri` | Gravura: klikeri propadaju kroz rupe u daskama u bunar bez dna |
| `mikrofon` | Gravura: mikrofon iz kog se šire krugovi zvuka |
| `kofer` | Gravura: stari kofer na planinskom putu iz kog izlazi zvezdano nebo |
| `sake-biljka` | Gravura: dve šake drže mladu biljku koja svetli |
| `kartica-1-fioka` | Gravura: zatvorena fioka u kojoj svetli kliker |
| `kartica-2-postolje` | Gravura: gomila ljudi stoji oko praznog postolja |
| `kartica-3-izlog` | Gravura: osvetljen izlog sa klikerom u praznoj ulici |
| `kartica-4-ruka` | Gravura: ruka drži klikere na koncima |
| `raskrsnica-suma` | Gravura: šumska staza se račva, levo uska staza, desno kameni most, a na račvanju svetli kliker |
| `masina-merenje` | Gravura: mašina od mesinga i stakla kroz koju prolaze klikeri, a čovek ih posmatra lupom |
| `nikola-portret` | Nikola Mirković, portret u stilu gravure |
| `vrata-lanci` | Gravura: teška vrata zaključana lancima i katancem, a kliker stoji na stepeniku ispred |
| `dvoja-vrata-kraj` | Gravura: kliker miruje na kamenom podu ispred dvoja otvorena vrata iz kojih izlazi svetlo |
| `koverta-sveca` | Gravura: koverta zapečaćena klikerom pored sveće, mastila i pera |

### Spoljni linkovi

- https://www.kliker.systems
- mailto:office@kliker.systems
- https://www.instagram.com/klikersystems/
- https://www.youtube.com/@kliker.systems
- https://www.linkedin.com/company/klikersystems
- https://wa.me/381695834156
- https://www.kliker.systems/terms-and-conditions
