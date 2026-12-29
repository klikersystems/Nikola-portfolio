'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { gdeSiTi } from '@/content/pocetna'
import { izmeri } from '@/lib/merenje'
import { bezKretanja, doElementa } from '@/lib/kretanje'
import { jeZakljucano, promeniPut, skiniSaStrane, strana, upisiNaStranu, type Kartica } from '@/lib/put'
import { usePut } from '@/lib/use-put'
import { Dugme } from '../osnovno'
import { poskoci } from './poskoci'

gsap.registerPlugin(useGSAP)

const tekst = gdeSiTi.preporuka
// Na serveru useLayoutEffect ne postoji, a ovde mora pre crtanja.
const usePreCrtanja = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function Kartice() {
  const izbor = usePut()
  const { kartica, preko20, otvoreno } = izbor
  const smer = strana(izbor)
  const preporuka = useRef<HTMLDivElement>(null)
  const { contextSafe } = useGSAP()

  /** Otključava stranu. Put se otvara odozgo nadole, 0,9 sekundi. */
  const otvori = contextSafe((novo: Parameters<typeof promeniPut>[0], kako: 'a' | 'b' | 'oba' | 'link') => {
    const bilo = jeZakljucano()
    promeniPut({ ...novo, otvoreno: true })
    if (bilo) izmeri('put_otvoren', { put: kako })
    if (!bilo || bezKretanja()) return
    gsap.fromTo(
      '.put-otvoren',
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.out', clearProps: 'clipPath' },
    )
  })

  const doPreporuke = (blok: ScrollLogicalPosition) => setTimeout(() => doElementa(preporuka.current, blok), 120)

  const izaberi = (k: Kartica) => {
    izmeri('kartica_izabrana', { kartica: k })
    if (k === 2) {
      promeniPut({ kartica: 2, preko20: null })
      doPreporuke('center')
    } else {
      otvori({ kartica: k, preko20: null }, k === 1 ? 'a' : 'b')
      doPreporuke('start')
    }
  }
  const odgovori = (vise: boolean) => {
    izmeri('velicina_publike', { publika: vise ? 'preko 20.000' : 'do 20.000' })
    otvori({ preko20: vise }, vise ? 'b' : 'a')
    doPreporuke('start')
  }
  const preskoci = () => {
    izmeri('izbor_preskocen')
    otvori({}, 'oba')
    // Dugme na kom je bio fokus nestaje, pa fokus ide na otvoreni put.
    const putEl = document.querySelector<HTMLElement>('.put-otvoren')
    putEl?.setAttribute('tabindex', '-1')
    putEl?.focus({ preventScroll: true })
    setTimeout(() => doElementa(putEl), 120)
  }

  usePreCrtanja(() => {
    upisiNaStranu()
    return skiniSaStrane
  }, [])

  useEffect(() => {
    // Svako se meri jednom: kartice na pola, ponuda kad se vidi trećina.
    const vidi = new IntersectionObserver(
      (e) => {
        for (const { isIntersecting, target, intersectionRatio } of e) {
          const ponuda = target.tagName === 'ARTICLE'
          if (!isIntersecting || intersectionRatio < (ponuda ? 0.3 : 0.5)) continue
          vidi.unobserve(target)
          if (ponuda) izmeri('ponuda_vidjena', { ponuda: target.id === 'sam' ? 'sam' : 'zajedno' })
          else izmeri('kartice_vidjene')
        }
      },
      { threshold: [0.3, 0.5] },
    )
    document.querySelectorAll('#put article, #put [data-kartice]').forEach((el) => vidi.observe(el))
    return () => vidi.disconnect()
  }, [])

  useEffect(() => {
    // Link ka delu koji još nije otvoren prvo otvara stranu, pa vodi do njega.
    const naKlik = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !jeZakljucano()) return
      const href = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')
      const el = href && href.length > 1 ? document.getElementById(href.slice(1)) : null
      if (!el || el.getClientRects().length) return
      e.preventDefault()
      otvori({}, 'link')
      history.pushState(null, '', href)
      setTimeout(() => el.scrollIntoView(), 80)
    }
    // Pokušaj da se skroluje dalje od dna zaključane strane.
    const naDnu = () => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
    let dodir = 0
    const naTocak = (e: WheelEvent) => {
      if (e.deltaY > 0 && jeZakljucano() && naDnu()) poskoci()
    }
    const naDodir = (e: TouchEvent) => {
      dodir = e.touches[0].clientY
    }
    const naPovlacenje = (e: TouchEvent) => {
      if (e.touches[0].clientY < dodir && jeZakljucano() && naDnu()) poskoci()
    }
    window.addEventListener('click', naKlik, true)
    window.addEventListener('wheel', naTocak, { passive: true })
    window.addEventListener('touchstart', naDodir, { passive: true })
    window.addEventListener('touchmove', naPovlacenje, { passive: true })
    return () => {
      window.removeEventListener('click', naKlik, true)
      window.removeEventListener('wheel', naTocak)
      window.removeEventListener('touchstart', naDodir)
      window.removeEventListener('touchmove', naPovlacenje)
    }
  }, [otvori])

  const recenica =
    kartica === null
      ? otvoreno
        ? tekst.otkljucano
        : tekst.zakljucano
      : kartica === 2
        ? preko20 === null
          ? tekst.josPitanje
          : preko20
            ? tekst.kartica2preko20
            : tekst.kartica2do20
        : tekst[`kartica${kartica}`]

  return (
    <>
      <div
        role="group"
        data-kartice
        aria-label="Izaberi gde si sada"
        className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4"
      >
        {gdeSiTi.kartice.map((k, i) => {
          const broj = (i + 1) as Kartica
          const izabrana = kartica === broj
          return (
            <button
              key={k.naslov}
              type="button"
              data-kartica={broj}
              aria-pressed={izabrana}
              onClick={() => izaberi(broj)}
              className={`group flex flex-col overflow-hidden border bg-crna text-left transition-[opacity,border-color] duration-[.4s,.3s] hover:border-bela tel:grid tel:grid-cols-[112px_minmax(0,1fr)] tel:items-center tel:gap-x-4 tel:pr-4 ${izabrana ? 'border-bela' : 'border-siva-4a'} ${kartica && !izabrana ? 'opacity-55' : ''}`}
            >
              <Image
                src={k.slika.src}
                alt={k.slika.alt}
                quality={85}
                sizes="(max-width: 760px) 240px, (max-width: 1040px) 45vw, 320px"
                className="aspect-4/3 w-full object-cover transition-transform duration-800 ease-meko group-hover:scale-104 tel:row-span-4 tel:aspect-auto tel:h-full tel:min-h-39.5"
              />
              <span className="block px-5.5 pt-5 font-serif text-27 leading-[1.18] tracking-[-.01em] text-balance tel:px-0 tel:pt-4 tel:text-23">
                {k.naslov}
              </span>
              <span className="block px-5.5 pt-3 text-17 text-siva-c8 tel:px-0 tel:pt-1.75 tel:text-16">{k.opis}</span>
              <span className="mt-auto block px-5.5 pt-4.5 text-16 text-siva-a8 tel:mt-0 tel:px-0 tel:pt-1.75 tel:pb-4 tel:text-15">
                {k.primer}
              </span>
              <span
                className={`mx-5.5 mt-4.5 mb-5.5 flex min-h-12 items-center justify-center border border-bela tel:mx-0 tel:mt-0 tel:mb-4 ${izabrana ? 'bg-crna text-bela' : 'bg-bela text-crna'}`}
              >
                {izabrana ? gdeSiTi.izabrano : gdeSiTi.izaberi}
              </span>
            </button>
          )
        })}
      </div>

      <div ref={preporuka} className="preporuka min-h-57.5 pt-10 tel:min-h-0">
        {kartica === 2 && (
          <div role="group" aria-label={gdeSiTi.pitanje} className="mb-7 flex flex-wrap items-center gap-x-4.5 gap-y-3">
            <span className="text-siva-c8 tel:basis-full">{gdeSiTi.pitanje}</span>
            {[false, true].map((vise) => (
              <button
                key={String(vise)}
                type="button"
                aria-pressed={preko20 === vise}
                onClick={() => odgovori(vise)}
                className={`min-h-13 border px-5 tel:flex-1 tel:px-2 ${preko20 === vise ? 'border-bela bg-bela text-crna' : 'border-siva-7a bg-crna'}`}
              >
                {vise ? gdeSiTi.preko20 : gdeSiTi.do20}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
          <p aria-live="polite" className="max-w-[25em] font-serif text-preporuka leading-[1.3]">
            {smer !== 'n' && (
              <>
                <span className="ispod:hidden">{tekst.smer[smer].pored} </span>
                <span className="hidden ispod:inline">{tekst.smer[smer].ispod} </span>
              </>
            )}
            {recenica}
          </p>
          {!otvoreno && (
            <button
              type="button"
              onClick={preskoci}
              className="min-h-11 text-siva-c8 underline decoration-1 underline-offset-6"
            >
              {gdeSiTi.nisamSiguran}
            </button>
          )}
        </div>
        {smer !== 'n' && (
          <Dugme mesto="preporuka" href={smer === 'b' ? '#prijava' : '#sam'} className="mt-5.5 hidden! tel:w-full ispod:inline-flex!">
            {gdeSiTi.mojPut}
          </Dugme>
        )}
      </div>
    </>
  )
}
