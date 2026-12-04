import { diffArrays } from 'diff'

type LexicalNode = {
  [key: string]: unknown
  children?: LexicalNode[]
  text?: string
  type?: string
}

type TextNode = LexicalNode & {
  text: string
  type: 'text'
}

type DiffState = 'added' | 'removed'

export type WordDiffSegment = {
  state?: DiffState
  text: string
}

type Atom = {
  end: number
  node: TextNode
  start: number
  state?: 'added' | 'same'
  text: string
}

type DiffOp = {
  draftAtom?: Atom
  publishedAtom?: Atom
  type: 'added' | 'removed' | 'same'
}

type PendingInsertion = {
  anchor?: Atom
  order: number
  placement: 'after' | 'before'
  words: string[]
}

const WORD_RE = /[\p{L}\p{N}]+/gu

const isTextNode = (node: LexicalNode): node is TextNode =>
  node.type === 'text' && typeof node.text === 'string'

const rootChildren = (content: unknown): LexicalNode[] => {
  const children = (
    content as { root?: { children?: unknown } } | null | undefined
  )?.root?.children
  return Array.isArray(children) ? (children as LexicalNode[]) : []
}

function extractAtoms(content: unknown): {
  atoms: Atom[]
  textNodes: TextNode[]
} {
  const atoms: Atom[] = []
  const textNodes: TextNode[] = []

  const visit = (nodes: LexicalNode[]) => {
    for (const node of nodes) {
      if (isTextNode(node)) {
        textNodes.push(node)
        for (const match of node.text.matchAll(WORD_RE)) {
          atoms.push({
            end: match.index + match[0].length,
            node,
            start: match.index,
            text: match[0],
          })
        }
      }
      if (Array.isArray(node.children)) {
        visit(node.children)
      }
    }
  }

  visit(rootChildren(content))
  return { atoms, textNodes }
}

function diffWords(publishedAtoms: Atom[], draftAtoms: Atom[]): DiffOp[] {
  const parts = diffArrays(
    publishedAtoms.map((atom) => atom.text),
    draftAtoms.map((atom) => atom.text),
  )
  const ops: DiffOp[] = []
  let publishedIndex = 0
  let draftIndex = 0

  for (const part of parts) {
    const length = part.value.length
    if (part.added) {
      for (let i = 0; i < length; i += 1) {
        const draftAtom = draftAtoms[draftIndex]
        draftIndex += 1
        if (!draftAtom) {
          continue
        }
        draftAtom.state = 'added'
        ops.push({ draftAtom, type: 'added' })
      }
    } else if (part.removed) {
      for (let i = 0; i < length; i += 1) {
        const publishedAtom = publishedAtoms[publishedIndex]
        publishedIndex += 1
        if (!publishedAtom) {
          continue
        }
        ops.push({ publishedAtom, type: 'removed' })
      }
    } else {
      for (let i = 0; i < length; i += 1) {
        const publishedAtom = publishedAtoms[publishedIndex]
        const draftAtom = draftAtoms[draftIndex]
        publishedIndex += 1
        draftIndex += 1
        if (!publishedAtom || !draftAtom) {
          continue
        }
        draftAtom.state = 'same'
        ops.push({ draftAtom, publishedAtom, type: 'same' })
      }
    }
  }

  return ops
}

function removalInsertions(ops: DiffOp[]): PendingInsertion[] {
  const insertions: PendingInsertion[] = []
  let order = 0

  for (let i = 0; i < ops.length; i += 1) {
    if (ops[i]?.type !== 'removed') {
      continue
    }

    const words: string[] = []
    const start = i
    while (ops[i]?.type === 'removed') {
      const word = ops[i]?.publishedAtom?.text
      if (word) {
        words.push(word)
      }
      i += 1
    }
    i -= 1

    let anchor: Atom | undefined
    let placement: PendingInsertion['placement'] = 'before'
    for (let j = i + 1; j < ops.length; j += 1) {
      if (ops[j]?.draftAtom) {
        anchor = ops[j]?.draftAtom
        break
      }
    }
    if (!anchor) {
      placement = 'after'
      for (let j = start - 1; j >= 0; j -= 1) {
        if (ops[j]?.draftAtom) {
          anchor = ops[j]?.draftAtom
          break
        }
      }
    }

    insertions.push({ anchor, order, placement, words })
    order += 1
  }

  return insertions
}

type InternalSegment = {
  end: number
  start: number
  state?: DiffState
  synthetic?: boolean
  text: string
}

