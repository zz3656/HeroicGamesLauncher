import * as fileSize from 'filesize'

const formatSize = fileSize.partial({ base: 2 })

/**
 * Formats a byte count for display.
 *
 * `filesize` throws `Invalid number` for `NaN`, `undefined` and other
 * non-numeric input. Those values reach this helper from optional store data —
 * for example a Wine release entry without a `downsize` field, or
 * `Number(manifest?.download_size)` when the manifest is missing — and an
 * exception here used to take down the whole screen it was rendered on.
 *
 * Unknown sizes therefore render as `-`; valid numbers are formatted exactly as
 * before, including the negative remainders used by the download dialog.
 */
export const size = (bytes?: unknown): string => {
  const value = typeof bytes === 'number' ? bytes : Number(bytes)

  if (!Number.isFinite(value)) {
    return '-'
  }

  return formatSize(value)
}
