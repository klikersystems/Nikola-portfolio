import Image from 'next/image'
import { video } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { Dugmad, Dugme } from '../osnovno'
import { Vsl } from './vsl'

/** Ram sa videom. Dok videa nema, u ramu piše da stiže uskoro. */
export function VideoRam({ id }: { id: string | null }) {
  return (
    <div className="relative mx-auto mt-11 aspect-1900/1215 max-w-280 tel:-mx-6 tel:mt-7.5">
      <Image
        src={video.okvir}
        alt=""
        quality={85}
        sizes="(max-width: 760px) 100vw, 1120px"
        className="absolute inset-0 size-full"
      />
      <div className="absolute inset-x-[11.4%] inset-y-[16.1%] flex flex-col items-center justify-center gap-4.5 bg-ekran text-siva-d0 tel:gap-3 tel:text-16">
        {id ? (
          <Vsl id={id} />
        ) : (
          <>
            <span className="kliker-play" aria-hidden="true" />
            {video.uskoro}
          </>
        )}
      </div>
    </div>
  )
}

export function Video() {
  return (
    <section id="video" className="mx-auto max-w-330 px-ivica pt-27.5 pb-30 text-center tel:py-15">
      <h2>{video.naslov}</h2>
      <p className="mx-auto mt-5 max-w-[32em] text-20 text-siva-c8">{video.opis}</p>
      <VideoRam id={podesavanja.vslId} />
      <Dugmad className="mt-10 justify-center tel:mt-7">
        <Dugme mesto="video" href="#put">{video.dugme}</Dugme>
      </Dugmad>
    </section>
  )
}
