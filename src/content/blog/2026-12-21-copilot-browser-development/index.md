---
title: 'Meu processo atual de desenvolvimento'
description: 'Como desenvolvo e personalizo meu portfólio com Copilot, GitHub Codespaces e Astro-Terrazzo.'
pubDate: '2026-12-21'
lang: 'pt-BR'
tags: ['Copilot', 'IA', 'Desenvolvimento']
---

# Meu processo atual de desenvolvimento

Tenho desenvolvido e personalizado este portfólio com o Copilot no GitHub Codespaces. O ambiente de desenvolvimento funciona na nuvem, então posso trabalhar pelo navegador sem instalar uma IDE local.

O fluxo incremental foi o que mais me surpreendeu. Em vez de tentar resolver o site inteiro de uma vez, faço uma pequena alteração por vez: atualizo os dados do perfil, reviso o resultado, peço um refinamento e sigo para a próxima etapa. Posso inspecionar cada diff e validar as mudanças antes de continuar.

## Alguns exemplos de código

Uma das mudanças foi organizar as tecnologias em dados tipados, mantendo os nomes e suas descrições juntos:

```ts
export const STACK = [
  {
    name: 'Java',
    useCases: ['Linguagem principal', 'Desenvolvimento backend'],
  },
  { name: 'Angular', useCases: ['Frontend', 'Aplicações web'] },
]
```

Também atualizei os aplicativos exibidos na seção de ferramentas do dia a dia da página inicial:

```ts
export const TOOLS = {
  title: 'Ferramentas do dia a dia',
  description: 'Aplicativos que uso para desenvolver, planejar e testar.',
  tools: ['IntelliJ', 'GitHub', 'GitLab', 'Postman'],
}
```

No histórico profissional, uma estrutura de dados tipada mantém cada experiência separada da apresentação visual. Este exemplo é fictício:

```ts
import type { Role } from '@terrazzo/portfolio'

const role: Role = {
  company: 'Company',
  title: 'Senior Java Developer',
  start: 'YYYY-MM',
  skills: ['Java', 'Spring Boot', 'REST APIs'],
}
```

Esses trechos mostram apenas a configuração do portfólio. Não incluí código-fonte nem descrições detalhadas dos projetos internos em que trabalhei.

## Copilot e o ciclo de desenvolvimento

Uso o Copilot com seleção automática de modelo. Como o modelo pode ser escolhido dinamicamente, não atribuo essas mudanças a um modelo específico. O mais importante para mim é o ciclo: descrever uma tarefa específica, revisar as mudanças, executar verificações e testes, visualizar o site e decidir o que melhorar em seguida.

Quando penso em como era começar projetos em 2018, o contraste é marcante. Era comum gastar tempo instalando dependências, configurando uma IDE, integrando o Git e repetindo comandos antes de avançar. Trabalhar no GitHub Codespaces com o Copilot parece mais direto e facilita o foco na próxima melhoria útil.

## O template e os créditos

O ponto de partida visual foi o [Astro-Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo), criado por [Vatsal Trivedi](https://vatsal.xyz/). A demonstração original apresenta Alex Morgan como personagem de exemplo, e faço questão de creditar essa referência como parte do template.

Adaptei o tema ao meu perfil, à minha experiência e às ferramentas que uso. Desenvolver de forma incremental com o Copilot tornou o processo muito mais acessível do que eu esperava.

Estou gostando desse fluxo: uma etapa por vez, com retorno rápido, no GitHub Codespaces e sem precisar instalar uma IDE localmente.
