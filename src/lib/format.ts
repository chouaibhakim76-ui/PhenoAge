export function fmt(value: number, digits = 1): string {
  return value.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export function signed(value: number, digits = 1): string {
  const rounded = Number(value.toFixed(digits))
  if (rounded === 0) return fmt(0, digits)
  return `${rounded > 0 ? '+' : '−'}${fmt(Math.abs(rounded), digits)}`
}

/** Short, editable number string: no trailing zeros, at most `digits` decimals. */
export function editable(value: number, digits = 2): string {
  return String(Number(value.toFixed(digits)))
}

/** Text for an input field: 6 significant digits, so converting back loses nothing that matters. */
export function inputText(value: number): string {
  return String(Number(value.toPrecision(6)))
}

/** Today's date in the user's own time zone, as YYYY-MM-DD. */
export function localToday(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function years(value: number): string {
  const abs = Math.abs(value)
  return `${fmt(abs)} ${Number(abs.toFixed(1)) === 1 ? 'year' : 'years'}`
}
