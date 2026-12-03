import { editable, fmt } from '../lib/format'

interface Props {
  age: number
  phenoAge: number
  /** Optional what-if value drawn as a ghost marker. */
  projected?: number
}

/** A measuring scale with chronological age and Phenotypic Age on it. */
export function AgeRuler({ age, phenoAge, projected }: Props) {
  const values = [age, phenoAge, projected ?? age]
  const lo = Math.floor((Math.min(...values) - 6) / 10) * 10
  const hi = Math.ceil((Math.max(...values) + 6) / 10) * 10
  const x = (v: number) => 24 + ((v - lo) / (hi - lo)) * 472
  const older = phenoAge > age
  const ticks: number[] = []
  for (let t = lo; t <= hi; t++) ticks.push(t)

  return (
    <svg
      className="ruler"
      viewBox="0 0 520 132"
      role="img"
      aria-label={`Chronological age ${editable(age, 1)}, Phenotypic Age ${fmt(phenoAge)}`}
    >
      <rect x={Math.min(x(age), x(phenoAge))} y={46} width={Math.abs(x(phenoAge) - x(age))} height={22}
        className={older ? 'ruler-gap older' : 'ruler-gap younger'} />
      <line x1={24} x2={496} y1={68} y2={68} className="ruler-base" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={68} y2={t % 10 === 0 ? 84 : t % 5 === 0 ? 78 : 74} className="ruler-tick" />
          {t % 10 === 0 && <text x={x(t)} y={102} className="ruler-label">{t}</text>}
        </g>
      ))}

      <g transform={`translate(${x(age)},0)`}>
        <line y1={20} y2={68} className="ruler-pin chrono" />
        <text y={14} className="ruler-pin-label" textAnchor="middle">Calendar {editable(age, 1)}</text>
      </g>
      <g transform={`translate(${x(phenoAge)},0)`}>
        <line y1={36} y2={84} className={`ruler-pin ${older ? 'older' : 'younger'}`} />
        <circle cy={68} r={6} className={`ruler-dot ${older ? 'older' : 'younger'}`} />
        <text y={124} className="ruler-pin-label strong" textAnchor="middle">Blood {fmt(phenoAge)}</text>
      </g>
      {projected !== undefined && Math.abs(projected - phenoAge) > 0.05 && (
        <g transform={`translate(${x(projected)},0)`}>
          <circle cy={68} r={6} className="ruler-dot ghost" />
        </g>
      )}
    </svg>
  )
}
