import type { ReactNode } from 'react'
import { PravniLinkovi } from '../sekcije/futer'
import { Zaglavlje } from '../zaglavlje'

/** Bela strana sa običnim tekstom: privatnost, uslovi, kontakt. */
export function Dokument({ naslov, izmena, children }: { naslov: string; izmena?: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bela leading-[1.6] text-siva-1a">
      <Zaglavlje />
      <main className="dokument mx-auto max-w-190 px-6 pt-22 pb-27.5 tel:pt-14">
        <h1 className="text-[clamp(42px,6vw,76px)] leading-[1.02] tracking-[-.03em]">{naslov}</h1>
        <p className="mt-5.5 mb-11! text-siva-55">{izmena && `Poslednja izmena: ${izmena}`}</p>
        {children}
      </main>
      <footer className="sadrzaj flex flex-wrap gap-x-7 border-t border-siva-c8 py-5 text-16 leading-11 text-siva-4a">
        <PravniLinkovi />
      </footer>
    </div>
  )
}
