import gsap from 'gsap'
import { jeZakljucano, NAJVISI_PROZOR } from '@/lib/put'

// Motor klikera. Kliker ne putuje niz stranu: padne na prvi krug u spisku, skače sa kruga
// na krug kako posetilac skroluje i tu ostane. Kad dođe sledeći spisak, pojavi se na njemu.
// Spisak čine tačke [data-g="ime"], a red koji se pali je najbliži [data-row].

type Tacka = { x: number; y: number; el: HTMLElement; red: HTMLElement | null }
type Recenica = { el: HTMLElement; y: number }
type Potez =
  | { vrsta: 'pada'; na: number; pocetak: number }
  | { vrsta: 'skace'; od: number; na: number; pocetak: number; traje: number; visina: number }
  | { vrsta: 'stoji'; na: number; pocetak: number }
  | { vrsta: 'nestaje'; x: number; y: number; pocetak: number }

const PAD = 420
const NESTAJANJE = 180
const VISINA_PADA = 110

export class MotorKlikera {
  private grupe: Tacka[][] = []
  private recenice: Recenica[] = []
  /** Spisak na kom je kliker, -1 dok nije ni na jednom. */
  private grupa = -1
  private potez: Potez | null = null
  private x = 0
  private y = 0
  private ugao = 0
  private prikazano = ''
  private obojeno = ''

  private visinaStrane = 0
  private trebaMeriti = true
  private dno = false
  private mirno = window.matchMedia('(prefers-reduced-motion: reduce)')
  private ciscenje: (() => void)[] = []

  constructor(
    private koren: HTMLElement,
    private kliker: HTMLElement,
    /** Zove se kad posetilac stigne do dna zaključane strane. */
    private naDnu: () => void,
  ) {}

  kreni() {
    const izmeri = () => {
      this.trebaMeriti = true
    }
    const velicina = new ResizeObserver(izmeri)
    velicina.observe(this.koren)
    // Izbor puta menja raspored ponuda i kad visina strane ostane ista.
    const izbor = new MutationObserver(izmeri)
    izbor.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-put'] })
    window.addEventListener('resize', izmeri)
    void document.fonts?.ready.then(izmeri)
    gsap.ticker.add(this.kadar)
    this.ciscenje = [
      () => velicina.disconnect(),
      () => izbor.disconnect(),
      () => window.removeEventListener('resize', izmeri),
      () => gsap.ticker.remove(this.kadar),
    ]
  }

  stani() {
    this.ciscenje.forEach((f) => f())
  }

  private izmeri() {
    this.trebaMeriti = false
    const R = this.koren.getBoundingClientRect()
    const poluprecnik = this.kliker.offsetWidth / 2
    const poImenu = new Map<string, Tacka[]>()
    this.visinaStrane = R.height
    this.koren.querySelectorAll<HTMLElement>('[data-g]').forEach((el) => {
      if (!el.getClientRects().length) return
      const r = el.getBoundingClientRect()
      const ime = el.dataset.g!
      const tacke = poImenu.get(ime) ?? []
      tacke.push({
        x: r.left - R.left + r.width / 2,
        y: r.top - R.top + (el.dataset.top ? 1 - poluprecnik : r.height / 2),
        el,
        red: el.closest<HTMLElement>('[data-row]'),
      })
      poImenu.set(ime, tacke)
    })
    // Spisak se pamti po prvoj tački, jer otvaranje strane dodaje nove spiskove.
    const stara = this.grupe[this.grupa]?.[0]?.el
    this.grupe = [...poImenu.values()]
    this.grupa = stara ? this.grupe.findIndex((g) => g[0].el === stara) : -1
    if (this.grupa < 0) this.potez = null
    this.recenice = [...this.koren.querySelectorAll<HTMLElement>('[data-lit]')].map((el) => {
      el.style.transition = 'opacity .5s'
      return { el, y: el.getBoundingClientRect().top - R.top }
    })
    this.prikazano = ''
    this.obojeno = ''
  }

  /** Kliker je sleteo: pločica se ulegne, a krug pusti talas. */
  private udari({ el }: Tacka) {
    if (el.classList.contains('plocica')) {
      gsap.fromTo(
        el,
        { y: 0, scaleY: 1 },
        {
          keyframes: { y: [0, 9, -4, 0], scaleY: [1, 0.86, 1, 1], easeEach: 'none' },
          duration: 0.42,
          ease: 'power1.out',
          overwrite: true,
          clearProps: 'transform',
        },
      )
    } else {
      gsap.fromTo(
        el,
        { boxShadow: '0 0 0 0px rgba(255,255,255,0.75)' },
        {
          boxShadow: '0 0 0 26px rgba(255,255,255,0)',
          duration: 0.65,
          ease: 'power1.out',
          overwrite: true,
          clearProps: 'boxShadow',
        },
      )
    }
  }

  /** Pali redove do date tačke u datom spisku i rečenice iznad date visine. */
  private oboji(grupa: number, tacka: number, visina: number) {
    const upaljene = this.recenice.filter((r) => r.y < visina).length
    const kljuc = `${grupa}|${tacka}|${upaljene}`
    if (kljuc === this.obojeno) return
    this.obojeno = kljuc
    this.grupe.forEach((g, i) =>
      g.forEach((p, j) => p.red?.classList.toggle('ceka', i > grupa || (i === grupa && j > tacka))),
    )
    this.recenice.forEach((r) => {
      r.el.style.opacity = r.y < visina ? '1' : '0.3'
    })
  }

