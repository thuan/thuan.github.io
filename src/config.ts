/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Thuan Nabuco',
  description:
    'Software engineer based in Fortaleza, Brazil, with 15+ years of development experience focused on Java and web technologies.',
  /** Default author on posts and in feeds. */
  author: 'Thuan Nabuco',
  jobTitle: 'Software Engineer',
  /** Letter in the header badge. */
  monogram: 'T',
  /** Letters on generated share images. */
  ogMonogram: 'TN',
  lang: 'en',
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

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/work/' },
  { label: 'Experiments', href: '/experiments/' },
  { label: 'Journal', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'About Thuan Nabuco, a software engineer with 15+ years of experience based in Fortaleza, Brazil.',
  },
  work: {
    title: 'Work',
    description:
      '15+ years of software development experience with Java, relational databases, and web technologies.',
  },
  experiments: {
    title: 'Experiments',
    description:
      'A selection of personal experiments and public GitHub repositories.',
  },
  blog: {
    title: 'Journal',
    description: 'Articles and notes on software and digital products.',
  },
}
