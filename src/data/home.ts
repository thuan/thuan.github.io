import { LINKS, SITE } from '../config.ts'
import { getLocale, LOCALE, type Locale } from '@terrazzo/ui/i18n'
import type { IconLink } from '@terrazzo/portfolio'

const copy = {
  'pt-BR': {
    eyebrow: 'Engenheiro de software · Java',
    statement:
      'Desenvolvo software há mais de 15 anos, com foco em Java e tecnologias web.',
    primary: 'Conheça minha experiência',
    secondary: 'Sobre mim',
    location: 'Em Fortaleza, Brasil 🇧🇷',
    experience: 'Experiência',
    focus: 'Foco',
    based: 'Local',
    engineer: 'Engenheiro de software · Java',
    building: 'Desenvolvimento backend com Java.',
    exploring: [
      'Angular',
      'Bancos de dados relacionais',
      'Inteligência artificial',
    ],
    updated: 'Dezembro de 2026',
    featuredDescription:
      'Minha principal linguagem para desenvolvimento backend, com experiência em Spring, bancos de dados e tecnologias web.',
    featuredCaption: 'Principal tecnologia',
    learning: 'Em aprendizado',
    ai: 'Inteligência artificial',
    aiSummary:
      'Estudando IA e explorando como ela pode complementar o desenvolvimento de software.',
    aiTags: ['IA', 'Estudos', 'Exploração'],
    selectedWork: 'Trabalhos em destaque',
    themes: [
      'Sistemas de design',
      'Aplicações web',
      'Painéis',
      'Ferramentas para desenvolvimento',
    ],
    viewWork: 'Ver experiência',
    useCases: [
      ['Linguagem principal', 'Desenvolvimento backend'],
      ['Framework principal', 'Serviços backend'],
      ['Bancos de dados', 'SQL'],
      ['Banco de dados relacional', 'SQL'],
      ['Frontend', 'Aplicações web'],
      ['Desenvolvimento web', 'Aplicações tipadas'],
      ['Desenvolvimento web', 'Código de aplicações'],
      ['Documentos técnicos', 'Editoração'],
      ['Estrutura web', 'Marcação'],
      ['Folhas de estilo', 'Design visual'],
      ['Contêineres', 'Ambientes de desenvolvimento'],
      ['Mensageria', 'Comunicação assíncrona'],
    ],
    toolsTitle: 'Ferramentas do dia a dia',
    toolsDescription:
      'Aplicativos que uso para desenvolver, planejar e testar.',
    life: 'Fora do código',
    interests: ['Atividade física', 'Filmes', 'Música', 'Viagens'],
    lifeCaption: 'Você me encontra no Strava, Trakt, Last.fm e Instagram.',
    contactHeading: 'Tem um projeto em mente?',
    contactSubheading: 'Vamos criar algo útil.',
    contactAction: 'Fale comigo por e-mail',
  },
  en: {
    eyebrow: 'Software engineer · Java',
    statement:
      'I build software with 15+ years of experience, focused on Java and web technologies.',
    primary: 'Explore my experience',
    secondary: 'About me',
    location: 'Based in Fortaleza, Brazil 🇧🇷',
    experience: 'Experience',
    focus: 'Focus',
    based: 'Based',
    engineer: 'Software engineer · Java',
    building: 'Backend development with Java.',
    exploring: ['Angular', 'Relational databases', 'Artificial intelligence'],
    updated: 'December 2026',
    featuredDescription:
      'My primary language for backend development, supported by experience with Spring, databases, and web technologies.',
    featuredCaption: 'Primary stack',
    learning: 'Learning',
    ai: 'Artificial intelligence',
    aiSummary:
      'Currently studying AI and exploring how it can complement software development.',
    aiTags: ['AI', 'Study', 'Exploration'],
    selectedWork: 'Selected work',
    themes: ['Design systems', 'Web apps', 'Dashboards', 'Developer tools'],
    viewWork: 'View work',
    useCases: [
      ['Primary language', 'Backend development'],
      ['Primary framework', 'Backend services'],
      ['Database knowledge', 'SQL'],
      ['Relational database', 'SQL'],
      ['Frontend', 'Web applications'],
      ['Web development', 'Typed applications'],
      ['Web development', 'Application code'],
      ['Technical documents', 'Typesetting'],
      ['Web structure', 'Markup'],
      ['Stylesheets', 'Visual design'],
      ['Containers', 'Development environments'],
      ['Message broker', 'Asynchronous messaging'],
    ],
    toolsTitle: 'Current toolkit',
    toolsDescription:
      'Apps I keep open for development, planning, and testing.',
    life: 'Life outside code',
    interests: ['Fitness', 'Movies', 'Music', 'Travel'],
    lifeCaption: 'Find me on Strava, Trakt, Last.fm, and Instagram.',
    contactHeading: 'Have a project in mind?',
    contactSubheading: "Let's build something useful.",
    contactAction: 'Email me',
  },
  es: {
    eyebrow: 'Ingeniero de software · Java',
    statement:
      'Desarrollo software desde hace más de 15 años, con enfoque en Java y tecnologías web.',
    primary: 'Conoce mi experiencia',
    secondary: 'Acerca de mí',
    location: 'En Fortaleza, Brasil 🇧🇷',
    experience: 'Experiencia',
    focus: 'Enfoque',
    based: 'Ubicación',
    engineer: 'Ingeniero de software · Java',
    building: 'Desarrollo backend con Java.',
    exploring: [
      'Angular',
      'Bases de datos relacionales',
      'Inteligencia artificial',
    ],
    updated: 'Diciembre de 2026',
    featuredDescription:
      'Mi principal lenguaje para el desarrollo backend, con experiencia en Spring, bases de datos y tecnologías web.',
    featuredCaption: 'Tecnología principal',
    learning: 'En aprendizaje',
    ai: 'Inteligencia artificial',
    aiSummary:
      'Estudio IA y exploro cómo puede complementar el desarrollo de software.',
    aiTags: ['IA', 'Estudio', 'Exploración'],
    selectedWork: 'Trabajos destacados',
    themes: [
      'Sistemas de diseño',
      'Aplicaciones web',
      'Paneles',
      'Herramientas para desarrolladores',
    ],
    viewWork: 'Ver experiencia',
    useCases: [
      ['Lenguaje principal', 'Desarrollo backend'],
      ['Framework principal', 'Servicios backend'],
      ['Conocimientos de bases de datos', 'SQL'],
      ['Base de datos relacional', 'SQL'],
      ['Frontend', 'Aplicaciones web'],
      ['Desarrollo web', 'Aplicaciones tipadas'],
      ['Desarrollo web', 'Código de aplicaciones'],
      ['Documentos técnicos', 'Composición tipográfica'],
      ['Estructura web', 'Marcado'],
      ['Hojas de estilo', 'Diseño visual'],
      ['Contenedores', 'Entornos de desarrollo'],
      ['Mensajería', 'Comunicación asíncrona'],
    ],
    toolsTitle: 'Herramientas habituales',
    toolsDescription:
      'Aplicaciones que uso para desarrollar, planificar y probar.',
    life: 'Fuera del código',
    interests: ['Actividad física', 'Películas', 'Música', 'Viajes'],
    lifeCaption: 'Estoy en Strava, Trakt, Last.fm e Instagram.',
    contactHeading: '¿Tienes un proyecto en mente?',
    contactSubheading: 'Construyamos algo útil.',
    contactAction: 'Escríbeme por correo',
  },
} satisfies Record<
  Locale,
  {
    eyebrow: string
    statement: string
    primary: string
    secondary: string
    location: string
    experience: string
    focus: string
    based: string
    engineer: string
    building: string
    exploring: string[]
    updated: string
    featuredDescription: string
    featuredCaption: string
    learning: string
    ai: string
    aiSummary: string
    aiTags: string[]
    selectedWork: string
    themes: string[]
    viewWork: string
    useCases: string[][]
    toolsTitle: string
    toolsDescription: string
    life: string
    interests: string[]
    lifeCaption: string
    contactHeading: string
    contactSubheading: string
    contactAction: string
  }