  /** Spisak do kog je posetilac stigao i poslednja tačka u njemu iznad date visine. */
  private cilj(visina: number): [number, number] {
    for (let i = this.grupe.length - 1; i >= 0; i--) {
      const j = this.grupe[i].findLastIndex((p) => p.y <= visina)
      if (j >= 0) return [i, j]
    }
    return [-1, -1]
  }

  private kadar = () => {
    const sada = performance.now()
    const vh = window.innerHeight
    const top = this.koren.getBoundingClientRect().top
    const p = this.potez

    // Merenje čeka da se skok i odskok završe, da se pločica ne bi merila dok je ulegnuta.
    if (this.trebaMeriti && (!p || (p.vrsta === 'stoji' && sada - p.pocetak > 700))) this.izmeri()

    const dno = jeZakljucano() && top + this.visinaStrane <= vh + 4
    if (dno && !this.dno) this.naDnu()
    this.dno = dno

    if (this.mirno.matches || vh > NAJVISI_PROZOR) {
      this.kliker.style.opacity = '0'
      this.grupa = -1
      this.potez = null
      return this.oboji(this.grupe.length, 0, Infinity)
    }

    // Red se pali kad pređe 60% prozora. Pri samom dnu strane se pali sve što je ostalo.
    const doDna = this.visinaStrane + top - vh
    const visina = -top + vh * (0.6 + 0.4 * Math.max(0, 1 - doDna / 200))
    const [grupa, tacka] = this.cilj(visina)
    this.pomeri(grupa, tacka, sada)

    // Dok kliker pada ili skače, red na koji ide još nije upaljen.
    const n = this.potez
    const upaljeno =
      n?.vrsta === 'stoji' ? n.na : n?.vrsta === 'skace' ? Math.min(n.od, n.na) : n?.vrsta === 'pada' ? n.na - 1 : -1
    this.oboji(this.grupa < 0 ? grupa : this.grupa, this.grupa < 0 ? -1 : upaljeno, visina + 30)
    this.nacrtaj(sada)
  }

  private pomeri(grupa: number, tacka: number, sada: number) {
    const p = this.potez
    if (p?.vrsta === 'nestaje') {
      if (sada - p.pocetak < NESTAJANJE) return
      this.potez = null
    }
    if (grupa !== this.grupa) {
      if (this.potez) {
        this.potez = { vrsta: 'nestaje', x: this.x, y: this.y, pocetak: sada }
        this.grupa = -1
      } else {
        this.grupa = grupa
        this.potez = grupa < 0 ? null : { vrsta: 'pada', na: tacka, pocetak: sada }
      }
      return
    }
    if (!p || grupa < 0) return
    const T = this.grupe[grupa]
    if (p.vrsta === 'pada' && sada - p.pocetak >= PAD) {
      this.potez = { vrsta: 'stoji', na: p.na, pocetak: sada }
      this.udari(T[p.na])
    } else if (p.vrsta === 'skace' && sada - p.pocetak >= p.traje) {
      this.potez = { vrsta: 'stoji', na: p.na, pocetak: sada }
      this.udari(T[p.na])
    } else if (p.vrsta === 'stoji' && tacka !== p.na) {
      const na = p.na + Math.sign(tacka - p.na)
      const a = T[p.na]
      const b = T[na]
      const kasni = Math.abs(tacka - p.na) > 2
      const dalek = Math.abs(b.x - a.x) > 200
      this.potez = {
        vrsta: 'skace',
        od: p.na,
        na,
        pocetak: sada,
        traje: dalek ? (kasni ? 360 : 680) : kasni ? 170 : 430,
        visina: (dalek ? 70 : 30) + Math.abs(b.y - a.y) * 0.16,
      }
    }
  }

  private nacrtaj(sada: number) {
    const p = this.potez
    if (!p) {
      if (this.prikazano !== 'nema') this.kliker.style.opacity = '0'
      this.prikazano = 'nema'
      return
    }
    const T = this.grupe[this.grupa]
    const proslo = sada - p.pocetak
    let { x, y } = this
    let sirina = 1
    let vidljivost = 1
    if (p.vrsta === 'nestaje') {
      vidljivost = Math.max(0, 1 - proslo / NESTAJANJE)
    } else if (p.vrsta === 'pada') {
      const t = Math.min(1, proslo / PAD)
      x = T[p.na].x
      y = T[p.na].y - VISINA_PADA * (1 - t * t)
      vidljivost = Math.min(1, t * 2.5)
    } else if (p.vrsta === 'skace') {
      const t = Math.min(1, proslo / p.traje)
      const a = T[p.od]
      const b = T[p.na]
      x = a.x + (b.x - a.x) * t
      y = a.y + (b.y - a.y) * t - p.visina * 4 * t * (1 - t)
      this.ugao += Math.hypot(x - this.x, y - this.y) * 2.2 * (p.na < p.od ? -1 : 1)
    } else {
      x = T[p.na].x
      y = T[p.na].y
      if (proslo < 700) {
        y -= 15 * Math.exp(-proslo / 170) * Math.abs(Math.sin(proslo / 85))
        sirina = 1 + 0.2 * Math.exp(-proslo / 60)
      }
    }
    this.x = x
    this.y = y
    const izgled = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sirina.toFixed(3)},${(2 - sirina).toFixed(3)}) rotate(${this.ugao.toFixed(1)}deg)`
    const kljuc = izgled + vidljivost.toFixed(2)
    if (kljuc === this.prikazano) return
    this.prikazano = kljuc
    this.kliker.style.opacity = vidljivost.toFixed(2)
    this.kliker.style.transform = izgled
  }
}
