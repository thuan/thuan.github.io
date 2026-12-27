import type { Experiment } from '@terrazzo/portfolio'
import { getLocale, LOCALE, type Locale } from '@terrazzo/ui/i18n'

type ExperimentCopy = Pick<
  Experiment,
  | 'title'
  | 'kind'
  | 'blurb'
  | 'overview'
  | 'built'
  | 'builtFor'
  | 'capabilities'
  | 'action'
>

const copy = {
  'pt-BR': {
    title: 'Portfólio e blog',
    kind: 'Site pessoal',
    blurb:
      'Um espaço para apresentar meu perfil como profissional de software e publicar artigos sobre software e produtos digitais.',
    overview:
      'Este site reúne minha experiência em engenharia de software, formas de contato e artigos em um só lugar.',
    built:
      'O portfólio usa Astro e o sistema de design Terrazzo para gerar um site estático orientado a conteúdo.',
    builtFor: ['Portfólio', 'Escrita técnica', 'Publicação estática'],
    capabilities: [
      'Conhecer meu perfil e minha experiência em engenharia',
      'Ler artigos em Markdown e MDX',
      'Encontrar formas de falar comigo',
    ],
    action: 'Acessar o blog',
  },
  en: {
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
    action: 'Read the journal',
  },
  es: {
    title: 'Portafolio y blog',
    kind: 'Sitio personal',
    blurb:
      'Un espacio para presentar mi perfil de ingeniería de software y publicar artículos sobre software y productos digitales.',
    overview:
      'Este sitio reúne mi experiencia en ingeniería, formas de contacto y artículos en un solo lugar.',
    built:
      'El portafolio usa Astro y el sistema de diseño Terrazzo para ofrecer un sitio estático basado en contenido.',
    builtFor: ['Portafolio', 'Escritura técnica', 'Publicación estática'],
    capabilities: [
      'Conocer mi perfil y experiencia en ingeniería',
      'Leer artículos en Markdown y MDX',
      'Encontrar formas de contactarme',
    ],
    action: 'Leer el blog',
  },
} satisfies Record<Locale, ExperimentCopy>

export function getExperiments(locale: string | undefined = LOCALE) {
  const text = copy[getLocale(locale)]
  const EXPERIMENTS: Experiment[] = [
    {
      slug: 'portfolio-journal',
      href: '/blog/',
      ...text,
    },
  ]
  return EXPERIMENTS
}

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
