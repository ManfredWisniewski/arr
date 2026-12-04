import { getPayload } from 'payload'

import config from '@/payload.config'

import { annotateWordDiff } from './word-diff'

export type DiffCollection = 'jobs' | 'pages' | 'posts'

// Loads the latest published version behind a draft document and returns
// a copy of the draft with the selected rich-text fields annotated against
// it. Unpublished drafts have an empty baseline, so every word is an addition.
export async function withPublishedWordDiff<
  Doc extends { id: number; _status?: null | string },
>(
  collection: DiffCollection,
  doc: Doc,
  fields: readonly (keyof Doc & string)[],
): Promise<Doc> {
  if (doc._status !== 'draft' || !fields.length) {
    return doc
  }

  const payload = await getPayload({ config: await config })
  const { docs } = await payload.findVersions({
    collection,
    depth: 0,
    limit: 1,
    pagination: false,
    sort: '-updatedAt',
    where: {
      parent: { equals: doc.id },
      'version._status': { equals: 'published' },
    },
  })
  const baseline = (docs[0]?.version ?? {}) as unknown as Record<
    string,
    unknown
  >
  const source = doc as unknown as Record<string, unknown>
  const result: Record<string, unknown> = { ...doc }

  for (const field of fields) {
    result[field] = annotateWordDiff(source[field], baseline[field])
  }

  return result as Doc
}
