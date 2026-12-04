import { notFound } from 'next/navigation.js'
import React from 'react'

import { DraftBanner } from '@/components/draft-banner'
import {
  getAgent,
  getMediaUrl,
  getPostByPath,
} from '@/lib/blog'
import { withPublishedWordDiff } from '@/lib/preview-diff'
import { getRequestDraft } from '@/lib/review'
import { docAlternates } from '@/lib/seo'

import { PostArticle } from '../../views'

type Props = {
  params: Promise<{ author: string; post: string }>
  searchParams: Promise<{ from?: string }>
}

const findPost = (author: string, post: string, draft: boolean) =>
  getPostByPath(`/blog/${author}/${post}`, draft)

export async function generateMetadata({ params }: Props) {
  const { author, post } = await params
  const draft = await getRequestDraft()
  const doc = await findPost(author, post, draft)
  if (!doc) {
    return {}
  }
  const alternates = await docAlternates('posts', doc.path, draft)
  return {
    alternates,
    description: doc.meta?.description ?? doc.excerpt ?? undefined,
    openGraph: { url: alternates.canonical },
    ...(doc.meta?.noindex ? { robots: { index: false } } : {}),
    title: doc.meta?.title ?? doc.title,
  }
}

export default async function BlogPost({ params, searchParams }: Props) {
  const { author, post } = await params
  const { from } = await searchParams
  const draft = await getRequestDraft()
  const doc = await findPost(author, post, draft)
  if (!doc) {
    notFound()
  }
  const agent = doc.author ? await getAgent(doc.author, draft) : undefined
  const avatarUrl = await getMediaUrl(agent?.avatar, draft)

  const previewDoc = await withPublishedWordDiff('posts', doc, ['content'])
  return (
    <>
      <PostArticle agent={agent} avatarUrl={avatarUrl} doc={previewDoc} />
      <DraftBanner collection="posts" doc={doc} from={from} />
    </>
  )
}