function nodeSegments(
  node: TextNode,
  atoms: Atom[],
  insertions: PendingInsertion[],
): WordDiffSegment[] {
  const segments: InternalSegment[] = []
  let cursor = 0

  for (const atom of atoms) {
    if (atom.start > cursor) {
      segments.push({
        end: atom.start,
        start: cursor,
        text: node.text.slice(cursor, atom.start),
      })
    }
    segments.push({
      end: atom.end,
      start: atom.start,
      ...(atom.state === 'added' ? { state: 'added' as const } : {}),
      text: node.text.slice(atom.start, atom.end),
    })
    cursor = atom.end
  }
  if (cursor < node.text.length) {
    segments.push({
      end: node.text.length,
      start: cursor,
      text: node.text.slice(cursor),
    })
  }

  for (const insertion of [...insertions].sort(
    (a, b) =>
      (a.placement === 'before' ? a.anchor?.start ?? 0 : a.anchor?.end ?? 0) -
        (b.placement === 'before' ? b.anchor?.start ?? 0 : b.anchor?.end ?? 0) ||
      a.order - b.order,
  )) {
    const position =
      insertion.placement === 'before'
        ? (insertion.anchor?.start ?? 0)
        : (insertion.anchor?.end ?? node.text.length)
    const removed: InternalSegment[] = []
    if (insertion.placement === 'after') {
      removed.push({
        end: position,
        start: position,
        synthetic: true,
        text: ' ',
      })
    }
    insertion.words.forEach((word, wordIndex) => {
      removed.push({
        end: position,
        start: position,
        state: 'removed',
        synthetic: true,
        text: word,
      })
      if (wordIndex < insertion.words.length - 1) {
        removed.push({
          end: position,
          start: position,
          synthetic: true,
          text: ' ',
        })
      }
    })
    if (insertion.placement === 'before') {
      removed.push({
        end: position,
        start: position,
        synthetic: true,
        text: ' ',
      })
    }
    const index = segments.findIndex(
      (segment) => !segment.synthetic && segment.start >= position,
    )
    segments.splice(index === -1 ? segments.length : index, 0, ...removed)
  }

  return segments
    .filter((segment) => segment.text.length > 0)
    .map((segment) => ({
      ...(segment.state ? { state: segment.state } : {}),
      text: segment.text,
    }))
}

function emptyTextNode(): TextNode {
  return {
    detail: 0,
    format: 0,
    mode: 'normal',
    style: '',
    text: '',
    type: 'text',
    version: 1,
  }
}

function paragraphWith(text: TextNode): LexicalNode {
  return {
    children: [text],
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'paragraph',
    version: 1,
  }
}

// Returns a copy of the draft rich-text tree whose text nodes carry
// word-level diff segments against the last published tree. Only word
// characters participate in the comparison; markdown syntax, punctuation,
// whitespace and rendered HTML are not diffed.
export function annotateWordDiff<T>(draftContent: T, publishedContent: T): T {
  if (!draftContent || typeof draftContent !== 'object') {
    return draftContent
  }

  const draft = structuredClone(draftContent)
  const draftExtract = extractAtoms(draft)
  const publishedExtract = extractAtoms(publishedContent)
  if (!draftExtract.atoms.length && !publishedExtract.atoms.length) {
    return draft
  }

  const ops = diffWords(publishedExtract.atoms, draftExtract.atoms)
  if (!ops.some((op) => op.type !== 'same')) {
    return draft
  }

  const atomsByNode = new Map<TextNode, Atom[]>()
  for (const atom of draftExtract.atoms) {
    const atoms = atomsByNode.get(atom.node) ?? []
    atoms.push(atom)
    atomsByNode.set(atom.node, atoms)
  }

  const insertions = removalInsertions(ops)
  const insertionsByNode = new Map<TextNode, PendingInsertion[]>()
  const unanchored: PendingInsertion[] = []
  for (const insertion of insertions) {
    if (!insertion.anchor) {
      unanchored.push(insertion)
      continue
    }
    const list = insertionsByNode.get(insertion.anchor.node) ?? []
    list.push(insertion)
    insertionsByNode.set(insertion.anchor.node, list)
  }

  if (unanchored.length) {
    let fallback = draftExtract.textNodes[0]
    if (!fallback) {
      fallback = emptyTextNode()
      rootChildren(draft).unshift(paragraphWith(fallback))
    }
    insertionsByNode.set(fallback, [
      ...(insertionsByNode.get(fallback) ?? []),
      ...unanchored.map((insertion) => ({
        ...insertion,
        anchor: { end: 0, node: fallback, start: 0, text: '' },
        placement: 'before' as const,
      })),
    ])
  }

  for (const node of new Set([
    ...atomsByNode.keys(),
    ...insertionsByNode.keys(),
  ])) {
    ;(node as TextNode & { diffSegments?: WordDiffSegment[] }).diffSegments =
      nodeSegments(
        node,
        atomsByNode.get(node) ?? [],
        insertionsByNode.get(node) ?? [],
      )
  }

  return draft
}
