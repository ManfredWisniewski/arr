import React from 'react'

import {
  getAgentMap,
  getIntroPage,
  getPostsPage,
  getTags,
  parsePageParam,
  parseTagsParam,
} from '@/lib/blog'
import { getRequestDraft } from '@/lib/review'
import { blogAlternates } from '@/lib/seo'

import { BlogIndexView } from './views'

type Props = {
  searchParams: Promise<{ page?: string; tags?: string | string[] }>
}

export async function generateMetadata() {
  const draft = await getRequestDraft()
  const [intro, alternates] = await Promise.all([
    getIntroPage('/blog', draft),
    blogAlternates('/blog', draft),
  ])
  return {
    alternates,
    description: intro?.meta?.description ?? undefined,
    openGraph: { url: alternates.canonical },
    robots: { index: false },
    title: intro?.meta?.title ?? intro?.title ?? 'Blog',
  }
}

export default async function BlogIndex({ searchParams }: Props) {
  const draft = await getRequestDraft()
  const { page, tags: selectedTags } = await searchParams
  const current = parsePageParam(page)
  const selected = parseTagsParam(selectedTags)
  const [tags, intro, result] = await Promise.all([
    getTags('/blog', draft),
    getIntroPage('/blog', draft),
    getPostsPage({
      draft: draft,
      includeTags: selected,
      page: current,
      pathPrefix: '/blog',
    }),
  ])
  const agents = await getAgentMap(
    result.docs.map((post) => post.author),
    draft,
  )

  return (
    <BlogIndexView
      agents={agents}
      basePath="/blog"
      current={result.page ?? current}
      filter={{ selected, tags }}
      intro={intro}
      posts={result.docs}
      totalPages={result.totalPages}
    />
  )
}
