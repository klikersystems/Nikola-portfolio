import { opste } from './pocetna'

// Tekstovi mejlova.

export const mejlKandidatu = {
  naslov: 'Tvoja prijava je stigla',
  pozdrav: (ime: string) => `Zdravo, ${ime}.`,
  pasusi: [
    'Stigla mi je tvoja prijava za saradnju. Pogledaću tvoj profil i pisano ti poslati odgovor.',
    'Ako vidim da mogu da ti pomognem, dobićeš predlog i cenu. Ako ne mogu, i to ću ti reći.',
    'Želiš nešto da dodaš? Samo odgovori na ovaj mejl.',
  ],
  potpis: opste.ime,
}

export const mejlPotvrda = {
  naslov: 'Potvrdi adresu za pismo utorkom',
  pasusi: ['Zdravo.', 'Tražio si moje pismo utorkom. Još samo potvrdi da je ovo tvoja adresa:'],
  dugme: 'Potvrdi adresu',
  napomena: 'Link važi 48 sati. Ako ovo nisi tražio, samo obriši mejl i ništa ti neće stizati.',
  potpis: opste.ime,
}

export const mejlNikoli = {
  naslov: (ime: string, publika: string) => `Nova prijava: ${ime} (${publika})`,
  uvod: 'Odgovori na ovaj mejl i odgovor ide pravo kandidatu.',
  izbor: 'Izbor na sajtu',
  poreklo: 'Odakle je došao',
  prazno: 'nije upisano',
}
