/** Share images for every page, rendered at build time: /og/{path}.png */
import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'
import { getAllTags, isListedPost, toBlogPostSummary } from '@terrazzo/blog'
import { renderOgPng, type OgImage } from '@terrazzo/seo'
import { getSiteCopy, SITE } from '../../config.ts'
import { getExperiments } from '../../data/experiments.ts'
import { LOCALE, LOCALES } from '@terrazzo/ui/i18n'

export const getStaticPaths = (async () => {
  const page = (path: string, title: string, description: string): OgImage => ({
    path,
    title,
    description,
    eyebrow: SITE.title,
  })

  const images: OgImage[] = []

  for (const { code: locale } of LOCALES) {
    const { description, pages } = getSiteCopy(locale)
    const prefix = locale === LOCALE ? '' : `${locale}/`
    images.push(
      page(locale === LOCALE ? 'home' : locale, SITE.title, description),
      ...Object.entries(pages).map(([path, copy]) =>
        page(`${prefix}${path}`, copy.title, copy.description),
      ),
      page(
        `${prefix}404`,
        locale === 'en'
          ? 'Page not found'
          : locale === 'es'
            ? 'Página no encontrada'
            : 'Página não encontrada',
        locale === 'en'
          ? 'This page does not exist.'
          : locale === 'es'
            ? 'Esta página no existe.'
            : 'Esta página não existe.',
      ),
    )

    const posts = await getCollection(
      'blog',
      (post) => isListedPost(post) && post.data.lang === locale,
    )
    for (const post of posts) {
      images.push({
        path: `${prefix}blog/${post.data.slug ?? post.id}`,
        title: post.data.title,
        description: post.data.description,
        eyebrow: post.data.series?.title ?? pages.blog.title,
      })
    }
    const summaries = posts.map((post) => toBlogPostSummary(post, locale))
    for (const { tag, slug } of getAllTags(summaries)) {
      images.push({
        path: `${prefix}blog/tags/${slug}`,
        title: tag,
        description:
          locale === 'en'
            ? `Articles about ${tag}`
            : locale === 'es'
              ? `Artículos sobre ${tag}`
              : `Artigos sobre ${tag}`,
        eyebrow: pages.blog.title,
      })
    }
    for (const experiment of getExperiments(locale)) {
      images.push({
        path: `${prefix}experiments/${experiment.slug}`,
        title: experiment.title,
        description: experiment.blurb,
        eyebrow: pages.experiments.title,
      })
    }
  }

  return images.map((image) => ({
    params: { path: image.path },
    props: { image },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderOgPng(props.image as OgImage, {
    monogram: SITE.ogMonogram,
    host: site?.host ?? '',
  })
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  })
}
