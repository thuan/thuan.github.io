---
title: 'Mi flujo de desarrollo actual'
description: 'Cómo desarrollo y personalizo mi portafolio con Copilot, GitHub Codespaces y Astro-Terrazzo.'
pubDate: '2026-12-21'
lang: 'es'
slug: '2026-12-21-copilot-browser-development'
tags: ['Copilot', 'IA', 'Desarrollo']
---

# Mi flujo de desarrollo actual

He estado desarrollando y personalizando este portafolio con Copilot en GitHub Codespaces. El entorno de desarrollo funciona en la nube, así que puedo trabajar desde el navegador sin instalar un IDE local.

El flujo incremental fue lo que más me sorprendió. En lugar de intentar resolver todo el sitio a la vez, hago un pequeño cambio cada vez: actualizo los datos del perfil, reviso el resultado, pido un refinamiento y sigo con el siguiente paso. Puedo inspeccionar cada diff y validar los cambios antes de continuar.

## Algunos ejemplos de código

Uno de los cambios fue organizar las tecnologías como datos tipados, manteniendo juntos sus nombres y descripciones:

```ts
export const STACK = [
  {
    name: 'Java',
    useCases: ['Lenguaje principal', 'Desarrollo backend'],
  },
  { name: 'Angular', useCases: ['Frontend', 'Aplicaciones web'] },
]
```

También actualicé las aplicaciones que aparecen en la sección de herramientas habituales de la página de inicio:

```ts
export const TOOLS = {
  title: 'Herramientas habituales',
  description: 'Aplicaciones que uso para desarrollar, planificar y probar.',
  tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
}
```

En la trayectoria profesional, una estructura de datos tipada mantiene cada experiencia separada de su presentación visual. Este ejemplo es ficticio:

```ts
import type { Role } from '@terrazzo/portfolio'

const role: Role = {
  company: 'Company',
  title: 'Senior Java Developer',
  start: 'YYYY-MM',
  skills: ['Java', 'Spring Boot', 'REST APIs'],
}
```

Estos fragmentos muestran únicamente la configuración del portafolio. No incluí código fuente ni descripciones detalladas de proyectos internos.

## Copilot y el ciclo de desarrollo

Uso Copilot con selección automática de modelo. Como el modelo puede seleccionarse dinámicamente, no atribuyo estos cambios a un modelo específico. Lo más importante para mí es el ciclo: describir una tarea concreta, revisar los cambios, ejecutar verificaciones y pruebas, previsualizar el sitio y decidir qué mejora útil hacer después.

Cuando recuerdo cómo era empezar proyectos en 2018, el contraste es notable. Era común dedicar tiempo a instalar dependencias, configurar un IDE, integrar Git y repetir comandos antes de avanzar. Trabajar en GitHub Codespaces con Copilot parece más directo y facilita centrarse en la siguiente mejora útil.

## La plantilla y los créditos

El punto de partida visual fue [Astro-Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo), creado por [Vatsal Trivedi](https://vatsal.xyz/). La demostración original presenta a Alex Morgan como personaje de ejemplo, y quiero dar crédito a esa referencia como parte de la plantilla.

Adapté el tema a mi perfil, mi experiencia y las herramientas que uso. Desarrollar de forma incremental con Copilot hizo que el proceso fuera mucho más accesible de lo que esperaba.

Me gusta este flujo: un paso a la vez, con respuestas rápidas, en GitHub Codespaces y sin tener que instalar un IDE local.
