import type { ReactNode } from 'react'

function Ikona({ velicina = 26, debljina = 1.6, children }: { velicina?: number; debljina?: number; children: ReactNode }) {
  return (
    <svg
      width={velicina}
      height={velicina}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={debljina}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const IkonaMeni = () => (
  <Ikona>
    <path d="M3 8h18M3 16h18" />
  </Ikona>
)
export const IkonaZatvori = ({ velicina = 26 }: { velicina?: number }) => (
  <Ikona velicina={velicina}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Ikona>
)
export const IkonaKvacica = () => (
  <span className="mt-0.5 flex-none">
    <Ikona velicina={22}>
      <path d="M4 12.5l5.500 5.500L20 6.500" />
    </Ikona>
  </span>
)
export const IkonaOko = () => (
  <Ikona velicina={24}>
    <path d="M2 12c4.500-7.500 15.500-7.500 20 0-4.500 7.500-15.500 7.500-20 0z" />
    <circle cx="12" cy="12" r="3" />
  </Ikona>
)
export const Zvezdica = () => (
  <Ikona velicina={20} debljina={1.5}>
    <path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.1 6.4 20.200l1.2-6.200L3 9.600l6.300-.8z" />
  </Ikona>
)

const mreze = {
  Instagram: (
    <>
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2.500" y="5.500" width="19" height="13" rx="4" />
      <path d="M10.500 9.500l4 2.500-4 2.500z" />
    </>
  ),
  LinkedIn: <path d="M5 10v9M5 5.500v.01M10 19v-9M10 14c0-5 8-5.500 8 0v5" />,
  WhatsApp: (
    <>
      <path d="M4 20l1.200-4A8 8 0 1 1 8.200 19z" />
      <path d="M9 9.500c.5 3 2.500 5 5.500 5.500" />
    </>
  ),
  Mejl: (
    <>
      <rect x="3" y="5.500" width="18" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
}
export const IkonaMreze = ({ naziv }: { naziv: keyof typeof mreze }) => <Ikona velicina={21}>{mreze[naziv]}</Ikona>
