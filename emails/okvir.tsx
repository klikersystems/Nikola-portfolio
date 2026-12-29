import type { ReactNode } from 'react'
import { Body, Container, Head, Html, Preview } from 'react-email'

export const pasus = { margin: '0 0 16px', fontSize: '16px', lineHeight: '1.6', color: '#1a1a1a' }
export const sitno = { ...pasus, fontSize: '14px', color: '#555555' }

/** Skoro kao običan mejl: bela pozadina, običan tekst, bez slika. */
export function Okvir({ najava, children }: { najava: string; children: ReactNode }) {
  return (
    <Html lang="sr-Latn">
      <Head />
      <Preview>{najava}</Preview>
      <Body style={{ margin: 0, background: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }}>
        <Container style={{ maxWidth: '560px', margin: '0 auto', padding: '32px 20px' }}>{children}</Container>
      </Body>
    </Html>
  )
}
