/**
 * Official brand colours (Simple Icons palette), keyed by the tech names used
 * across the stack lists. react-icons ships the glyphs but not the colours,
 * so they live here.
 *
 * A pair means the brand's own colour is near-black or near-white and would
 * disappear on one of the two themes, so each theme gets a readable variant.
 */
export type BrandColor = string | { light: string; dark: string }

const MONO = { light: '#15161A', dark: '#F3F3F1' }

export const BRAND_COLORS: Record<string, BrandColor> = {
  // ── Languages & markup ──
  'HTML':            '#E34F26',
  'HTML5':           '#E34F26',
  'CSS':             '#1572B6',
  'CSS3':            '#1572B6',
  'JavaScript':      '#F7DF1E',
  'TypeScript':      '#3178C6',
  'Python':          '#3776AB',
  'Java':            '#F89820',

  // ── Front-end ──
  'React':           '#61DAFB',
  'React Native':    '#61DAFB',
  'React Router':    '#CA4245',
  'Next.js':         MONO,
  'Tailwind':        '#06B6D4',
  'Tailwind CSS':    '#06B6D4',
  'Vite':            '#646CFF',
  'Storybook':       '#FF4785',

  // ── Back-end ──
  'Node.js':         '#5FA04E',
  'Express':         MONO,
  'FastAPI':         '#009688',
  'Spring Boot':     '#6DB33F',
  'Zod':             '#3E67B1',
  'Resend':          MONO,
  'JWT':             '#D63AFF',
  'SQLAlchemy':      '#D71F00',
  'JSON Server':     '#CB3837',

  // ── Data ──
  'PostgreSQL':      '#4169E1',
  'MongoDB':         '#47A248',
  'MySQL':           '#4479A1',
  'SQL Server':      '#CC2927',
  'Machine Learning':'#FF6F00',

  // ── Tooling ──
  'Docker':          '#2496ED',
  'Docker Compose':  '#2496ED',
  'Git':             '#F05032',
  'GitHub':          MONO,
  'VS Code':         '#007ACC',
  'Figma':           '#F24E1E',
  'Shopify':         '#7AB55C',
}

/** Resolves a tech name to a colour for the active theme, or undefined. */
export function brandColor(name: string, isDark: boolean): string | undefined {
  const entry = BRAND_COLORS[name]
  if (!entry) return undefined
  return typeof entry === 'string' ? entry : (isDark ? entry.dark : entry.light)
}
