import gsap from 'gsap'
import { bezKretanja } from '@/lib/kretanje'

let poslednji = -Infinity

/** Četiri kartice poskoče jedna za drugom, najviše jednom u 1,6 sekundi. */
export function poskoci() {
  const sada = performance.now()
  if (bezKretanja() || sada - poslednji < 1600) return
  poslednji = sada
  gsap.fromTo(
    '[data-kartica]',
    { y: 0, borderColor: '#4a4a4a' },
    {
      keyframes: { y: [0, -14, 0], borderColor: ['#4a4a4a', '#ffffff', '#4a4a4a'], easeEach: 'sine.inOut' },
      duration: 0.52,
      stagger: 0.13,
      ease: 'none',
      overwrite: true,
      clearProps: 'transform,borderColor',
    },
  )
}
