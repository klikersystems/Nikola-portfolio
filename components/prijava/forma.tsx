'use client'

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { posaljiPrijavu, type StanjePrijave } from '@/app/(main)/partnerstvo/actions'
import { hvala, MESTA, prijava, PUBLIKA } from '@/content/prijava'
import { izmeri } from '@/lib/merenje'
import { poreklo } from '@/lib/poreklo'
import { proveriPrijavu, POLJA } from '@/lib/provera'
import { put, strana } from '@/lib/put'
import { GreskaSlanja } from '../greska-slanja'
import { Polje } from './polje'

export function FormaPrijave() {
  const router = useRouter()
  const forma = useRef<HTMLFormElement>(null)
  const pocetak = useRef(0)
  const poceo = useRef(false)
  const poslato = useRef({ put: 'n', publika: '' })
  const [lokalno, setLokalno] = useState<StanjePrijave['greske'] | null>(null)
  const [stanje, akcija, salje] = useActionState(posaljiPrijavu, { ishod: 'prazno' })
  const greske = lokalno ?? stanje.greske ?? {}

  // Ako je već izabrao karticu na početnoj, ne pita ga ponovo.
  useEffect(() => {
    pocetak.current = performance.now()
    const { kartica } = put()
    const mesto = forma.current?.elements.namedItem('mesto')
    if (kartica && mesto instanceof HTMLSelectElement && !mesto.value) mesto.value = MESTA[kartica - 1]
  }, [])

  useEffect(() => {
    if (stanje.ishod === 'poslato') {
      izmeri('prijava_poslata', poslato.current)
      router.push('/partnerstvo/hvala')
    } else if (stanje.ishod === 'slanje') {
      izmeri('prijava_greska', { polje: 'slanje' })
    }
  }, [stanje, router])

  const naSlanje = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (salje) return
    const podaci = new FormData(e.currentTarget)
    const provera = proveriPrijavu(podaci)
    if (provera.greske) {
      setLokalno(provera.greske)
      const prvo = POLJA.find((p) => provera.greske[p])
      if (prvo) {
        izmeri('prijava_greska', { polje: prvo })
        document.getElementById(prvo)?.focus()
      }
      return
    }
    setLokalno(null)
    podaci.set('trajanje', String(Math.round(performance.now() - pocetak.current)))
    podaci.set('poreklo', JSON.stringify(poreklo()))
    podaci.set('put', JSON.stringify(put()))
    poslato.current = { put: strana(put()), publika: provera.prijava.publika }
    startTransition(() => akcija(podaci))
  }

  const naUnos = () => {
    if (poceo.current) return
    poceo.current = true
    izmeri('prijava_pocetak')
  }

  // Bez JavaScript-a forma se šalje običnim putem i ovde piše da je stigla.
  if (stanje.ishod === 'poslato') {
    return (
      <p role="status" className="font-serif text-preporuka leading-[1.3]">
        {hvala.naslov}
      </p>
    )
  }

  return (
    <form ref={forma} action={akcija} onSubmit={naSlanje} onInput={naUnos} noValidate className="grid gap-9">
      <div className="grid grid-cols-2 gap-x-8 gap-y-9 tel:grid-cols-1">
        <Polje ime="ime" greska={greske.ime} popuni="name" />
        <Polje ime="mejl" greska={greske.mejl} vrsta="email" popuni="email" primer={prijava.primeri.mejl} />
        <Polje ime="profil" greska={greske.profil} primer={prijava.primeri.profil} />
        <Polje ime="publika" greska={greske.publika} izbor={PUBLIKA} />
      </div>
      <Polje ime="mesto" greska={greske.mesto} izbor={MESTA} />
      <Polje ime="znanje" greska={greske.znanje} dugacko />
      <Polje ime="prodaja" greska={greske.prodaja} neObavezno dugacko />
      <Polje ime="telefon" greska={greske.telefon} neObavezno vrsta="tel" popuni="tel" />

      {/* Zamka za robote: ljudi je ne vide i ne mogu da dođu do nje tastaturom. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Ostavi prazno
          <input type="text" name="sajt" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <button type="submit" aria-disabled={salje} className="dugme dugme-belo min-w-60 tel:w-full">
          {salje ? prijava.saljem : prijava.dugme}
        </button>
        {stanje.ishod === 'slanje' && !salje && !lokalno && <GreskaSlanja className="mt-5" />}
        <p className="mt-5 max-w-[36em] text-16 text-siva-a8">
          {prijava.napomena}{' '}
          <Link href="/privatnost" className="border-b border-siva-8a">
            {prijava.privatnost}
          </Link>
        </p>
      </div>
    </form>
  )
}
