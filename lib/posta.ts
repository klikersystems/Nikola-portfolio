import 'server-only'
import { mkdir, writeFile } from 'node:fs/promises'
import type { ReactElement } from 'react'
import { render } from 'react-email'
import { Resend } from 'resend'

// Slanje mejlova i kontakti, sve preko Resend-a. Ključevi su u .env.local i na Vercelu.

const kljuc = process.env.RESEND_API_KEY
const resend = kljuc ? new Resend(kljuc) : null

/**
 * Samo na tvom računaru (npm run dev) i samo dok nema ključa: mejl se ne šalje,
 * nego se snima u folder .probni-mejlovi, da ceo put može da se isproba.
 */
export const probno = !resend && process.env.NODE_ENV === 'development'

type Mejl = { za: string; naslov: string; sadrzaj: ReactElement; odgovorNa?: string; jednom?: string }

/** Vraća true tek kad je Resend prihvatio mejl. */
export async function posaljiMejl({ za, naslov, sadrzaj, odgovorNa, jednom }: Mejl): Promise<boolean> {
  try {
    const html = await render(sadrzaj)
    if (probno) {
      await mkdir('.probni-mejlovi', { recursive: true })
      const ime = `${new Date().toISOString().replace(/[:.]/g, '-')}-${naslov.replace(/[^\p{L}\d]+/gu, '-')}`
      await writeFile(`.probni-mejlovi/${ime}.html`, `<!-- Za: ${za} | Naslov: ${naslov} -->\n${html}`)
      console.info(`[pošta] Probno, snimljeno u .probni-mejlovi/${ime}.html`)
      return true
    }
    const od = process.env.RESEND_FROM
    if (!resend || !od || !za) {
      console.error('[pošta] Nedostaje RESEND_API_KEY, RESEND_FROM ili adresa primaoca.')
      return false
    }
    const { error } = await resend.emails.send(
      { from: od, to: za, subject: naslov, html, text: await render(sadrzaj, { plainText: true }), replyTo: odgovorNa },
      jednom ? { idempotencyKey: jednom } : undefined,
    )
    if (error) console.error('[pošta] Resend je odbio mejl:', error.name, error.message)
    return !error
  } catch (e) {
    console.error('[pošta] Slanje nije uspelo:', e instanceof Error ? e.message : 'nepoznata greška')
    return false
  }
}

type Kontakt = { mejl: string; ime: string; faza: string; izvor: string; kampanja?: string }

/** Dodaje potvrđenu adresu u segment „Pismo utorkom“, sa imenom i fazom kreatora. */
export async function dodajKontakt({ mejl, ime, faza, izvor, kampanja }: Kontakt): Promise<boolean> {
  if (probno) {
    console.info('[pošta] Probno, kontakt bi bio dodat, faza:', faza)
    return true
  }
  const segmentId = process.env.RESEND_SEGMENT_PISMO
  if (!resend || !segmentId) {
    console.error('[pošta] Nedostaje RESEND_API_KEY ili ID segmenta.')
    return false
  }
  try {
    const properties = { faza, izvor, kampanja: kampanja ?? '' }
    const novi = await resend.contacts.create({
      email: mejl,
      firstName: ime,
      unsubscribed: false,
      properties,
      segments: [{ id: segmentId }],
    })
    if (!novi.error) return true

    // Adresa verovatno već postoji: ponovo je prijavi i dodaj u segmente.
    const stari = await resend.contacts.update({ email: mejl, firstName: ime, unsubscribed: false, properties: { faza } })
    if (stari.error) {
      console.error('[pošta] Kontakt nije dodat:', novi.error.name, novi.error.message)
      return false
    }
    const { error } = await resend.contacts.segments.add({ email: mejl, segmentId })
    if (error) console.error('[pošta] Segment nije dodat:', error.name, error.message)
    return !error
  } catch (e) {
    console.error('[pošta] Kontakt nije dodat:', e instanceof Error ? e.message : 'nepoznata greška')
    return false
  }
}
