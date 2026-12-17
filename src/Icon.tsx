import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  arrow: <><path d="M3 12h17m-6-6 6 6-6 6"/></>,
  left: <path d="M21 12H4m6 6-6-6 6-6"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  heart: <path d="M12 21C10 19.5 3 15 3 9a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 6-7 10.5-9 12Z"/>,
  oval: <ellipse cx="12" cy="12" rx="9" ry="6.5"/>,
  rectangle: <rect x="3" y="5.5" width="18" height="13" rx="2"/>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  tiktok: <path fill="currentColor" stroke="none" d="M16.6 2a5.5 5.5 0 0 0 5 4.8v3.4a9 9 0 0 1-5-1.5v6.6a6.7 6.7 0 1 1-6.7-6.7c.5 0 .9 0 1.3.1v3.5a3.3 3.3 0 1 0 2 3V2h3.4Z"/>,
  whatsapp: <><path d="M4.4 18a9.3 9.3 0 1 1 3.4 2.6L3 22z"/><path d="M9.2 7.4c-.5-.2-1.3.4-1.5 1-.5 1.6.5 3.4 2 4.9s3.7 2.5 5.2 1.8c.7-.3 1-1.1.8-1.5l-2.1-1-1 .9c-1.4-.6-2.3-1.5-2.9-2.9l.7-.9z" strokeWidth="1.35"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="1"/><path d="m3 17 5-5 4 4 3-3 6 5"/><circle cx="15.5" cy="8.5" r="1.5"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 10h18M6 15h4"/></>,
  scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/></>,
  box: <><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10L3 7m9 5 9-5m-9 5v10M7.5 4.5l9 5"/></>,
  zoom: <><path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/></>,
}

export default function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
