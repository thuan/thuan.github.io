import type { Experiment } from '@terrazzo/portfolio'

/** Each entry gets a card on /experiments/ and a page at /experiments/{slug}/. */
export const EXPERIMENTS: Experiment[] = [
  {
    slug: 'portfolio-journal',
    title: 'Portfolio & journal',
    kind: 'Personal website',
    blurb:
      'A home for my software engineering profile and articles about software and digital products.',
    overview:
      'This site brings together my engineering focus, contact links, and writing in one place.',
    built:
      'The portfolio uses Astro and the Terrazzo design system to deliver a static, content-driven site.',
    builtFor: ['Portfolio', 'Technical writing', 'Static publishing'],
    capabilities: [
      'Browse my profile and engineering focus',
      'Read Markdown and MDX articles',
      'Find ways to contact me',
    ],
    href: '/blog/',
    action: 'Read the journal',
  },
]

/** Original public repositories; forks are available through the profile link. */
export const PUBLIC_REPOSITORIES = [
  { name: 'thuan.github.io', href: 'https://github.com/thuan/thuan.github.io' },
  { name: 'thuan', href: 'https://github.com/thuan/thuan' },
  {
    name: 'validation-producer',
    href: 'https://github.com/thuan/validation-producer',
  },
  {
    name: 'validation-persistence',
    href: 'https://github.com/thuan/validation-persistence',
  },
  {
    name: 'validation-consumer',
    href: 'https://github.com/thuan/validation-consumer',
  },
  { name: 'data-augmenter', href: 'https://github.com/thuan/data-augmenter' },
  { name: 'auditcom', href: 'https://github.com/thuan/auditcom' },
  { name: 'ruleservice', href: 'https://github.com/thuan/ruleservice' },
  { name: 'document-parser', href: 'https://github.com/thuan/document-parser' },
  { name: 'svelte', href: 'https://github.com/thuan/svelte' },
  {
    name: 'monografia-ees-abntex2',
    href: 'https://github.com/thuan/monografia-ees-abntex2',
  },
  { name: 'jasmine-ees', href: 'https://github.com/thuan/jasmine-ees' },
  { name: 'sda-android', href: 'https://github.com/thuan/sda-android' },
  { name: 'monografia-ees', href: 'https://github.com/thuan/monografia-ees' },
  { name: 'titanium-ees', href: 'https://github.com/thuan/titanium-ees' },
  { name: 'phonegap-ees', href: 'https://github.com/thuan/phonegap-ees' },
  { name: 'predsci', href: 'https://github.com/thuan/predsci' },
  {
    name: 'j2eePatterns-ees',
    href: 'https://github.com/thuan/j2eePatterns-ees',
  },
  {
    name: 'projetoPesquisa-ees',
    href: 'https://github.com/thuan/projetoPesquisa-ees',
  },
  {
    name: 'designPatterns-ees',
    href: 'https://github.com/thuan/designPatterns-ees',
  },
  { name: 'try_git', href: 'https://github.com/thuan/try_git' },
] as const
