import { opste } from './pocetna'

// Tekstovi mejlova.

export const mejlKandidatu = {
  naslov: 'Tvoja prijava je stigla',
  pozdrav: (ime: string) => `Zdravo, ${ime}.`,
  pasusi: [
    'Stigla mi je tvoja prijava za Kliker Partnerstvo. Sada gledam tvoj profil i odgovore.',
    'Ako se uklapamo, javljam ti se da zakažemo poziv. Ako ne, i to ću ti reći.',
    'Želiš nešto da dodaš? Samo odgovori na ovaj mejl.',
  ],
  potpis: opste.ime,
}

export const mejlPotvrda = {
  naslov: 'Tvoj 30-dnevni plan: potvrdi adresu',
  pasusi: ['Zdravo.', 'Tražio si plan „Od znanja do prve naplate“. Još samo potvrdi da je ovo tvoja adresa i plan ti stiže:'],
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
