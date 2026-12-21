---
title: 'Current Development Process'
description: 'Building and personalizing my portfolio with Copilot in GitHub Codespaces and Astro-Terrazzo.'
pubDate: '2026-12-21'
lang: 'en'
tags: ['Copilot', 'AI', 'Development']
---

# Current Development Process

I have been building and personalizing this portfolio with Copilot in GitHub Codespaces. The development environment runs in the cloud, so I can work from the browser without installing a local IDE.

The incremental workflow has been the most surprising part. Instead of trying to solve the whole site at once, I tackle one small change at a time: update the profile data, review the result, ask for a refinement, and then move on. I can inspect each diff and validate the changes before continuing.

## A few code examples

One change was organizing the stack as typed data, so the technology names and their descriptions stay together:

```ts
export const STACK = [
  { name: 'Java', useCases: ['Primary language', 'Backend development'] },
  { name: 'Angular', useCases: ['Frontend', 'Web applications'] },
]
```

I also updated the apps displayed in the home page's current rotation:

```ts
export const TOOLS = {
  title: 'Current rotation',
  description: 'Apps I keep open for development, planning, and testing.',
  tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
}
```

For the work history, a typed data structure keeps each role separate from its visual presentation. This example is anonymized:

```ts
import type { Role } from '@terrazzo/portfolio'

const role: Role = {
  company: 'Company',
  title: 'Senior Java Developer',
  start: 'YYYY-MM',
  skills: ['Java', 'Spring Boot', 'REST APIs'],
}
```

These snippets show portfolio configuration only. I have not included source code or detailed descriptions from the internal projects I worked on.

## Copilot and the development loop

I use Copilot with automatic model selection. The model can be chosen dynamically, so I do not attribute these changes to one fixed model. What matters most to me is the loop: describe a focused task, review the changes, run checks and tests, preview the site, and decide what to improve next.

When I think back to starting projects in 2018, the contrast is striking. It was common to spend time installing dependencies, configuring an IDE, integrating Git, and repeating commands before making much progress. Working in GitHub Codespaces with Copilot feels more direct and makes it easier to focus on the next useful improvement.

## The template and credits

The visual starting point was [Astro-Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo), created by [Vatsal Trivedi](https://vatsal.xyz/). The original demo presents Alex Morgan as its example persona, and I want to credit that reference as part of the template.

I adapted the theme to my profile, experience, and tools. Developing incrementally with Copilot has made the process much more approachable than I expected.

I am enjoying this workflow: one step at a time, with quick feedback, in GitHub Codespaces and without a locally installed IDE.
