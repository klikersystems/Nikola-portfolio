'use client'

import { useEffect, useRef } from 'react'
import { meni, meniPismo, opste } from '@/content/pocetna'
import { IkonaMeni, IkonaZatvori } from './ikone'
import { Dugme } from './osnovno'

const ID_MENIJA = 'meni'
const dijalog = () => document.getElementById(ID_MENIJA) as HTMLDialogElement | null
const okruglo = '-mr-3 size-12 items-center justify-center'

export function MeniDugme() {
  return (
    <button
      type="button"
      aria-label="Otvori meni"
      aria-haspopup="dialog"
      onClick={() => dijalog()?.showModal()}
      className={`hidden tel:flex ${okruglo}`}
    >
      <IkonaMeni />
    </button>
  )
}

/** Meni preko celog ekrana. <dialog> sam drži fokus unutra i zatvara se na Escape. */
export function Meni() {
  const zatvori = () => dijalog()?.close()
  return (
    <dialog
      id={ID_MENIJA}
      aria-label="Meni"
      className="h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-crna px-6 pt-3.5 pb-8 text-bela open:flex"
    >
      <div className="flex items-center justify-between">
        <span className="font-serif text-23">{opste.ime}</span>
        <button type="button" aria-label="Zatvori meni" onClick={zatvori} className={`flex ${okruglo}`}>
          <IkonaZatvori />
        </button>
      </div>
      <nav aria-label="Meni" className="mt-9 flex flex-col border-b border-siva-33 font-serif text-[35px] leading-[1.2]">
        {[...meni, meniPismo].map((l) => (
          <a key={l.href} href={l.href} onClick={zatvori} className="border-t border-siva-33 py-3.25">
            {l.naziv}
          </a>
        ))}
      </nav>
      <Dugme mesto="meni" href="#prijava" onClick={zatvori} className="mt-8 w-full">
        {opste.prijaviSeZaSaradnju}
      </Dugme>
    </dialog>
  )
}

/** Gornja traka: spusti se kad posetilac krene nagore, a prešao je 900px. */
export function Traka() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let pre = window.scrollY
    const naSkrol = () => {
      const y = window.scrollY
      const traka = ref.current
      if (!traka) return
      if (y <= 900 || y > pre + 1) traka.dataset.vidi = '0'
      else if (y < pre - 1) traka.dataset.vidi = '1'
      pre = y
    }
    window.addEventListener('scroll', naSkrol, { passive: true })
    return () => window.removeEventListener('scroll', naSkrol)
  }, [])

  return (
    <div ref={ref} className="traka fixed inset-x-0 top-0 z-6 border-b border-siva-33 bg-crna">
      <div className="sadrzaj flex items-center justify-between gap-7 py-2.5 leading-11 tel:gap-3 tel:py-1.5">
        <a href="#vrh" className="font-serif text-21 whitespace-nowrap">
          {opste.ime}
        </a>
        <nav aria-label="Brza navigacija" className="flex items-center gap-7 whitespace-nowrap tel:gap-3.5">
          {meni.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="tel:hidden">
              {l.naziv}
            </a>
          ))}
          <Dugme mesto="traka" href="#prijava" className="min-h-11.5! px-5! text-17!">
            {opste.prijaviSe}
          </Dugme>
          <MeniDugme />
        </nav>
      </div>
    </div>
  )
}
