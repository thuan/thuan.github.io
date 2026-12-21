import { LINKS, SITE } from '../config.ts'
import type { IconLink } from '@terrazzo/portfolio'

export const IDENTITY = {
  eyebrow: 'Software engineer · Java',
  name: SITE.title,
  statement:
    'I build software with 15+ years of development experience, focused on Java and web technologies.',
  primary: { label: 'Explore my focus', href: '/work/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in Fortaleza, Brazil 🇧🇷', href: '/about/#place' },
  meta: [
    { label: 'Experience', value: '15+ years' },
    { label: 'Focus', value: 'Java' },
    { label: 'Based', value: 'Fortaleza, BR' },
  ],
}

export const NOW = {
  role: 'Software engineer · Java',
  building: 'Backend development with Java.',
  exploring: ['Angular', 'Relational databases', 'Artificial intelligence'],
  updated: 'December 2026',
}

export const FEATURED = {
  name: 'Java',
  description:
    'My primary language for backend development, supported by experience across Spring, databases, and web technologies.',
  tags: ['Java', 'Backend', 'APIs'],
  caption: 'Primary stack',
  href: '/work/',
}

export const BUILDING = {
  status: 'Learning',
  title: 'Artificial intelligence',
  summary:
    'Currently studying AI and exploring how it can complement software development.',
  tags: ['AI', 'Study', 'Exploration'],
  href: '/about/',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  themes: [
    { label: 'Design Systems', icon: 'layers' },
    { label: 'Web Apps', icon: 'network' },
    { label: 'Dashboards', icon: 'chart' },
    { label: 'Developer Tools', icon: 'terminal' },
  ] as const,
  href: '/work/',
  action: 'View work',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'Java', useCases: ['Primary language', 'Backend development'] },
  { name: 'Spring', useCases: ['Primary framework', 'Backend services'] },
  { name: 'Oracle', useCases: ['Database knowledge', 'SQL'] },
  { name: 'PostgreSQL', useCases: ['Relational database', 'SQL'] },
  { name: 'Angular', useCases: ['Frontend', 'Web applications'] },
  { name: 'TypeScript', useCases: ['Web development', 'Typed applications'] },
  { name: 'JavaScript', useCases: ['Web development', 'Application code'] },
  { name: 'LaTeX', useCases: ['Technical documents', 'Typesetting'] },
  { name: 'HTML5', useCases: ['Web structure', 'Markup'] },
  { name: 'CSS3', useCases: ['Stylesheets', 'Visual design'] },
  { name: 'Docker', useCases: ['Containers', 'Development environments'] },
  { name: 'RabbitMQ', useCases: ['Message broker', 'Asynchronous messaging'] },
]

export const TOOLS = {
  title: 'Current rotation',
  description: 'Apps I keep open for development, planning, and testing.',
  tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
}

export const LIFE = {
  title: 'Lifestyle outside code',
  interests: [
    {
      label: 'Fitness',
      href: LINKS.strava,
      external: true,
      icon: 'activity',
    },
    {
      label: 'Movies',
      href: LINKS.traktv,
      external: true,
      icon: 'film',
    },
    {
      label: 'Music',
      href: LINKS.lastfm,
      external: true,
      icon: 'music',
    },
    {
      label: 'Travel',
      href: LINKS.instagram,
      external: true,
      icon: 'plane',
    },
  ] satisfies IconLink[],
  caption: 'Find me on Strava, Trakt, Last.fm, and Instagram.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Have a project in mind?',
  subheading: "Let's build something useful.",
  action: 'Email me',
}
