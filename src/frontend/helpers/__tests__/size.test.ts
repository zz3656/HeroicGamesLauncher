import { size } from '../size'

describe('size()', () => {
  it('formats byte counts with base 2 units', () => {
    expect(size(0)).toBe('0 B')
    expect(size(1024)).toBe('1 KiB')
    expect(size(1048576)).toBe('1 MiB')
  })

  it('accepts numeric strings', () => {
    expect(size('2048')).toBe('2 KiB')
  })

  it('renders missing sizes instead of throwing', () => {
    // A stored Wine release without `downsize` used to throw here and crash the
    // whole Wine Manager screen.
    expect(() => size(undefined)).not.toThrow()
    expect(size(undefined)).toBe('-')
    expect(size(null)).toBe('0 B')
    expect(size(Number(undefined))).toBe('-')
    expect(size(Number.NaN)).toBe('-')
    expect(size(Infinity)).toBe('-')
    expect(size('not-a-size')).toBe('-')
  })

  it('keeps negative remainders, which the download dialog relies on', () => {
    expect(size(-1)).toBe('-1 B')
  })
})
