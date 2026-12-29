# Počni ovde

## 1. Pokretanje

1. Raspakuj ceo folder `nikolamirkovic-sajt` na računar.
2. Otvori Claude Code u tom folderu.
3. Kopiraj poruku ispod i pošalji je.

## 2. Prva poruka za Claude Code

```
Pravimo nikolamirkovic.com. Dizajn je gotov i odobren, tvoj posao je da
napraviš isti takav sajt kao pravi Next.js projekat.

Pročitaj redom: CLAUDE.md, SPECIFIKACIJA.md celu, zatim referenca/index.html
i pregledaj referenca/snimci. Otvori referencu u pregledaču (pokreni lokalni
server u ovom folderu) i prođi je na 1440 i 390px: skroluj polako, izaberi
svaku karticu, otvori meni.

Sajt pravi u ovom folderu. Folder referenca ostaje samo kao uzor i ne ide na
sajt. Slike iz foldera slike prebaci u projekat.

Radi po fazama iz POCNI-OVDE.md. Sada uradi samo FAZU 1. Pre koda mi u
najviše 15 redova napiši plan i sve što ti je u specifikaciji nejasno ili
protivrečno. Ako nema ničega što te blokira, odmah nastavi.

Na kraju faze uporedi svoj sajt sa snimcima iz reference, sekciju po sekciju,
na 390, 820 i 1440px, popravi razlike i napiši izveštaj po obrascu.
```

Sledeće faze pokrećeš porukom: `Uradi FAZU 2 iz POCNI-OVDE.md. Ovo su odgovori na tvoja pitanja: ...`

## 3. Faze

### FAZA 1, prvi dan: isti sajt
- Projekat, tema (boje, pisma, razmaci), `content/` i `podesavanja.ts`
- Svih 17 sekcija po snimcima, za telefon, tablet i računar
- Izbor puta i zaustavljanje kod kartica (5.1), kliker (5.2), traka, meni, tajmer, pitanja (5.3)
- Politika privatnosti
- **Gotovo kad:** snimci se slažu, svi načini otključavanja rade, nema vodoravnog skrolovanja

### FAZA 2, drugi dan: povezivanje
- `/prijava`, `/prijava/hvala`, pismo sa potvrdom adrese, tri mejla, Resend (poglavlje 6)
- Merenje, poreklo posete, pristanak (poglavlje 7)
- VSL koji se učitava na klik
- Probna objava na Vercelu, zaključana za Google
- **Gotovo kad:** probna prijava i probno pismo prođu do kraja, i događaji se vide u Analytics DebugView

### FAZA 3, treći dan: brzina, Google, objava
- Brzina, pristupačnost, SEO, slika za deljenje (poglavlje 8)
- `/video/[slug]`, `/blog/[slug]`, `/yt/[slug]` sa po jednim primerom koji nije javan
- Provera iz poglavlja 9: ništa nepotvrđeno se ne prikazuje
- Cela lista iz poglavlja 10
- Domen i objava, tek kad Nikola kaže „da“

## 4. Obrazac izveštaja

Ovo Nikola kopira i šalje nazad u razgovor gde je sajt dizajniran.

```
FAZA: 
URAĐENO: (najviše 8 stavki)
ODSTUPANJA OD REFERENCE: (šta i zašto)
PROVERENO: (šta je pokrenuto i sa kojim rezultatom, uz Lighthouse brojeve)
NE RADI / NEPROVERENO: 
TREBA MI OD NIKOLE: 
PITANJA: 
PROBNI LINK: 
```

U izveštaj ne idu API ključevi, lozinke ni sadržaj `.env.local`.

## 5. Šta Nikola sprema

**Pre druge faze (bez ovoga staje posao):**
- [ ] Nalog na Vercelu i GitHub-u
- [ ] Nalog na Resend-u i pristup DNS podešavanjima domena nikolamirkovic.com
- [ ] Adresa na koju stižu prijave
- [ ] Google Analytics 4 i Search Console za ovaj domen
- [ ] Za koliko dana odgovaraš na prijavu

**Pre objave:**
- [ ] Brojke za Jelenu, Ivanu i Danicu, i njihova dozvola za ime i rezultat
- [ ] 467 $: da li je to stvarna redovna cena?
- [ ] Rok za cenu od 17 $ i pravi broj slobodnih mesta
- [ ] Da li važi povraćaj novca u roku od 7 dana?
- [ ] Pregled politike privatnosti kod pravnika

**Može i posle objave:**
- [ ] VSL, video izjave, slike poruka, logotipi (najbolje SVG, beli), bedževi
- [ ] Naplata za trening. Do tada dugme skuplja listu čekanja
