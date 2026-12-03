import { MARKERS, MARKER_BY_ID, fromModelUnits, type MarkerId, type Markers } from '../lib/markers'
import { CRP_FLOOR_MG_DL, whatIf } from '../lib/phenoage'
import { editable, fmt, signed } from '../lib/format'

interface Props {
  markers: Markers
  age: number
  phenoAge: number
  units: Record<MarkerId, string>
  marker: MarkerId
  value: number
  onMarker: (id: MarkerId) => void
  onValue: (value: number) => void
}

function sliderRange(id: MarkerId, current: number): [number, number, number] {
  const def = MARKER_BY_ID[id]
  const [lo, hi] = def.typical
  const span = hi - lo
  const hardMin = id === 'crp' ? CRP_FLOOR_MG_DL : def.plausible[0]
  const min = Math.max(hardMin, Math.min(current, lo - span))
  const max = Math.max(hi + span, current)
  return [min, max, span / 100]
}

export function WhatIf({ markers, age, phenoAge, units, marker, value, onMarker, onValue }: Props) {
  const def = MARKER_BY_ID[marker]
  const [min, max, step] = sliderRange(marker, markers[marker])
  const projected = whatIf(markers, age, { [marker]: value }).phenoAge
  const delta = projected - phenoAge
  const shown = (v: number) => `${editable(fromModelUnits(marker, v, units[marker]))} ${units[marker]}`

  return (
    <div className="whatif">
      <div className="whatif-row">
        <label htmlFor="whatif-marker">If my</label>
        <select id="whatif-marker" value={marker} onChange={(e) => onMarker(e.target.value as MarkerId)}>
          {MARKERS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        <span>were</span>
        <output htmlFor="whatif-slider" className="whatif-value">{shown(value)}</output>
      </div>
      <input
        id="whatif-slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onValue(Number(e.target.value))}
        aria-label={`${def.name} what-if value`}
        aria-valuetext={shown(value)}
      />
      <div className="whatif-scale" aria-hidden="true">
        <span>{shown(min)}</span>
        <span>now {shown(markers[marker])}</span>
        <span>{shown(max)}</span>
      </div>
      <p className="whatif-result" aria-live="polite">
        Phenotypic Age would be <strong>{fmt(projected)}</strong>
        {Math.abs(delta) >= 0.05 && (
          <span className={delta > 0 ? 'older' : 'younger'}> ({signed(delta)} years)</span>
        )}
      </p>
    </div>
  )
}
