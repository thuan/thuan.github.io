import type { Folder, Place, ShelfItem } from '@terrazzo/portfolio'
import { LINKS } from '../config.ts'

export const INTRO = {
  greeting: "Hey, I'm Thuan!",
  portrait: '/me.svg',
  portraitAlt: 'Illustrated portrait from the Astro Terrazzo theme',
  paragraphs: [
    'I have 15+ years of experience in software development and am based in Fortaleza, Brazil. I graduated from Instituto Federal do Ceará (IFCE).',
    'Java is my primary language for backend development, and I also have experience with Spring. I have knowledge of PostgreSQL, SQL in general, and Oracle, alongside experience with JavaScript, TypeScript, and Angular.',
    'I am currently studying artificial intelligence and exploring how it can complement software development.',
  ],
}

export const FOLDERS: Folder[] = [
  { id: '01', category: 'backend', tools: ['java', 'spring'] },
  { id: '02', category: 'databases', tools: ['postgresql', 'sql', 'oracle'] },
  {
    id: '03',
    category: 'frontend',
    tools: ['javascript', 'typescript', 'angular'],
  },
  { id: '04', category: 'learning', tools: ['artificial intelligence'] },
]

export const PLACES: Place[] = [
  {
    id: 'fortaleza',
    code: 'BR-CE',
    label: 'Fortaleza',
    note: 'Based in Fortaleza, Ceará, Brazil.',
    coords: '3.73° S, 38.53° W',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-38.60%2C-3.80%2C-38.45%2C-3.65&layer=mapnik&marker=-3.7319%2C-38.5267',
    link: 'https://www.openstreetmap.org/?mlat=-3.7319&mlon=-38.5267#map=12/-3.7319/-38.5267',
  },
]

export const SHELF: ShelfItem[] = [
  {
    title: 'GitHub',
    author: 'GitHub',
    category: 'build',
    href: LINKS.github,
    external: true,
  },
  {
    title: 'LinkedIn',
    author: 'Professional profile',
    category: 'build',
    href: LINKS.linkedin,
    external: true,
  },
  {
    title: 'Linktree',
    author: 'Connect',
    category: 'life',
    href: LINKS.linktree,
    external: true,
  },
  {
    title: 'Strava',
    author: 'Fitness',
    category: 'life',
    href: LINKS.strava,
    external: true,
  },
  {
    title: 'Email',
    author: 'Contact',
    category: 'life',
    href: LINKS.email,
    external: true,
  },
  {
    title: 'Journal',
    author: 'This site',
    category: 'build',
    href: '/blog/',
  },
]
