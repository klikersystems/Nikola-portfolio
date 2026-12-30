'use client'

import { useEffect, useRef, useState } from 'react'
import { potvrdiAdresu } from '@/app/pismo/actions'
import { potvrda } from '@/content/prijava'
import { izmeri } from '@/lib/merenje'
import { GreskaSlanja } from './greska-slanja'
import { PorukaStrane } from './poruka-strane'

/**
 * Potvrđuje adresu čim se strana otvori. Radi iz pregledača, a ne pri samom otvaranju linka,
 * jer programi koji proveravaju mejlove sami otvaraju linkove i potvrdili bi tuđu adresu.
 */
export function PotvrdaAdrese({ zeton }: { zeton: string }) {
  const [ishod, setIshod] = useState<'radim' | 'uspeh' | 'istekao' | 'greska'>(zeton ? 'radim' : 'istekao')
  const poslato = useRef(false)

  useEffect(() => {
    if (!zeton || poslato.current) return
    poslato.current = true
    // Adresa se sklanja iz trake pregledača i iz merenja.
    history.replaceState(null, '', location.pathname)
    potvrdiAdresu(zeton)
      .then((r) => {
        setIshod(r.ishod)
        if (r.ishod === 'uspeh') izmeri('pismo_potvrdjeno', { izvor: r.izvor })
      })
      .catch(() => setIshod('greska'))
  }, [zeton])

  const pocetna = { href: '/', tekst: potvrda.nazad }
  if (ishod === 'uspeh') return <PorukaStrane naslov={potvrda.uspeh} dugme={pocetna}>{potvrda.uspehOpis}</PorukaStrane>
  if (ishod === 'istekao') {
    return (
      <PorukaStrane naslov={potvrda.istekao} dugme={{ href: '/newsletter', tekst: potvrda.ponovo }}>
        {potvrda.istekaoOpis}
      </PorukaStrane>
    )
  }
  if (ishod === 'greska') {
    return (
      <PorukaStrane naslov={potvrda.dugme} dugme={pocetna}>
        <GreskaSlanja />
      </PorukaStrane>
    )
  }
  return <PorukaStrane naslov={potvrda.radim} />
}
