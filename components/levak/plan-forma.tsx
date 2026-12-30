'use client'

import { useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { traziPotvrdu } from '@/app/pismo/actions'
import { newsletter } from '@/content/newsletter'
import { MESTA, potvrda } from '@/content/prijava'
import { izmeri } from '@/lib/merenje'
import { poreklo } from '@/lib/poreklo'
import { put } from '@/lib/put'
import { GreskaSlanja } from '../greska-slanja'

const t = newsletter.forma
type Greska = 'mejl' | 'ime' | 'faza' | 'slanje' | null

/** Dva koraka: prvo samo mejl, pa ime i faza. Šalje se tek na kraju drugog. */
export function PlanForma() {
  const router = useRouter()
  const [korak, setKorak] = useState(1)
  const [mejl, setMejl] = useState('')
  const [greska, setGreska] = useState<Greska>(null)
  const [salje, setSalje] = useState(false)
  const polje = useRef<HTMLInputElement>(null)
  // Ako je već izabrao karticu na početnoj, faza je unapred izabrana.
  const [faza, setFaza] = useState('')

  const naKorak = (n: number) => {
    setGreska(null)
    setKorak(n)
    setTimeout(() => polje.current?.focus(), 0)
  }

  const posalji = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (salje) return
    if (korak === 1) {
      if (!polje.current?.validity.valid || !mejl.trim()) return setGreska('mejl')
      const { kartica } = put()
      if (kartica && !faza) setFaza(MESTA[kartica - 1])
      return naKorak(2)
    }
    const podaci = new FormData(e.currentTarget)
    const ime = String(podaci.get('ime') ?? '').trim()
    if (ime.length < 2) return setGreska('ime')
    if (!faza) return setGreska('faza')
    setGreska(null)
    setSalje(true)
    const izvor = poreklo()
    try {
      const ishod = await traziPotvrdu({ mejl, ime, faza, poreklo: izvor, zamka: String(podaci.get('sajt') ?? '') })
      if (ishod === 'poslato') {
        izmeri('pismo_poslato', { izvor: izvor.izvor })
        router.push('/newsletter-hvala')
        return
      }
      if (ishod === 'mejl') naKorak(1)
      setGreska(ishod === 'mejl' ? 'mejl' : 'slanje')
    } catch {
      setGreska('slanje')
    }
    setSalje(false)
  }

  const uPolju = 'block h-14.5 w-full rounded-none border-b border-bela bg-crna text-[22px] text-bela'
  const poruka = greska === 'mejl' ? potvrda.losMejl : greska === 'ime' ? t.greskaIme : greska === 'faza' ? t.greskaFaza : null

  return (
    <form onSubmit={posalji} noValidate className="border border-siva-4a p-7 tel:p-5">
      <p className="mb-4 text-16 text-siva-a8">{t.korak(korak)}</p>
      {korak === 1 ? (
        <label key="mejl" className="block text-siva-b4">
          {t.mejl}
          <input
            ref={polje}
            type="email"
            name="mejl"
            autoComplete="email"
            placeholder={t.primer}
            required
            value={mejl}
            onChange={(e) => setMejl(e.target.value)}
            aria-invalid={greska === 'mejl'}
            aria-describedby="plan-greska"
            className={uPolju}
          />
        </label>
      ) : (
        <>
          <label key="ime" className="block text-siva-b4">
            {t.ime}
            <input ref={polje} name="ime" autoComplete="given-name" aria-required aria-invalid={greska === 'ime'} aria-describedby="plan-greska" className={uPolju} />
          </label>
          <fieldset className="mt-7">
            <legend className="mb-3 text-siva-b4">{t.faza}</legend>
            <div className="flex flex-col gap-2.5">
              {MESTA.map((m) => (
                <label key={m} className="flex min-h-13 cursor-pointer items-center gap-4 border border-siva-4a px-4 py-2.5 transition-colors hover:border-bela has-checked:border-bela has-checked:bg-bela has-checked:text-crna">
                  <input
                    type="radio"
                    name="faza"
                    value={m}
                    checked={faza === m}
                    onChange={() => setFaza(m)}
                    className="size-4.5 flex-none appearance-none rounded-full border border-siva-7a checked:border-5 checked:border-crna"
                  />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}
      <input type="text" name="sajt" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <p id="plan-greska" role="alert" className={poruka ? 'mt-3' : 'sr-only'}>
        {poruka}
      </p>
      <button type="submit" aria-disabled={salje} className="dugme dugme-belo mt-6 w-full">
        {salje ? t.saljem : korak === 1 ? t.dalje : t.kraj}
      </button>
      {greska === 'slanje' && <GreskaSlanja className="mt-4" />}
      {korak === 2 && (
        <button type="button" onClick={() => naKorak(1)} className="mt-3 min-h-11 text-16 text-siva-b4 underline underline-offset-6">
          {t.nazad}
        </button>
      )}
      <p className="mt-4 text-16 text-siva-a8">{t.napomena}</p>
    </form>
  )
}
