// Pada ako bi posetilac video tekst u uglastim zagradama ([potvrdi], [broj]...).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

if (process.env.NEXT_PUBLIC_UZORAK === '1') {
  console.log('Režim uzorak: provera teksta preskočena.')
  process.exit(0)
}

const greske = []

// 1. Gotove strane: vidljiv tekst i atributi koje čita čitač ekrana.
const koren = '.next/server/app'
const strane = readdirSync(koren, { recursive: true }).filter((f) => String(f).endsWith('.html'))
if (!strane.length) greske.push('Nema gotovih HTML strana za proveru.')
for (const f of strane) {
  const html = readFileSync(join(koren, String(f)), 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
  const tekst = html.replace(/<[^>]*>/g, '\n')
  const atributi = [...html.matchAll(/\b(?:alt|aria-label|placeholder|title|content)="([^"]*)"/g)].map((m) => m[1])
  for (const t of [...tekst.split('\n'), ...atributi]) if (/[[\]]/.test(t)) greske.push(`${f}: ${t.trim()}`)
}

// 2. Sadržaj koji se crta tek u pregledaču (preporuke, tajmer, forma).
for (const f of readdirSync('content').filter((f) => f !== 'uzorak.ts')) {
  for (const [, , t] of readFileSync(join('content', f), 'utf8').matchAll(/(['"`])((?:(?!\1)[^\n\\]|\\.)*)\1/g)) {
    if (/\[[^\]]*\]/.test(t)) greske.push(`content/${f}: ${t}`)
  }
}

if (greske.length) {
  console.error('Tekst u uglastim zagradama ne sme na sajt:\n' + greske.join('\n'))
  process.exit(1)
}
console.log(`Provera teksta: ${strane.length} strana, nema uglastih zagrada.`)