>

const STACK_NAMES = [
  'Java',
  'Spring',
  'Oracle',
  'PostgreSQL',
  'Angular',
  'TypeScript',
  'JavaScript',
  'LaTeX',
  'HTML5',
  'CSS3',
  'Docker',
  'RabbitMQ',
]

export function getHomeData(locale: string | undefined = LOCALE) {
  const text = copy[getLocale(locale)]
  const interests: IconLink[] = (
    [
      { href: LINKS.strava, external: true, icon: 'activity' },
      { href: LINKS.traktv, external: true, icon: 'film' },
      { href: LINKS.lastfm, external: true, icon: 'music' },
      { href: LINKS.instagram, external: true, icon: 'plane' },
    ] as const
  ).map((interest, index) => ({
    ...interest,
    label: text.interests[index]!,
  }))

  return {
    IDENTITY: {
      eyebrow: text.eyebrow,
      name: SITE.title,
      statement: text.statement,
      primary: { label: text.primary, href: '/work/' },
      secondary: { label: text.secondary, href: '/about/' },
      location: { label: text.location, href: '/about/#place' },
      meta: [
        { label: text.experience, value: '15+ years' },
        { label: text.focus, value: 'Java' },
        { label: text.based, value: 'Fortaleza, BR' },
      ],
    },
    NOW: {
      role: text.engineer,
      building: text.building,
      exploring: text.exploring,
      updated: text.updated,
    },
    FEATURED: {
      name: 'Java',
      description: text.featuredDescription,
      tags: ['Java', 'Backend', 'APIs'],
      caption: text.featuredCaption,
      href: '/work/',
    },
    BUILDING: {
      status: text.learning,
      title: text.ai,
      summary: text.aiSummary,
      tags: text.aiTags,
      href: '/about/',
    },
    SELECTED_WORK: {
      title: text.selectedWork,
      themes: text.themes.map((label, index) => ({
        label,
        icon: ['layers', 'network', 'chart', 'terminal'][index] as
          'layers' | 'network' | 'chart' | 'terminal',
      })),
      href: '/work/',
      action: text.viewWork,
    },
    STACK: STACK_NAMES.map((name, index) => ({
      name,
      useCases: text.useCases[index]!,
    })),
    TOOLS: {
      title: text.toolsTitle,
      description: text.toolsDescription,
      tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
    },
    LIFE: {
      title: text.life,
      interests,
      caption: text.lifeCaption,
    },
    CONTACT: {
      href: LINKS.email,
      heading: text.contactHeading,
      subheading: text.contactSubheading,
      action: text.contactAction,
    },
  }
}
