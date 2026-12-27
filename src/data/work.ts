import type { Highlight, Role } from '@terrazzo/portfolio'
import { getLocale, LOCALE, type Locale } from '@terrazzo/ui/i18n'

const roleBase = [
  {
    company: 'Stefanini Brasil',
    start: '2026-01',
    skills: ['Java', 'Java EE', 'VRaptor', 'JSF', 'Oracle'],
  },
  {
    company: 'Banco BV',
    start: '2024-04',
    end: '2025-08',
    skills: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'Apache Camel',
      'JPA / Hibernate',
      'OpenAPI',
    ],
  },
  {
    company: 'Sistema OCB',
    start: '2023-07',
    end: '2024-03',
    skills: ['Java', 'Spring', 'Angular'],
  },
  {
    company: 'G&P Projetos e Sistemas',
    start: '2022-09',
    end: '2023-07',
    skills: ['Java', 'Spring Boot', 'Spring Data', 'Spring Security'],
  },
  {
    company: 'Itegra Tecnologia e Soluções Inteligentes',
    start: '2021-03',
    end: '2022-02',
    skills: ['Java', 'Spring Boot', 'Spring Data', 'Spring MVC'],
  },
  {
    company: 'Pathfind',
    start: '2020-03',
    end: '2021-03',
    skills: ['Java', 'Spring', 'Angular', 'TypeScript'],
  },
]

