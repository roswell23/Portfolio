import {
  Cpu,
  Globe,
  KeyRound,
  MonitorSmartphone,
  PenTool,
  ShieldCheck,
  Webhook,
} from 'lucide-react';

/**
 * Monochrome-to-yellow inline SVG brand logos (14 technologies) and
 * Lucide icons for conceptual engineering skills.
 */
const TECH_SVG_MAP = {
  HTML5: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" strokeLinejoin="round" />
      <path d="M8 8h8l-.3 2.5H8.5l.5 4h5.7l-.4 3-2.3.8-2.3-.8-.2-1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  CSS3: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" strokeLinejoin="round" />
      <path d="M8 8h8l-.4 3.5H9.5m6 0-.4 3.8-3.1 1-3.1-1-.2-1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  JavaScript: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 10v5.2a1.8 1.8 0 0 1-3.2 1.1" strokeLinecap="round" />
      <path d="M14.2 15.8c.5.7 1.3 1 2.1 1 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.2-1.8-1.6-1-.3-1.6-.8-1.6-1.6 0-.9.8-1.5 1.8-1.5.8 0 1.4.3 1.8.8" strokeLinecap="round" />
    </svg>
  ),
  React: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  ),
  'Node.js': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" strokeLinejoin="round" />
      <path d="M9 15V9l6 6V9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Express.js': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 15c0-3.3 2.2-6 5-6s4.5 2.2 4.5 5H4.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.6 15.5c.9 1.5 2.4 2.5 4.4 2.5 1.6 0 3-.7 3.8-1.8" strokeLinecap="round" />
      <path d="m15 9 5 9M20 9l-5 9" strokeLinecap="round" />
    </svg>
  ),
  PostgreSQL: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </svg>
  ),
  'Prisma ORM': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <polygon points="12,3 20,18 10.5,21 4,16" strokeLinejoin="round" />
      <line x1="12" y1="3" x2="10.5" y2="21" />
    </svg>
  ),
  JWT: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M19.8 7.5l-3.5 2M7.7 14.5l-3.5 2" strokeLinecap="round" />
    </svg>
  ),
  Git: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="7" cy="6" r="2.2" />
      <circle cx="7" cy="18" r="2.2" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M7 8.2v7.6M7 12c0-2 2.5-3 7.8-3" strokeLinecap="round" />
    </svg>
  ),
  GitHub: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'VS Code': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M16.5 3.5 21 5.5v13l-4.5 2L3 9.5l2-1.5 11.5 9V3.5Z" strokeLinejoin="round" />
      <path d="M16.5 3.5 5 14.5l-2-1.5 13.5-9.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Postman: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15 15 9M11.5 9h3.5v3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Figma: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
      <circle cx="15" cy="12" r="3" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
    </svg>
  ),
  'Responsive Web Design': <MonitorSmartphone size={18} strokeWidth={1.5} aria-hidden="true" />,
  'REST API Development': <Webhook size={18} strokeWidth={1.5} aria-hidden="true" />,
  Argon2: <KeyRound size={18} strokeWidth={1.5} aria-hidden="true" />,
  CORS: <Globe size={18} strokeWidth={1.5} aria-hidden="true" />,
  'Authentication and Authorization': <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
  'UI/UX Design': <PenTool size={18} strokeWidth={1.5} aria-hidden="true" />,
};

export function TechLogo({ name }) {
  return TECH_SVG_MAP[name] ?? <Cpu size={18} strokeWidth={1.5} aria-hidden="true" />;
}
