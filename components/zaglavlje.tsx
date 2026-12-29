import Link from 'next/link'
import { opste } from '@/content/pocetna'

/** Zaglavlje sporednih strana: samo ime i link nazad, bez menija koji odvlači. */
export function Zaglavlje({ nazad }: { nazad: string }) {
  return (
    <header className="bg-crna text-bela">
      <div className="sadrzaj flex flex-wrap justify-between gap-x-10 gap-y-1 py-6 leading-11">
        <Link href="/" className="font-serif text-23">
          {opste.ime}
        </Link>
        <Link href="/">{nazad}</Link>
      </div>
    </header>
  )
}