const copy = {
  'pt-BR': {
    focus:
      'Mais de 15 anos de experiência em desenvolvimento de software, com Java como linguagem principal, experiência em sistemas com Spring, bancos de dados relacionais como PostgreSQL e Oracle, SQL, JavaScript e TypeScript com Angular, além de estudos contínuos em IA.',
    roleTitles: [
      'Analista de Sistemas Sênior',
      'Desenvolvedor Java Sênior',
      'Desenvolvedor Java Sênior',
      'Desenvolvedor Java Sênior',
      'Desenvolvedor Full Stack Sênior',
      'Desenvolvedor Full Stack Sênior',
    ],
    roleSummaries: [
      'Manutenção de sistema legado com Java EE, VRaptor, JSF e Oracle. Atendimento de demandas de nível sênior e entrega de soluções alinhadas às expectativas da equipe.',
      'Desenvolvimento e manutenção de serviços e APIs Java, integrações e persistência de dados. Participação em revisões de código, testes automatizados e integração contínua.',
      'Liderança de equipe no desenvolvimento e manutenção de uma plataforma de negócios, contribuindo para a entrega de funcionalidades, melhorias de desempenho e resolução de problemas complexos.',
      'Desenvolvimento backend com Java, com foco em qualidade de código, segurança de aplicações e entrega de serviços escaláveis.',
      'Liderança no desenvolvimento full stack, coordenando a implementação e a entrega de acordo com os requisitos e prazos do produto.',
      'Desenvolvimento de aplicações full stack, combinando backend com Java e Spring e frontend com Angular e TypeScript, incluindo melhorias de desempenho e usabilidade.',
    ],
    certificate: 'Proficiência em inglês · B2',
    highlights: [
      {
        title: 'Java',
        context: 'Principal tecnologia',
        problem:
          'Serviços backend precisam de uma base clara e sustentável para atender aos requisitos dos produtos.',
        approach:
          'Java é minha principal linguagem para backend, com experiência em Spring.',
        result:
          'O desenvolvimento backend com Java é o foco central do meu perfil profissional.',
      },
      {
        title: 'Bancos de dados relacionais',
        context: 'Conhecimento em bancos de dados',
        problem:
          'Trabalhar com dados persistentes exige uma boa compreensão de bancos de dados relacionais e SQL.',
        approach: 'Tenho conhecimento em PostgreSQL, SQL e Oracle.',
        result:
          'Esse conhecimento complementa meu trabalho com desenvolvimento backend.',
      },
      {
        title: 'Frontend e IA',
        context: 'Experiência e aprendizado',
        problem:
          'O desenvolvimento de software também se beneficia da compreensão das tecnologias que complementam o backend.',
        approach:
          'Tenho experiência com JavaScript, TypeScript e Angular, e atualmente estudo IA.',
        result:
          'Continuo desenvolvendo minhas habilidades em frontend e em aplicações emergentes de IA.',
      },
    ],
  },
  en: {
    focus:
      '15+ years of software development experience, with Java as my primary language, experience in Spring-based systems, relational databases such as PostgreSQL and Oracle, SQL, JavaScript, and TypeScript with Angular, plus ongoing AI study.',
    roleTitles: [
      'Senior Systems Analyst',
      'Senior Java Developer',
      'Senior Java Developer',
      'Senior Java Developer',
      'Senior Full-stack Developer',
      'Senior Full-stack Developer',
    ],
    roleSummaries: [
      'Maintain a legacy system using Java EE, VRaptor, JSF, and Oracle. Handle senior-level work requests and deliver results that meet the team’s expectations.',
      'Developed and maintained Java services and APIs, integrations, and data persistence. Contributed to code reviews, automated testing, and continuous integration.',
      'Led a team developing and maintaining a business platform, contributing to feature delivery, performance improvements, and complex issue resolution.',
      'Contributed to Java backend development, focusing on code quality, application security, and scalable service delivery.',
      'Led full-stack development work, coordinating implementation and delivery against product requirements and deadlines.',
      'Contributed to full-stack application development, combining Java and Spring backend work with Angular and TypeScript, including performance and usability improvements.',
    ],
    certificate: 'English proficiency · B2',
    highlights: [
      {
        title: 'Java',
        context: 'Primary stack',
        problem:
          'Backend services need a clear, maintainable foundation to support product requirements.',
        approach:
          'Java is my primary language for backend development, with experience in Spring.',
        result:
          'Backend development with Java is the central focus of my engineering profile.',
      },
      {
        title: 'Relational databases',
        context: 'Database knowledge',
        problem:
          'Working with persistent data calls for a solid understanding of relational databases and SQL.',
        approach: 'I have knowledge of PostgreSQL, SQL, and Oracle.',
        result:
          'This database knowledge complements my backend development work.',
      },
      {
        title: 'Frontend & AI',
        context: 'Experience and learning',
        problem:
          'Software work also benefits from understanding the technologies that complement backend systems.',
        approach:
          'I have experience with JavaScript, TypeScript, and Angular, and I am currently studying AI.',
        result:
          'I continue to grow my skills across frontend development and emerging AI applications.',
      },
    ],
  },
  es: {
    focus:
      'Más de 15 años de experiencia en desarrollo de software, con Java como lenguaje principal, experiencia en sistemas con Spring, bases de datos relacionales como PostgreSQL y Oracle, SQL, JavaScript y TypeScript con Angular, además de estudios continuos de IA.',
    roleTitles: [
      'Analista sénior de sistemas',
      'Desarrollador sénior de Java',
      'Desarrollador sénior de Java',
      'Desarrollador sénior de Java',
      'Desarrollador sénior full stack',
      'Desarrollador sénior full stack',
    ],
    roleSummaries: [
      'Mantenimiento de un sistema heredado con Java EE, VRaptor, JSF y Oracle. Atención de solicitudes de nivel sénior y entrega de soluciones que cumplen las expectativas del equipo.',
      'Desarrollo y mantenimiento de servicios y API de Java, integraciones y persistencia de datos. Participación en revisiones de código, pruebas automatizadas e integración continua.',
      'Liderazgo de un equipo en el desarrollo y mantenimiento de una plataforma empresarial, contribuyendo a la entrega de funcionalidades, mejoras de rendimiento y resolución de problemas complejos.',
      'Desarrollo backend con Java, con enfoque en la calidad del código, la seguridad de las aplicaciones y la entrega de servicios escalables.',
      'Liderazgo del desarrollo full stack, coordinando la implementación y entrega según los requisitos y plazos del producto.',
      'Desarrollo de aplicaciones full stack, combinando backend con Java y Spring y frontend con Angular y TypeScript, incluidas mejoras de rendimiento y usabilidad.',
    ],
    certificate: 'Dominio del inglés · B2',
    highlights: [
      {
        title: 'Java',
        context: 'Tecnología principal',
        problem:
          'Los servicios backend necesitan una base clara y sostenible para cumplir los requisitos de los productos.',
        approach:
          'Java es mi principal lenguaje para backend y tengo experiencia con Spring.',
        result:
          'El desarrollo backend con Java es el enfoque central de mi perfil profesional.',
      },
      {
        title: 'Bases de datos relacionales',
        context: 'Conocimientos de bases de datos',
        problem:
          'Trabajar con datos persistentes requiere una comprensión sólida de las bases de datos relacionales y SQL.',
        approach: 'Conozco PostgreSQL, SQL y Oracle.',
        result:
          'Estos conocimientos complementan mi trabajo de desarrollo backend.',
      },
      {
        title: 'Frontend e IA',
        context: 'Experiencia y aprendizaje',
        problem:
          'El desarrollo de software también se beneficia de comprender las tecnologías que complementan el backend.',
        approach:
          'Tengo experiencia con JavaScript, TypeScript y Angular, y actualmente estudio IA.',
        result:
          'Sigo ampliando mis habilidades en frontend y en aplicaciones emergentes de IA.',
      },
    ],
  },
} satisfies Record<
  Locale,
  {
    focus: string
    roleTitles: string[]
    roleSummaries: string[]
    certificate: string
    highlights: {
      title: string
      context: string
      problem: string
      approach: string
      result: string
    }[]
  }
>

export function getWorkData(locale: string | undefined = LOCALE) {
  const text = copy[getLocale(locale)]
  const ROLES: Role[] = roleBase.map((role, index) => ({
    ...role,
    title: text.roleTitles[index]!,
    summary: text.roleSummaries[index]!,
  }))
  const CERTIFICATIONS = [
    {
      title: text.certificate,
      issuer: 'Casa de Cultura Britânica, Universidade Federal do Ceará (UFC)',
    },
  ]
  const HIGHLIGHTS: Highlight[] = text.highlights.map((highlight, index) => ({
    ...highlight,
    stack: [
      ['Java', 'Backend'],
      ['PostgreSQL', 'SQL', 'Oracle'],
      ['JavaScript', 'TypeScript', 'Angular', 'AI'],
    ][index]!,
  }))
  return { FOCUS_AREAS: text.focus, ROLES, CERTIFICATIONS, HIGHLIGHTS }
}
