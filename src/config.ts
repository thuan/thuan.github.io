/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */
import { getLocale, LOCALE } from '@terrazzo/ui/i18n'

const localized = {
  'pt-BR': {
    description:
      'Engenheiro de software em Fortaleza, Brasil, com mais de 15 anos de experiência em desenvolvimento, com foco em Java e tecnologias web.',
    jobTitle: 'Engenheiro de software',
    nav: [
      { label: 'Sobre', href: '/about/' },
      { label: 'Experiência', href: '/work/' },
      { label: 'Experimentos', href: '/experiments/' },
      { label: 'Blog', href: '/blog/' },
    ],
    pages: {
      about: {
        title: 'Sobre',
        description:
          'Conheça Thuan Nabuco, engenheiro de software em Fortaleza, Brasil, com mais de 15 anos de experiência.',
      },
      work: {
        title: 'Experiência',
        description:
          'Mais de 15 anos de experiência em desenvolvimento de software com Java, bancos de dados relacionais e tecnologias web.',
      },
      experiments: {
        title: 'Experimentos',
        description:
          'Uma seleção de projetos pessoais e repositórios públicos no GitHub.',
      },
      blog: {
        title: 'Blog',
        description: 'Artigos e notas sobre software e produtos digitais.',
      },
    },
  },
  en: {
    description:
      'Software engineer based in Fortaleza, Brazil, with 15+ years of experience focused on Java and web technologies.',
    jobTitle: 'Software Engineer',
    nav: [
      { label: 'About', href: '/about/' },
      { label: 'Work', href: '/work/' },
      { label: 'Experiments', href: '/experiments/' },
      { label: 'Blog', href: '/blog/' },
    ],
    pages: {
      about: {
        title: 'About',
        description:
          'Meet Thuan Nabuco, a software engineer in Fortaleza, Brazil, with 15+ years of experience.',
      },
      work: {
        title: 'Work',
        description:
          '15+ years of software development experience with Java, relational databases, and web technologies.',
      },
      experiments: {
        title: 'Experiments',
        description:
          'A selection of personal projects and public GitHub repositories.',
      },
      blog: {
        title: 'Blog',
        description: 'Articles and notes on software and digital products.',
      },
    },
  },
  es: {
    description:
      'Profesional de software en Fortaleza, Brasil, con más de 15 años de experiencia y enfoque en Java y tecnologías web.',
    jobTitle: 'Ingeniero de software',
    nav: [
      { label: 'Acerca de', href: '/about/' },
      { label: 'Experiencia', href: '/work/' },
      { label: 'Experimentos', href: '/experiments/' },
      { label: 'Blog', href: '/blog/' },
    ],
    pages: {
      about: {
        title: 'Acerca de',
        description:
          'Conoce a Thuan Nabuco, profesional de software en Fortaleza, Brasil, con más de 15 años de experiencia.',
      },
      work: {
        title: 'Experiencia',
        description:
          'Más de 15 años de experiencia en desarrollo de software con Java, bases de datos relacionales y tecnologías web.',
      },
      experiments: {
        title: 'Experimentos',
        description:
          'Una selección de proyectos personales y repositorios públicos en GitHub.',
      },
      blog: {
        title: 'Blog',
        description: 'Artículos y notas sobre software y productos digitales.',
      },
    },
  },
}

export function getSiteCopy(locale: string | undefined = LOCALE) {
  return localized[getLocale(locale)]
}

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Thuan Nabuco',
  description:
    'Engenheiro de software em Fortaleza, Brasil, com mais de 15 anos de experiência em desenvolvimento, com foco em Java e tecnologias web.',
  /** Default author on posts and in feeds. */
  author: 'Thuan Nabuco',
  jobTitle: 'Engenheiro de software',
  /** Letter in the header badge. */
  monogram: 'T',
  /** Letters on generated share images. */
  ogMonogram: 'TN',
  lang: LOCALE,
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: 'https://github.com/thuan/thuan.github.io',
}

export const LINKS = {
  email: 'mailto:thuanabuco@proton.me',
  github: 'https://github.com/thuan',
  linkedin: 'https://www.linkedin.com/in/thuanabuco/',
  linktree: 'https://linktr.ee/thuan',
  strava: 'https://www.strava.com/athletes/thuanabuco',
  traktv: 'https://app.trakt.tv/profile/nauht',
  lastfm: 'https://www.last.fm/user/nauht',
  instagram: 'http://instagram.com/thuanabuco',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'Linktree', href: LINKS.linktree },
  { label: 'Strava', href: LINKS.strava },
]

export const NAV = getSiteCopy(LOCALE).nav

export const PAGES = getSiteCopy(LOCALE).pages
