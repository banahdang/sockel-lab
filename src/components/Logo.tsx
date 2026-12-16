import { brand } from '../config/site'

/**
 * The Sockel logo: an object (the diamond) resting on a plinth, next to the name.
 * The mark alone is also the site icon (public/favicon.svg).
 */
export function Logo({ href = '/', back = false }: { href?: string; back?: boolean }) {
  return (
    <a className="logo" href={href} aria-label={`${brand.name}, home`}>
      {back && <span className="logo-back">←</span>}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0.8 16.9 5.7 12 10.6 7.1 5.7Z" />
        <rect x="4.5" y="12.4" width="15" height="10.8" />
      </svg>
      <span>{brand.name}</span>
    </a>
  )
}
