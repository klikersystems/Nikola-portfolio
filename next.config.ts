import type { NextConfig } from 'next'
import { podesavanja, uzorak } from './content/podesavanja'

// Prava objava se prekida dok sve što posetilac vidi nije potvrđeno (specifikacija, poglavlje 9).
if (process.env.VERCEL_ENV === 'production') {
  if (uzorak) throw new Error('Režim „uzorak“ je samo za poređenje sa referencom i ne sme na pravi sajt.')
  if (!podesavanja.brojkePotvrdjene) {
    throw new Error('Brojke klijenata nisu potvrđene. Vidi brojkePotvrdjene u content/podesavanja.ts.')
  }
}

const nextConfig: NextConfig = {
  distDir: uzorak ? '.next-uzorak' : '.next',
  turbopack: {
    root: __dirname,
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } },
  },
  images: { qualities: [75, 85] },
}

export default nextConfig
