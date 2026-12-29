import { Button, Text } from 'react-email'
import { mejlPotvrda as t } from '@/content/mejlovi'
import { Okvir, pasus, sitno } from './okvir'

export function MejlPotvrda({ link }: { link: string }) {
  return (
    <Okvir najava={t.pasusi[1]}>
      {t.pasusi.map((p) => (
        <Text key={p} style={pasus}>
          {p}
        </Text>
      ))}
      <Button
        href={link}
        style={{ margin: '8px 0 24px', padding: '16px 28px', background: '#000000', color: '#ffffff', fontSize: '16px' }}
      >
        {t.dugme}
      </Button>
      <Text style={sitno}>{t.napomena}</Text>
      <Text style={pasus}>{t.potpis}</Text>
    </Okvir>
  )
}
