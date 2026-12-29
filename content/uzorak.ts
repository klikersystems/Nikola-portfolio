import type { Podesavanja } from './podesavanja'

// Primeri iz reference, da bi snimci mogli da se porede. Nikad ne idu na pravi sajt:
// uključuju se samo sa NEXT_PUBLIC_UZORAK=1, a next.config.ts takvu objavu prekida.
export const uzorakPodesavanja: Partial<Podesavanja> = {
  redovnaCena: '467 $',
  rok: '2027-01-31T20:00:00+01:00',
  slobodnaMesta: 2,
  povracajNovca: true,
  gledaju: '[broj]',
  ocena: { prosek: '[ocena]', broj: '[broj]' },
  logotipi: ['Logo 1', 'Logo 2', 'Logo 3', 'Logo 4', 'Logo 5', 'Logo 6'],
  bedzevi: ['Bedž 1', 'Bedž 2', 'Bedž 3'],
  izjave: [
    { ime: 'Jelena', opis: 'Jelena Krstić, vokalni trener', recenica: '[Jedna rečenica iz videa]' },
    { ime: 'Ivana', opis: 'Ivana Živojinović, Travel Akademija', recenica: '[Jedna rečenica iz videa]' },
    { ime: 'Danica', opis: 'Danica Gomilanović, health coach', recenica: '[Jedna rečenica iz videa]' },
  ],
  poruke: ['Poruka 1', 'Poruka 2', 'Poruka 3', 'Poruka 4'],
}
