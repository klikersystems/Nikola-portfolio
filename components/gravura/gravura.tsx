import type { CSSProperties } from 'react'
import Image, { type ImageProps } from 'next/image'
import type { Slika } from '@/content/pocetna'
import type { ImeRecepta } from './recepti'
import { Snimak } from './snimak'
import { Ziva } from './ziva'

type Props = Pick<ImageProps, 'sizes' | 'preload' | 'fetchPriority'> & {
  slika: Slika
  /** Šta se na slici pomera kodom, vidi recepti.ts. */
  recept?: ImeRecepta
  /** Snimak koji se vrti ukrug umesto koda. Slika mora da bude njegov miran kadar. */
  snimak?: string
  /** Veličina i mesto okvira. Isečak se bira promenljivama --px i --py, od 0 do 1. */
  className?: string
  style?: CSSProperties
}

/** Gravura koja se pomera. Bez JavaScript-a i sa smanjenim kretanjem ostaje obična slika. */
export function Gravura({ slika, recept, snimak, className = '', style, ...ostalo }: Props) {
  return (
    <span
      className={`gravura block overflow-hidden ${className}`}
      style={{ '--odnos': slika.src.width / slika.src.height, ...style } as CSSProperties}
    >
      <Image src={slika.src} alt={slika.alt} quality={85} className="gravura-slika" {...ostalo} />
      <span className="gravura-okvir">
        <span className="gravura-platno">
          {snimak ? <Snimak src={snimak} /> : recept && <Ziva recept={recept} />}
        </span>
      </span>
    </span>
  )
}
