import { MARKER_BY_ID, type Markers } from '../lib/markers'
import { markerEffects } from '../lib/phenoage'
import { signed } from '../lib/format'

/** Diverging bars: years each marker adds or removes versus a mid-range value. */
export function Drivers({ markers }: { markers: Markers }) {
  const effects = markerEffects(markers)
  const scale = Math.max(4, ...effects.map((e) => Math.abs(e.years)))

  return (
    <ol className="drivers">
      {effects.map(({ marker, years }) => {
        const def = MARKER_BY_ID[marker]
        const width = (Math.abs(years) / scale) * 50
        const side = years >= 0 ? 'older' : 'younger'
        return (
          <li key={marker}>
            <span className="driver-name">{def.name}</span>
            <span className="driver-bar" aria-hidden="true">
              <span className="driver-axis" />
              <span
                className={`driver-fill ${side}`}
                style={years >= 0 ? { left: '50%', width: `${width}%` } : { right: '50%', width: `${width}%` }}
              />
            </span>
            <span className={`driver-years ${Math.abs(years) >= 0.05 ? side : ''}`}>{signed(years)} y</span>
          </li>
        )
      })}
    </ol>
  )
}
