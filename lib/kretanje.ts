export const bezKretanja = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const doElementa = (el: Element | null | undefined, blok: ScrollLogicalPosition = 'start') =>
  el?.scrollIntoView({ block: blok, behavior: bezKretanja() ? 'auto' : 'smooth' })
