'use client'

import { useSyncExternalStore } from 'react'
import { dobrodosao as t, PROIZVODI, type Proizvod } from '@/content/kupovina'
import { porudzbina } from '@/lib/porudzbina'
import { IkonaKvacica } from '../ikone'

const nemaPromena = () => () => {}

/** Sve što je kupac uzeo u levku. */
export function Pregled() {
  const spisak = useSyncExternalStore(nemaPromena, () => porudzbina().join(), () => '')
  if (!spisak) return <p className="text-siva-c8">{t.bezSpiska}</p>
  return (
    <ul className="border-b border-siva-33">
      {(spisak.split(',') as Proizvod[]).map((p) => (
        <li key={p} className="flex items-center gap-4 border-t border-siva-33 py-4 text-left font-serif text-25 leading-tight">
          <IkonaKvacica />
          {PROIZVODI[p]}
        </li>
      ))}
    </ul>
  )
}
