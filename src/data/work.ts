import type { Highlight, Role } from '@terrazzo/portfolio'

/** Shown under the Work page title. */
export const FOCUS_AREAS =
  '15+ years of software development experience, with Java as my primary language, experience in Spring-based systems, relational data with PostgreSQL, SQL, and Oracle, JavaScript and TypeScript with Angular, and ongoing study of AI.'

/** Keep this timeline limited to verified role details. */
export const ROLES: Role[] = [
  {
    company: 'Stefanini Brasil',
    title: 'Senior Systems Analyst',
    start: '2026-01',
    summary:
      "Maintain a legacy system using Java EE, VRaptor, JSF, and Oracle. Handle senior-level work requests and deliver results that meet the team's expectations.",
    skills: ['Java', 'Java EE', 'VRaptor', 'JSF', 'Oracle'],
  },
  {
    company: 'Banco BV',
    title: 'Senior Java Developer',
    start: '2024-04',
    end: '2025-08',
    summary:
      'Developed and maintained Java services and APIs, supporting integrations and data persistence. Contributed to code reviews, automated testing, and continuous integration.',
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
    title: 'Senior Java Developer',
    start: '2023-07',
    end: '2024-03',
    summary:
      'Led a team in developing and maintaining a business platform, contributing to feature delivery, performance improvements, and complex issue resolution.',
    skills: ['Java', 'Spring', 'Angular'],
  },
  {
    company: 'G&P Projetos e Sistemas',
    title: 'Senior Java Developer',
    start: '2022-09',
    end: '2023-07',
    summary:
      'Contributed to Java backend development, focusing on code quality, application security, and scalable service delivery.',
    skills: ['Java', 'Spring Boot', 'Spring Data', 'Spring Security'],
  },
  {
    company: 'Itegra Tecnologia e Soluções Inteligentes',
    title: 'Senior Full-stack Developer',
    start: '2021-03',
    end: '2022-02',
    summary:
      'Led full-stack development work, coordinating implementation and delivery against product requirements and deadlines.',
    skills: ['Java', 'Spring Boot', 'Spring Data', 'Spring MVC'],
  },
  {
    company: 'Pathfind',
    title: 'Senior Full-stack Developer',
    start: '2020-03',
    end: '2021-03',
    summary:
      'Contributed to full-stack application development, combining Java and Spring backend work with Angular and TypeScript, including performance and usability improvements.',
    skills: ['Java', 'Spring', 'Angular', 'TypeScript'],
  },
]

export const CERTIFICATIONS = [
  {
    title: 'English proficiency · B2',
    issuer: 'Casa de Cultura Britânica, Universidade Federal do Ceará (UFC)',
  },
]

export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Java',
    context: 'Primary stack',
    problem:
      'Backend services need a clear, maintainable foundation to support product requirements.',
    approach:
      'Java is my primary language for backend development, with experience in Spring.',
    result:
      'Backend development with Java is the central focus of my engineering profile.',
    stack: ['Java', 'Backend'],
  },
  {
    title: 'Relational databases',
    context: 'Database knowledge',
    problem:
      'Working with persistent data calls for a solid understanding of relational databases and SQL.',
    approach: 'I have knowledge of PostgreSQL, SQL in general, and Oracle.',
    result: 'This database knowledge complements my backend development work.',
    stack: ['PostgreSQL', 'SQL', 'Oracle'],
  },
  {
    title: 'Frontend & AI',
    context: 'Experience and learning',
    problem:
      'Software work also benefits from understanding the tools and technologies around the backend.',
    approach:
      'I have experience with JavaScript, TypeScript, and Angular, and I am currently studying AI.',
    result:
      'I continue to grow my skills across frontend development and emerging AI applications.',
    stack: ['JavaScript', 'TypeScript', 'Angular', 'AI'],
  },
]
