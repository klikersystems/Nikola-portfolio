import gsap from 'gsap'
import { jeZakljucano, NAJVISI_PROZOR, type Strana } from '@/lib/put'

// Motor klikera, prenet iz reference sa istim brojevima (specifikacija 5.2).
// Kliker ide po nevidljivim tačkama [data-pt], odozgo nadole. Putanja se nikad ne crta.

type Tacka = { x: number; y: number; el: HTMLElement; grupa: string | null; red: HTMLElement | null }
type Rupa = { x: number; y: number; r: number }
type Skok = { od: number; do: number; pocetak: number; traje: number; visina: number }
type Krug = { el: HTMLElement; y: number; strana: string | null }
type Recenica = { el: HTMLElement; y: number }

export class MotorKlikera {
  private tacke: Tacka[] | null = null
  private rupe: Rupa[] = []
  private krugovi: Krug[] = []
  private recenice: Recenica[] = []

  /** Visina na kojoj je kliker, null pre prvog kadra. */
  private visina: number | null = null
  /** Tačka na kojoj kliker stoji, ako stoji. */
  private na: number | null = null
  private skok: Skok | null = null
  private sleteo = -Infinity
  private pojavljen = 0
  private prosliX: number | null = null
  private prosliY: number | null = null
  private ugao = 0
  private prikazano: string | null = null

  private visinaStrane = 0
  private trebaMeriti = true
  private dno = false
  private mirno = window.matchMedia('(prefers-reduced-motion: reduce)')
  private ciscenje: (() => void)[] = []

