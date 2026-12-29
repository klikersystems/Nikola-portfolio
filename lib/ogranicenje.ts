import 'server-only'
import { headers } from 'next/headers'

const PROZOR_MS = 10 * 60 * 1000
const zapisi = new Map<string, number[]>()

/**
 * Najviše `najvise` slanja za 10 minuta sa jedne IP adrese. Broji se u memoriji servera,
 * što zaustavlja obične robote. Jaču zaštitu po potrebi uključiti u Vercel Firewall-u.
 */
export async function previseSlanja(sta: string, najvise: number) {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'nepoznato'
  const sada = Date.now()
  if (zapisi.size > 5000) zapisi.clear()
  const kljuc = `${sta}:${ip}`
  const skorija = (zapisi.get(kljuc) ?? []).filter((t) => sada - t < PROZOR_MS)
  zapisi.set(kljuc, [...skorija, sada])
  return skorija.length >= najvise
}
