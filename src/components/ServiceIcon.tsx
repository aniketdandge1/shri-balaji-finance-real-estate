import type { ServiceIconKind } from '../data/siteContent'

export default function ServiceIcon({ kind }: { kind: ServiceIconKind }) {
  if (kind === 'finance') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
        <path d="M7 17.5 24 8l17 9.5M11 20v17m9-17v17m9-17v17m9-17v17M7 41h34M5 17.5h38" />
        <path d="M24 13v9m-3-6h5.2a2.3 2.3 0 1 1 0 4.6h-4.4a2.3 2.3 0 1 0 0 4.6H27m-3-9.2v-2m0 13.2v-2" />
      </svg>
    )
  }

  if (kind === 'home') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
        <path d="m6 22 18-15 18 15M11 19v22h26V19M20 41V28h8v13M17 23h.01M31 23h.01" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
      <path d="M24 5 40 11v11c0 10.1-6.8 17.3-16 21-9.2-3.7-16-10.9-16-21V11l16-6Z" />
      <path d="m17 24 4.5 4.5L31.5 18" />
    </svg>
  )
}
