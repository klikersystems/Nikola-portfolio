import { Kliker } from '@/components/kliker/kliker'
import { Meni, Traka } from '@/components/navigacija'
import { Brojke } from '@/components/sekcije/brojke'
import { Futer } from '@/components/sekcije/futer'
import { GdeCuri } from '@/components/sekcije/gde-curi'
import { Gledaju } from '@/components/sekcije/gledaju'
import { Izjave } from '@/components/sekcije/izjave'
import { KomeNeMogu } from '@/components/sekcije/kome-ne-mogu'
import { KoSamJa } from '@/components/sekcije/ko-sam-ja'
import { Kraj } from '@/components/sekcije/kraj'
import { Merim } from '@/components/sekcije/merim'
import { Nedelje } from '@/components/sekcije/nedelje'
import { Pitanja } from '@/components/sekcije/pitanja'
import { Prepoznavanje } from '@/components/sekcije/prepoznavanje'
import { PrviEkran } from '@/components/sekcije/prvi-ekran'
import { Put } from '@/components/sekcije/put'
import { Rezultati } from '@/components/sekcije/rezultati'
import { Stepenici } from '@/components/sekcije/stepenici'
import { Video } from '@/components/sekcije/video'
import { podesavanja } from '@/content/podesavanja'

export default function Pocetna() {
  return (
    <main id="vrh" className="relative isolate overflow-clip bg-crna">
      <Traka />
      <Meni />
      <PrviEkran />
      {podesavanja.prikaziVideo && <Video />}
      <Brojke />
      <Prepoznavanje />
      <GdeCuri />
      <KoSamJa />
      <Stepenici />
      <Rezultati />
      <Izjave />
      <Put />
      <Nedelje />
      <Merim />
      <KomeNeMogu />
      <Pitanja />
      <Kraj />
      <Futer />
      {podesavanja.gledaju && <Gledaju broj={podesavanja.gledaju} />}
      <Kliker />
    </main>
  )
}
