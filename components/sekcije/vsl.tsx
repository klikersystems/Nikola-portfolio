'use client'

import { useEffect, useRef, useState } from 'react'
import { video } from '@/content/pocetna'
import { izmeri } from '@/lib/merenje'

type Plejer = { getCurrentTime(): number; getDuration(): number; destroy(): void }
type YouTube = { Player: new (el: HTMLElement, o: object) => Plejer; ready(f: () => void): void }
declare global {
  interface Window {
    YT?: YouTube
  }
}

function ucitajYouTube() {
  return new Promise<YouTube>((uspeh, greska) => {
    const spremno = () => window.YT?.ready(() => window.YT && uspeh(window.YT))
    if (window.YT) return spremno()
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.onload = spremno
    s.onerror = greska
    document.head.append(s)
  })
}

/** Video u ramu. Sa YouTube-a se ništa ne učitava dok posetilac ne klikne na play. */
export function Vsl({ id }: { id: string }) {
  const [pusten, setPusten] = useState(false)
  const okvir = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const el = okvir.current
    if (!pusten || !el) return
    let sat: ReturnType<typeof setInterval> | undefined
    let ziv = true
    ucitajYouTube()
      .then((YT) => {
        if (!ziv) return
        const plejer = new YT.Player(el, {})
        const ostalo = [25, 50, 75, 100] as (25 | 50 | 75 | 100)[]
        sat = setInterval(() => {
          const trajanje = plejer.getDuration?.() ?? 0
          if (!trajanje) return
          // Poslednja sekunda se računa kao kraj.
          const procenat = ((plejer.getCurrentTime() + 1) / trajanje) * 100
          while (ostalo.length && procenat >= ostalo[0]) izmeri('video_napredak', { procenat: ostalo.shift()! })
          if (!ostalo.length) clearInterval(sat)
        }, 1000)
      })
      .catch(() => {
        // Video radi i bez merenja napretka.
      })
    return () => {
      ziv = false
      clearInterval(sat)
    }
  }, [pusten])

  if (pusten) {
    return (
      <iframe
        ref={okvir}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
        title={video.naslov}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 size-full"
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => {
        setPusten(true)
        izmeri('video_pusten')
      }}
      className="flex size-full flex-col items-center justify-center gap-4.5 tel:gap-3"
    >
      <span className="kliker-play" aria-hidden="true" />
      {video.pusti}
    </button>
  )
}