  constructor(
    private koren: HTMLElement,
    private kliker: HTMLElement,
    private krajnji: HTMLElement | null,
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

  private strana(): Strana {
    return (document.documentElement.dataset.put as Strana | undefined) ?? 'n'
  }

  private izmeri() {
    this.trebaMeriti = false
    const R = this.koren.getBoundingClientRect()
    const W = R.width
    const strana = this.strana()
    const rupe: Rupa[] = []
    const T: Tacka[] = []
    this.visinaStrane = R.height
    const margina = Math.max(12, (Math.max(0, (W - 1376) / 2) + Math.min(72, Math.max(24, W * 0.05))) / 2)
    const poluprecnik = this.kliker.offsetWidth / 2

    this.koren.querySelectorAll<HTMLElement>('[data-pt]').forEach((el) => {
      const { pt, side, top, hole, g } = el.dataset
      if ((side && side !== strana) || !el.getClientRects().length) return
      const r = el.getBoundingClientRect()
      const x = pt === 'l' ? margina : pt === 'r' ? W - margina : r.left - R.left + r.width / 2
      const y = r.top - R.top + (top ? 1 - poluprecnik : r.height / 2)
      if (hole) {
        const visinaSlike = el.parentElement?.offsetHeight ?? 0
        rupe.push({ x, y, r: Number(hole) * W * Math.max(1, visinaSlike / (W * 0.4287)) })
      }
      if (!T.length || y > T[T.length - 1].y + 2) {
        T.push({ x, y, el, grupa: g ?? null, red: el.closest<HTMLElement>('[data-row]') })
      }
    })
    if (T.length < 2) return

    this.rupe = rupe
    const stare = this.tacke
    const drugacije =
      !stare ||
      stare.length !== T.length ||
      stare.some((q, i) => q.el !== T[i].el || Math.abs(q.x - T[i].x) + Math.abs(q.y - T[i].y) > 2)
    if (drugacije) {
      this.tacke = T
      this.na = null
      this.skok = null
    }
    this.prikazano = null
    this.krugovi = [...this.koren.querySelectorAll<HTMLElement>('.krug:not(.krug-pun)')].map((el) => ({
      el,
      y: el.getBoundingClientRect().top - R.top + 13,
      strana: el.dataset.side ?? null,
    }))
    this.recenice = [...this.koren.querySelectorAll<HTMLElement>('[data-lit]')].map((el) => ({
      el,
      y: el.getBoundingClientRect().top - R.top,
    }))
  }

  private skoci(T: Tacka[], i: number, j: number, kasni: number, sada: number) {
    const a = T[i]
    const b = T[j]
    const dalek = Math.abs(b.x - a.x) > 200
    this.skok = {
      od: i,
      do: j,
      pocetak: sada,
      traje: dalek ? (kasni > 2 ? 360 : 680) : kasni > 2 ? 170 : 430,
      visina: (dalek ? 70 : 30) + Math.abs(b.y - a.y) * 0.16,
    }
  }

  /** Kliker je sleteo: pločica se ulegne, a krug pusti talas. */
  private udari({ el }: Tacka, sada: number) {
    this.sleteo = sada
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

  /** Pali sve iznad date visine. */
  private oboji(y: number, sveUpaljeno: boolean) {
    const strana = this.strana()
    this.tacke?.forEach((p) => {
      if (p.grupa && p.red) p.red.classList.toggle('ceka', !sveUpaljeno && p.y > y + 1)
    })
    this.krugovi.forEach((k) => {
      k.el.style.background = !sveUpaljeno && k.y < y && (!k.strana || k.strana === strana) ? '#fff' : 'none'
    })
    this.recenice.forEach((r) => {
      r.el.style.transition = 'opacity .5s'
      r.el.style.opacity = sveUpaljeno || r.y < y + 30 ? '1' : '0.3'
    })
  }

  private kadar = () => {
    const sada = performance.now()
    const vh = window.innerHeight
    const top = this.koren.getBoundingClientRect().top

    // Merenje čeka da se skok i odskok završe, da se pločica ne bi merila dok je ulegnuta.
    if (this.trebaMeriti && !this.skok && sada - this.sleteo > 700) this.izmeri()

    const dno = jeZakljucano() && top + this.visinaStrane <= vh + 4
    if (dno && !this.dno) this.naDnu()
    this.dno = dno

    const T = this.tacke
    if (!T) return
    const prva = T[0].y
    const poslednja = T[T.length - 1].y

    if (this.mirno.matches || vh > NAJVISI_PROZOR) {
      if (this.prikazano === 'mirno') return
      this.prikazano = 'mirno'
      this.visina = prva
      this.na = null
      this.skok = null
      this.oboji(prva, true)
      if (this.krajnji) this.krajnji.style.opacity = '1'
      this.kliker.style.transform = `translate(${T[0].x}px,${prva}px)`
      this.kliker.style.opacity = '1'
      return
    }

    // Željena visina: 50% prozora na vrhu strane, 62% na dnu.
    const predjeno = Math.min(1, Math.max(0, -top / Math.max(1, this.visinaStrane - vh)))
    const zeljena = Math.min(poslednja, Math.max(prva, -top < 40 ? prva : -top + vh * (0.5 + 0.12 * predjeno)))

    const istaGrupa = (a: number, b: number) => !!T[a]?.grupa && T[a].grupa === T[b]?.grupa
    const unutra = T.findIndex((p, i) => p.y <= zeljena && istaGrupa(i, i + 1) && zeljena < T[i + 1].y)

    // Preskočeno više od 1,5 ekrana: premesti se i postepeno se pojavi.
    if (this.visina === null || Math.abs(zeljena - this.visina) > vh * 1.5) {
      this.pojavljen = this.visina === null ? 0 : sada
      this.skok = null
      this.na = unutra < 0 ? null : unutra
      this.visina = unutra < 0 ? zeljena : T[unutra].y
    }

    let x: number
    let y: number
    let sirina = 1
    if (this.skok) {
      const s = this.skok
      const a = T[s.od]
      const b = T[s.do]
      const t = Math.min(1, (sada - s.pocetak) / s.traje)
      x = a.x + (b.x - a.x) * t
      y = a.y + (b.y - a.y) * t - s.visina * 4 * t * (1 - t)
      if (t >= 1) {
        this.na = s.do
        this.visina = b.y
        this.skok = null
        this.udari(b, sada)
      }
    } else if (this.na !== null) {
      const i = this.na
      const p = T[i]
      const proslo = sada - this.sleteo
      const kasni = Math.abs((unutra < 0 ? (zeljena > p.y ? T.length : 0) : unutra) - i)
      if (istaGrupa(i, i + 1) && zeljena >= T[i + 1].y) this.skoci(T, i, i + 1, kasni, sada)
      else if (istaGrupa(i, i - 1) && zeljena < p.y - 4) this.skoci(T, i, i - 1, kasni, sada)
      else if (Math.abs(zeljena - p.y) > 6 && !(istaGrupa(i, i + 1) && zeljena > p.y)) this.na = null
      x = p.x
      y = p.y
      if (proslo < 700) {
        y -= 15 * Math.exp(-proslo / 170) * Math.abs(Math.sin(proslo / 85))
        sirina = 1 + 0.2 * Math.exp(-proslo / 60)
      }
    } else {
      // Kotrlja se, ali ne sme da prođe pored grupe po kojoj skače.
      const trenutna = this.visina
      let kapija = -1
      if (zeljena > trenutna) {
        kapija = T.findIndex((p, i) => p.grupa && !istaGrupa(i, i - 1) && p.y > trenutna + 0.01 && p.y <= zeljena)
      } else {
        for (let i = T.length - 1; i >= 0; i--) {
          if (T[i].grupa && !istaGrupa(i, i + 1) && T[i].y < trenutna - 0.01 && T[i].y >= zeljena) {
            kapija = i
            break
          }
        }
      }
      const cilj = kapija < 0 ? zeljena : T[kapija].y
      this.visina = trenutna + (cilj - trenutna) * 0.14
      if (kapija >= 0 && Math.abs(cilj - this.visina) < 3) {
        this.na = kapija
        this.visina = cilj
        this.udari(T[kapija], sada)
      }
      let i = 0
      while (i < T.length - 2 && T[i + 1].y < this.visina) i++
      const a = T[i]
      const b = T[i + 1]
      const u = Math.min(1, Math.max(0, (this.visina - a.y) / (b.y - a.y)))
      x = a.x + (b.x - a.x) * u * u * (3 - 2 * u)
      y = this.visina
    }

    const vidljivost = Math.min(1, (sada - this.pojavljen) / 450)
    const kljuc = `${x.toFixed(1)}|${y.toFixed(1)}|${sirina.toFixed(3)}|${vidljivost.toFixed(2)}`
    if (kljuc === this.prikazano) return
    this.prikazano = kljuc

    const dx = x - (this.prosliX ?? x)
    const dy = y - (this.prosliY ?? y)
    this.prosliX = x
    this.prosliY = y
    if (this.na === null || this.skok) this.ugao += Math.hypot(dx, dy) * 2.2 * (dy + dx * 0.4 < 0 ? -1 : 1)

    this.oboji(this.skok ? Math.min(T[this.skok.od].y, T[this.skok.do].y) : this.visina, false)

    // Na raskrsnici i na kraju se stapa sa klikerom nacrtanim na slici.
    let stapanje = 1
    this.rupe.forEach((h) => {
      const d = Math.hypot(x - h.x, y - h.y)
      stapanje = Math.min(stapanje, Math.max(0, Math.min(1, (d - h.r * 0.7) / (h.r * 0.6))))
    })
    if (this.krajnji) this.krajnji.style.opacity = Math.max(0, 1 - (poslednja - y) / 120).toFixed(2)
    this.kliker.style.opacity = (stapanje * vidljivost).toFixed(2)
    this.kliker.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sirina.toFixed(3)},${(2 - sirina).toFixed(3)}) rotate(${this.ugao.toFixed(1)}deg)`
  }
}
