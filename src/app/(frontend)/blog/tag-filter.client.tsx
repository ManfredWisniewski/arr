'use client'

import React, { useLayoutEffect, useRef, useState } from 'react'

import { Pill } from '@/components/molecules/pill'
import { FilterBar } from '@/components/organisms/filter-bar'

const hrefFor = (basePath: string, selected: string[]) => {
  if (!selected.length) {
    return basePath
  }
  const tags = selected.map(encodeURIComponent).join(',')
  return `${basePath}?tags=${tags}`
}

const cssNumber = (value: string) => {
  const n = Number.parseFloat(value)
  return Number.isFinite(n) ? n : 0
}

export const fitVisibleCount = ({
  available,
  gap,
  plusWidth,
  widths,
}: {
  available: number
  gap: number
  plusWidth: number
  widths: number[]
}) => {
  const allWidth = widths.reduce(
    (total, width, index) => total + width + (index ? gap : 0),
    0,
  )
  if (allWidth <= available) {
    return widths.length
  }

  let count = 0
  let used = 0
  for (const width of widths) {
    const withItem = count === 0 ? width : used + gap + width
    if (withItem + gap + plusWidth > available) {
      break
    }
    used = withItem
    count += 1
  }
  return count
}

// Blog tag filter with a measured first row: pills that would wrap are
// collapsed behind the + details control. Links still carry the filter in
// the URL, so the filtering itself stays server-rendered.
export const BlogTagFilter = ({
  basePath,
  selected,
  tags,
}: {
  basePath: string
  selected: string[]
  tags: string[]
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const [visibleCount, setVisibleCount] = useState(tags.length)

  useLayoutEffect(() => {
    const row = rootRef.current?.querySelector<HTMLElement>('.filter-bar')
    const measureBox = measureRef.current
    if (!row || !measureBox) {
      return undefined
    }

    let cancelled = false
    const measure = () => {
      if (cancelled) {
        return
      }
      const widths = Array.from(
        measureBox.querySelectorAll<HTMLElement>('[data-measure-tag]'),
      ).map((pill) => pill.offsetWidth)
      if (widths.length !== tags.length) {
        return
      }
      const plusWidth =
        measureBox.querySelector<HTMLElement>('[data-measure-more]')
          ?.offsetWidth ?? 0
      const style = window.getComputedStyle(row)
      const gap = cssNumber(style.columnGap)
      const available =
        row.clientWidth -
        cssNumber(style.paddingLeft) -
        cssNumber(style.paddingRight)

      setVisibleCount(
        fitVisibleCount({ available, gap, plusWidth, widths }),
      )
    }

    measure()
    if ('fonts' in document) {
      void document.fonts.ready.then(measure)
    }

    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
    } else {
      observer = new ResizeObserver(measure)
      observer.observe(row)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [tags])

  const tagPill = (tag: string) => {
    const active = selected.includes(tag)
    const next = active
      ? selected.filter((value) => value !== tag)
      : [...selected, tag]
    return (
      <Pill active={active} href={hrefFor(basePath, next)} key={tag}>
        {tag}
      </Pill>
    )
  }
  const overflow = tags.slice(visibleCount)

  return (
    <div className="blog-filter-wrap" ref={rootRef}>
      <FilterBar className="blog-filter">
        {tags.slice(0, visibleCount).map(tagPill)}
        {overflow.length ? (
          <>
            <details className="filter-more">
              <summary className="pill" />
            </details>
            <span className="filter-more-list">
              {overflow.map(tagPill)}
              <span aria-hidden="true" className="filter-more-sep">
                •
              </span>
              <Pill href={basePath}>reset</Pill>
            </span>
          </>
        ) : null}
      </FilterBar>
      <div aria-hidden="true" className="filter-measure" ref={measureRef}>
        {tags.map((tag) => (
          <span className="pill" data-measure-tag key={tag}>
            <span>{tag}</span>
          </span>
        ))}
        <details className="filter-more">
          <summary className="pill" data-measure-more />
        </details>
      </div>
    </div>
  )
}
