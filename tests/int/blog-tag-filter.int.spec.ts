import { describe, expect, it } from 'vitest'

import { fitVisibleCount } from '@/app/(frontend)/blog/tag-filter.client'
import { parseTagsParam } from '@/lib/blog'


describe('blog tag filter query', () => {
  it('parses selected tags without a default restriction', () => {
    expect(parseTagsParam(undefined)).toEqual([])
    expect(parseTagsParam('alpha, beta,,alpha')).toEqual(['alpha', 'beta'])
    expect(parseTagsParam(['alpha,beta', 'gamma'])).toEqual([
      'alpha',
      'beta',
      'gamma',
    ])
  })
})

describe('blog tag filter overflow', () => {
  it('fits every pill when the row is wide enough', () => {
    expect(
      fitVisibleCount({
        available: 170,
        gap: 10,
        plusWidth: 30,
        widths: [50, 50, 50],
      }),
    ).toBe(3)
  })


  it('does not reserve plus space when every pill fits', () => {
    expect(
      fitVisibleCount({
        available: 115,
        gap: 10,
        plusWidth: 30,
        widths: [100, 1],
      }),
    ).toBe(2)
  })

  it('reserves space for the plus control when pills overflow', () => {
    expect(
      fitVisibleCount({
        available: 140,
        gap: 10,
        plusWidth: 30,
        widths: [50, 50, 50],
      }),
    ).toBe(1)
  })

  it('keeps exact fits and stops before the first wrapping pill', () => {
    expect(
      fitVisibleCount({
        available: 110,
        gap: 10,
        plusWidth: 30,
        widths: [60, 40],
      }),
    ).toBe(2)
    expect(
      fitVisibleCount({
        available: 150,
        gap: 10,
        plusWidth: 30,
        widths: [60, 40, 40],
      }),
    ).toBe(2)
    expect(
      fitVisibleCount({
        available: 149,
        gap: 10,
        plusWidth: 30,
        widths: [60, 40, 40],
      }),
    ).toBe(1)
  })
})
