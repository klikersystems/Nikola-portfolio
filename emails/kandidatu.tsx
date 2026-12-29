import { Text } from 'react-email'
import { mejlKandidatu as t } from '@/content/mejlovi'
import { Okvir, pasus } from './okvir'

export function MejlKandidatu({ ime }: { ime: string }) {
  return (
    <Okvir najava={t.pasusi[0]}>
      {[t.pozdrav(ime), ...t.pasusi, t.potpis].map((p) => (
        <Text key={p} style={pasus}>
          {p}
        </Text>
      ))}
    </Okvir>
  )
}
