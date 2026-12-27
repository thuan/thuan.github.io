---
title: 'My current development workflow'
description: 'How I build and customize my portfolio with Copilot, GitHub Codespaces, and Astro-Terrazzo.'
pubDate: '2026-12-21'
lang: 'en'
slug: '2026-12-21-copilot-browser-development'
tags: ['Copilot', 'AI', 'Development']
---

# My current development workflow

I have been building and customizing this portfolio with Copilot in GitHub Codespaces. The development environment runs in the cloud, so I can work in a browser without installing a local IDE.

The incremental workflow surprised me the most. Instead of trying to solve the whole site at once, I make one small change at a time: update profile data, review the result, request a refinement, and move to the next step. I can inspect every diff and validate changes before continuing.

## A few code examples

One change was organizing technologies as typed data, keeping their names and descriptions together:

```ts
export const STACK = [
  {
    name: 'Java',
    useCases: ['Primary language', 'Backend development'],
  },
  { name: 'Angular', useCases: ['Frontend', 'Web applications'] },
]
```

I also updated the applications shown in the everyday tools section of the home page:

```ts
export const TOOLS = {
  title: 'Everyday tools',
  description: 'Apps I use to develop, plan, and test.',
  tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
}
```

In the work history, a typed data structure keeps each experience separate from its visual presentation. This example is fictional:

```ts
import type { Role } from '@terrazzo/portfolio'

const role: Role = {
  company: 'Company',
  title: 'Senior Java Developer',
  start: 'YYYY-MM',
  skills: ['Java', 'Spring Boot', 'REST APIs'],
}
```

These snippets show only the portfolio configuration. I have not included source code or detailed descriptions of internal projects.

## Copilot and the development cycle

I use Copilot with automatic model selection. Since the model can be selected dynamically, I do not attribute these changes to a specific model. The important part for me is the cycle: describe a specific task, review the changes, run checks and tests, preview the site, and decide what useful improvement to make next.

When I think about starting projects in 2018, the contrast is striking. It was common to spend time installing dependencies, configuring an IDE, setting up Git, and repeating commands before making progress. Working in GitHub Codespaces with Copilot feels more direct and makes it easier to focus on the next useful improvement.

## The template and credits

The visual starting point was [Astro-Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo), created by [Vatsal Trivedi](https://vatsal.xyz/). The original demo features Alex Morgan as a sample character, and I want to credit that reference as part of the template.

I adapted the theme to my profile, experience, and the tools I use. Building incrementally with Copilot has made the process much more accessible than I expected.

I am enjoying this workflow: one step at a time, with quick feedback, in GitHub Codespaces and without needing to install a local IDE.
