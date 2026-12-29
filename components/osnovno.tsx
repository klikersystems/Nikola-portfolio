import type { ComponentProps, ReactNode } from 'react'
import Link from 'next/link'
import { uzorak } from '@/content/podesavanja'

type DugmeProps = Omit<ComponentProps<'a'>, 'href'> & {
  href: string
  boja?: 'belo' | 'crno'
  /** Gde dugme stoji, za merenje klikova (cta_klik). */
  mesto?: string
}

export function Dugme({ boja = 'belo', mesto, className = '', href, ...ostalo }: DugmeProps) {
  const Oznaka = href.startsWith('/') ? Link : 'a'
  return <Oznaka href={href} data-cta={mesto} className={`dugme dugme-${boja} ${className}`} {...ostalo} />
}

/** Red dugmadi. Na telefonu svako ide preko cele širine. */
export function Dugmad({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`flex flex-wrap gap-3.5 tel:gap-2.5 tel:[&>*]:w-full ${className}`}>{children}</div>
}

/** Krug po kom kliker skače i koji pali. */
export const KrugZaSkok = ({ grupa, className }: { grupa: string; className: string }) => (
  <span className={`krug krug-pun ${className}`} data-pt="self" data-g={grupa} />
)

/** Tačka kroz koju kliker prolazi: leva ili desna margina. */
export const Tacka = ({ gde, className = '' }: { gde: 'l' | 'r'; className?: string }) => (
  <span data-pt={gde} aria-hidden="true" className={className} />
)

/** Prazno mesto iz reference. Postoji samo u režimu „uzorak“. */
export const PraznoMesto = ({ className, children }: { className: string; children: ReactNode }) => (
  <div className={`flex w-full items-center justify-center bg-prazno text-center text-siva-b4 ${className}`}>{children}</div>
)

/** Oznaka „čeka potvrdu“ iz reference. Postoji samo u režimu „uzorak“. */
export const Oznaka = ({ tekst, className }: { tekst: string; className?: string }) =>
  uzorak ? <span className={className}>{` [${tekst}]`}</span> : null
