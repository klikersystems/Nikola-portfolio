import { futer, MEJL } from '@/content/pocetna'

/** „Nešto nije prošlo...“ sa mejl adresom, da poruka uvek ima kuda da ode. */
export const GreskaSlanja = ({ className = '' }: { className?: string }) => (
  <p role="alert" className={`text-bela ${className}`}>
    {futer.greska}
    <a href={`mailto:${MEJL}`} className="border-b border-siva-8a">
      {MEJL}
    </a>
    .
  </p>
)
