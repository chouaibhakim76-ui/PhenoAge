// Saved blood panels, kept only in this browser's localStorage.

import { MARKERS, validateMarker, type Markers } from './markers'

export interface SavedPanel {
  id: string
  /** ISO date (YYYY-MM-DD) the blood was drawn. */
  date: string
  age: number
  markers: Markers
}

const KEY = 'phenoage.history.v1'

function isPanel(value: unknown): value is SavedPanel {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  if (typeof v.id !== 'string' || typeof v.date !== 'string') return false
  if (!isRealDate(v.date)) return false
  if (typeof v.age !== 'number' || !(v.age >= 1 && v.age <= 120)) return false
  const markers = v.markers as Record<string, unknown> | undefined
  if (!markers || typeof markers !== 'object') return false
  return MARKERS.every((m) => typeof markers[m.id] === 'number' && validateMarker(m.id, markers[m.id] as number).ok)
}

export function isRealDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const d = new Date(`${date}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date
}

export function parseHistory(raw: string | null): SavedPanel[] {
  if (!raw) return []
  try {
    const data: unknown = JSON.parse(raw)
    return Array.isArray(data) ? data.filter(isPanel) : []
  } catch {
    return []
  }
}

export function loadHistory(): SavedPanel[] {
  try {
    return parseHistory(localStorage.getItem(KEY)).sort((a, b) => a.date.localeCompare(b.date))
  } catch {
    return []
  }
}

export function saveHistory(panels: SavedPanel[]): void {
  localStorage.setItem(KEY, JSON.stringify(panels))
}
