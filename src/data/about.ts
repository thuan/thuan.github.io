import { LINKS } from '../config.ts'
import { getLocale, LOCALE, type Locale } from '@terrazzo/ui/i18n'
import type { Folder, Place, ShelfItem } from '@terrazzo/portfolio'

const copy = {
  'pt-BR': {
    greeting: 'Olá, eu sou Thuan!',
    portraitAlt: 'Retrato ilustrado do tema Astro Terrazzo',
    paragraphs: [
      'Tenho mais de 15 anos de experiência em desenvolvimento de software e moro em Fortaleza, no Brasil. Concluí minha formação no Instituto Federal do Ceará (IFCE).',
      'Java é minha principal linguagem para desenvolvimento backend, e também tenho experiência com Spring. Conheço PostgreSQL, SQL e Oracle, além de trabalhar com JavaScript, TypeScript e Angular.',
      'Atualmente estudo inteligência artificial e exploro como ela pode complementar o desenvolvimento de software.',
    ],
    folders: ['backend', 'bancos de dados', 'frontend', 'em aprendizado'],
    place: 'Em Fortaleza, Ceará, Brasil.',
    shelfAuthors: [
      'Perfil profissional',
      'Conexões',
      'Atividade física',
      'Contato',
      'Este site',
    ],
    journal: 'Blog',
  },
  en: {
    greeting: "Hi, I'm Thuan!",
    portraitAlt: 'Illustrated portrait from the Astro Terrazzo theme',
    paragraphs: [
      'I have 15+ years of experience in software development and am based in Fortaleza, Brazil. I graduated from Instituto Federal do Ceará (IFCE).',
      'Java is my primary language for backend development, and I also have experience with Spring. I know PostgreSQL, SQL, and Oracle, along with JavaScript, TypeScript, and Angular.',
      'I am currently studying artificial intelligence and exploring how it can complement software development.',
    ],
    folders: ['backend', 'databases', 'frontend', 'learning'],
    place: 'Based in Fortaleza, Ceará, Brazil.',
    shelfAuthors: [
      'Professional profile',
      'Connect',
      'Fitness',
      'Contact',
      'This site',
    ],
    journal: 'Blog',
  },
  es: {
    greeting: '¡Hola, soy Thuan!',
    portraitAlt: 'Retrato ilustrado del tema Astro Terrazzo',
    paragraphs: [
      'Tengo más de 15 años de experiencia en desarrollo de software y vivo en Fortaleza, Brasil. Me gradué del Instituto Federal do Ceará (IFCE).',
      'Java es mi principal lenguaje para el desarrollo backend y también tengo experiencia con Spring. Conozco PostgreSQL, SQL y Oracle, además de JavaScript, TypeScript y Angular.',
      'Actualmente estudio inteligencia artificial y exploro cómo puede complementar el desarrollo de software.',
    ],
    folders: ['backend', 'bases de datos', 'frontend', 'aprendizaje'],
    place: 'En Fortaleza, Ceará, Brasil.',
    shelfAuthors: [
      'Perfil profesional',
      'Conexiones',
      'Actividad física',
      'Contacto',
      'Este sitio',
    ],
    journal: 'Blog',
  },
} satisfies Record<
  Locale,
  {
    greeting: string
    portraitAlt: string
    paragraphs: string[]
    folders: string[]
    place: string
    shelfAuthors: string[]
    journal: string
  }
>

export function getAboutData(locale: string | undefined = LOCALE) {
  const text = copy[getLocale(locale)]
  const INTRO = {
    greeting: text.greeting,
    portrait: '/me.svg',
    portraitAlt: text.portraitAlt,
    paragraphs: text.paragraphs,
  }
  const FOLDERS: Folder[] = [
    { id: '01', category: text.folders[0]!, tools: ['java', 'spring'] },
    {
      id: '02',
      category: text.folders[1]!,
      tools: ['postgresql', 'sql', 'oracle'],
    },
    {
      id: '03',
      category: text.folders[2]!,
      tools: ['javascript', 'typescript', 'angular'],
    },
    {
      id: '04',
      category: text.folders[3]!,
      tools: [locale === 'en' ? 'artificial intelligence' : 'IA'],
    },
  ]
  const PLACES: Place[] = [
    {
      id: 'fortaleza',
      code: 'BR-CE',
      label: 'Fortaleza',
      note: text.place,
      coords: '3.73° S, 38.53° W',
      embed:
        'https://www.openstreetmap.org/export/embed.html?bbox=-38.60%2C-3.80%2C-38.45%2C-3.65&layer=mapnik&marker=-3.7319%2C-38.5267',
      link: 'https://www.openstreetmap.org/?mlat=-3.7319&mlon=-38.5267#map=12/-3.7319/-38.5267',
    },
  ]
  const SHELF: ShelfItem[] = [
    {
      title: 'GitHub',
      author: text.shelfAuthors[0]!,
      category: 'build',
      href: LINKS.github,
      external: true,
    },
    {
      title: 'LinkedIn',
      author: text.shelfAuthors[0]!,
      category: 'build',
      href: LINKS.linkedin,
      external: true,
    },
    {
      title: 'Linktree',
      author: text.shelfAuthors[1]!,
      category: 'life',
      href: LINKS.linktree,
      external: true,
    },
    {
      title: 'Strava',
      author: text.shelfAuthors[2]!,
      category: 'life',
      href: LINKS.strava,
      external: true,
    },
    {
      title: 'Email',
      author: text.shelfAuthors[3]!,
      category: 'life',
      href: LINKS.email,
      external: true,
    },
    {
      title: text.journal,
      author: text.shelfAuthors[4]!,
      category: 'build',
      href: '/blog/',
    },
  ]

  return { INTRO, FOLDERS, PLACES, SHELF }
}
