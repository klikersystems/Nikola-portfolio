import { Hr, Text } from 'react-email'
import { mejlNikoli as t } from '@/content/mejlovi'
import { prijava as tekst } from '@/content/prijava'
import type { Poreklo } from '@/lib/poreklo'
import { POLJA, type Prijava } from '@/lib/provera'
import { Okvir, pasus, sitno } from './okvir'

type Props = { prijava: Prijava; izbor: string; poreklo: Poreklo }

export function MejlNikoli({ prijava, izbor, poreklo }: Props) {
  const odakle = [poreklo.izvor, poreklo.medijum, poreklo.kampanja, poreklo.sadrzaj, poreklo.prvaStrana]
  const redovi = [
    ...POLJA.map((p) => [tekst.polja[p], prijava[p] || t.prazno]),
    [t.izbor, izbor],
    [t.poreklo, odakle.filter(Boolean).join(' / ')],
  ]
  return (
    <Okvir najava={`${prijava.ime}, ${prijava.publika}, ${prijava.mesto}`}>
      <Text style={sitno}>{t.uvod}</Text>
      <Hr />
      {redovi.map(([sta, odgovor]) => (
        <div key={sta}>
          <Text style={{ ...sitno, margin: '16px 0 2px' }}>{sta}</Text>
          <Text style={{ ...pasus, margin: 0, whiteSpace: 'pre-wrap' }}>{odgovor}</Text>
        </div>
      ))}
    </Okvir>
  )
}
