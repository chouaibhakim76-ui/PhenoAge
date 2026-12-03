import { useId } from 'react'
import { fromModelUnits, type MarkerDef } from '../lib/markers'
import { editable } from '../lib/format'

interface Props {
  def: MarkerDef
  text: string
  unit: string
  /** Value in the model unit, or null if empty/invalid. */
  value: number | null
  error?: string
  onText: (text: string) => void
  onUnit: (unit: string) => void
}

/** Where a value sits relative to the typical range, as a lab report would show it. */
function RangeBar({ def, value, unit }: { def: MarkerDef; value: number | null; unit: string }) {
  const [lo, hi] = def.typical
  const pad = (hi - lo) * 0.6
  const min = Math.max(def.plausible[0], lo - pad)
  const max = hi + pad
  const pct = (v: number) => ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100
  const flag = value === null ? null : value < lo ? 'low' : value > hi ? 'high' : null

  return (
    <div className="range" aria-hidden="true">
      <div className="range-track">
        <div className="range-typical" style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }} />
        {value !== null && <div className={`range-tick ${flag ?? ''}`} style={{ left: `${pct(value)}%` }} />}
      </div>
      <div className="range-ends">
        <span>{editable(fromModelUnits(def.id, lo, unit))}</span>
        <span>{editable(fromModelUnits(def.id, hi, unit))}</span>
      </div>
    </div>
  )
}

export function MarkerRow({ def, text, unit, value, error, onText, onUnit }: Props) {
  const id = useId()
  const describedBy = [error ? `${id}-err` : null, `${id}-what`].filter(Boolean).join(' ')
  const outside = value !== null && (value < def.typical[0] || value > def.typical[1])

  return (
    <div className={`marker ${error ? 'has-error' : ''}`}>
      <div className="marker-name">
        <label htmlFor={id}>{def.name}</label>
        <details>
          <summary aria-label={`About ${def.name}`}>?</summary>
          <div className="popover" id={`${id}-what`}>
            <p>{def.what}</p>
            {def.hint && <p className="hint">{def.hint}</p>}
          </div>
        </details>
      </div>
      <div className="marker-input">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={text}
          placeholder="—"
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(e) => onText(e.target.value)}
        />
        {def.units.length > 1 ? (
          <select value={unit} onChange={(e) => onUnit(e.target.value)} aria-label={`${def.name} unit`}>
            {def.units.map((u) => <option key={u.label} value={u.label}>{u.label}</option>)}
          </select>
        ) : (
          <span className="unit-fixed">{unit}</span>
        )}
      </div>
      <RangeBar def={def} value={value} unit={unit} />
      {error ? (
        <p className="marker-msg error" id={`${id}-err`} role="alert">{error}</p>
      ) : outside ? (
        <p className="marker-msg">Outside the typical range</p>
      ) : null}
    </div>
  )
}
