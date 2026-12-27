import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { unified } from '@astrojs/markdown-remark'
import tailwindcss from '@tailwindcss/vite'
import { LOCALE, LOCALES } from './packages/ui/i18n.ts'
import { rehypeLinksNewTab, rehypeMermaidPre } from './packages/blog/rehype.ts'

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: LOCALES.map(({ code }) => code),
    defaultLocale: LOCALE,
    routing: { prefixDefaultLocale: false },
  },
  // Your deployed URL. Used for canonical links, the sitemap, RSS and share images.
  site: process.env.SITE_URL || 'https://thuan.github.io',
  // Set when the site lives under a path, e.g. '/my-repo' on GitHub project pages.
  base: process.env.BASE_PATH || undefined,
  redirects: {
    '/contact': '/#contact',
    '/pt-br': '/',
    '/posts': '/blog',
    '/projects': '/experiments',
    '/tags': '/blog',
    '/tags/copilot': '/blog/tags/copilot',
    '/tags/desenvolvimento': '/blog/tags/desenvolvimento',
    '/tags/ia': '/blog/tags/ia',
    '/tags/java': '/blog',
    '/tags/pessoal': '/blog/tags/pessoal',
    '/tags/devolio': '/blog',
    '/tags/dummy-tag': '/blog',
    '/tags/guide': '/blog',
    '/tags/lorem-ipsum': '/blog',
    '/tags/markdown': '/blog',
    '/2022-07-08-first-post': '/blog',
    '/2022-07-15-second-post': '/blog',
    '/2022-07-2-third-post': '/blog',
    '/2023-08-16-sagittis-purus': '/blog',
    '/2023-08-17-lorem-ipsum': '/blog',
    '/2024-08-17-using-mdx': '/blog',
    '/2024-08-18-markdown-style-guide': '/blog',
    '/2024-08-28-initial': '/blog',
    '/2026-12-21-copilot-browser-development':
      '/blog/2026-12-21-copilot-browser-development',
  },
  integrations: [mdx(), sitemap()],
  // Keep HTML whitespace rules: text split across lines keeps its space.
  compressHTML: true,
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    processor: unified({
      rehypePlugins: [rehypeMermaidPre, rehypeLinksNewTab],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['mermaid'] },
  },
})
