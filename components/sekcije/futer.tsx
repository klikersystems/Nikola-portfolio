import Image from 'next/image'
import Link from 'next/link'
import { futer, mreze, opste } from '@/content/pocetna'
import { IkonaMreze } from '../ikone'
import { KolaciciDugme } from '../kolacici'
import { PismoForma } from './pismo-forma'

export function Futer() {
  return (
    <footer className="sadrzaj border-t border-siva-33 pt-11 pb-9 text-siva-c4">
      <div id="pismo" className="mb-11 flex flex-wrap items-center gap-x-18 gap-y-8 border-b border-siva-33 pt-3 pb-14">
        <Image
          src={futer.slika.src}
          alt={futer.slika.alt}
          quality={85}
          sizes="380px"
          className="aspect-4/3 w-full min-w-0 flex-[0_1_380px] object-cover"
        />
        <div className="max-w-full min-w-0 flex-[1_1_440px]">
          <h2 className="text-pismo text-bela tel:text-h2-telefon">{futer.naslov}</h2>
          <p className="mt-4 mb-6.5 text-20">{futer.opis}</p>
          <PismoForma />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <a href="#vrh" className="font-serif text-26 leading-11 text-bela">
          {opste.ime}
        </a>
        <div className="flex flex-wrap gap-2.5 text-bela">
          {mreze.map((m) => (
            <a
              key={m.naziv}
              href={m.href}
              aria-label={m.naziv}
              data-mreza={m.naziv}
              className="inline-flex size-12 items-center justify-center rounded-full border border-siva-4a"
            >
              <IkonaMreze naziv={m.naziv} />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-x-10 text-16 leading-11">
        <span>{futer.prava}</span>
        <span className="flex flex-wrap gap-x-7">
          <Link href="/politika-privatnosti">{futer.politika}</Link>
          <KolaciciDugme />
          <a href={futer.uslovi.href}>{futer.uslovi.naziv}</a>
          <a href={futer.firma.href}>{futer.firma.naziv}</a>
          <a href="#vrh">{futer.naVrh}</a>
        </span>
      </div>
    </footer>
  )
}
