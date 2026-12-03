import { useRef } from 'react'
import { calculatePhenoAge } from '../lib/phenoage'
import { parseHistory, type SavedPanel } from '../lib/history'
import { editable, fmt, signed } from '../lib/format'

interface Props {
  panels: SavedPanel[]
  onLoad: (panel: SavedPanel) => void
  onDelete: (id: string) => void
  onImport: (panels: SavedPanel[]) => void
  onImportError: (message: string) => void
}

function GapChart({ points }: { points: { date: string; gap: number }[] }) {
  if (points.length < 2) return null
  const times = points.map((p) => Date.parse(p.date))
  const t0 = Math.min(...times)
  const t1 = Math.max(...times)
  const limit = Math.max(5, ...points.map((p) => Math.ceil(Math.abs(p.gap))))
  const x = (t: number) => 70 + (t1 === t0 ? 0.5 : (t - t0) / (t1 - t0)) * 480
  const y = (g: number) => 90 - (g / limit) * 70
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(times[i])},${y(p.gap)}`).join(' ')

  return (
    <svg className="gap-chart" viewBox="0 -14 600 204" role="img" aria-label="Gap between Phenotypic Age and calendar age over time">
      <line x1={40} x2={580} y1={90} y2={90} className="gap-zero" />
      <text x={34} y={y(limit) + 4} textAnchor="end">+{limit}</text>
      <text x={34} y={94} textAnchor="end">0</text>
      <text x={34} y={y(-limit) + 4} textAnchor="end">−{limit}</text>
      <text x={40} y={y(limit) - 8} className="gap-caption">Years above (+) or below (−) calendar age</text>
      <path d={path} className="gap-line" />
      {points.map((p, i) => (
        <g key={p.date + i}>
          <circle cx={x(times[i])} cy={y(p.gap)} r={4.5} className={p.gap > 0 ? 'older' : 'younger'} />
          <text x={x(times[i])} y={182} textAnchor="middle">{p.date}</text>
        </g>
      ))}
    </svg>
  )
}

export function History({ panels, onLoad, onDelete, onImport, onImportError }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const rows = panels.map((p) => ({ panel: p, result: calculatePhenoAge(p.markers, p.age) }))

  function exportJson() {
    const blob = new Blob([JSON.stringify(panels, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'phenoage-history.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function importJson(file: File) {
    const parsed = parseHistory(await file.text())
    if (parsed.length === 0) onImportError('That file has no saved panels this page can read.')
    else onImport(parsed)
  }

  return (
    <section className="history" aria-labelledby="history-title">
      <h2 id="history-title">Your saved results</h2>
      {rows.length === 0 ? (
        <p className="muted">
          Nothing saved yet. Save a result after each blood test to see whether the gap is moving.
          Results are stored only in this browser.
        </p>
      ) : (
        <>
          <GapChart points={rows.map((r) => ({ date: r.panel.date, gap: r.result.gap }))} />
          <table>
            <thead>
              <tr><th scope="col">Blood drawn</th><th scope="col">Age</th><th scope="col">Phenotypic Age</th><th scope="col">Gap</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {rows.map(({ panel, result }) => (
                <tr key={panel.id}>
                  <td>{panel.date}</td>
                  <td>{editable(panel.age, 1)}</td>
                  <td>{fmt(result.phenoAge)}</td>
                  <td className={result.gap > 0 ? 'older' : 'younger'}>{signed(result.gap)}</td>
                  <td className="row-actions">
                    <button type="button" className="link" onClick={() => onLoad(panel)}>Open</button>
                    <button type="button" className="link" onClick={() => onDelete(panel.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <div className="history-actions">
        {rows.length > 0 && <button type="button" className="secondary" onClick={exportJson}>Export as JSON</button>}
        <button type="button" className="secondary" onClick={() => fileRef.current?.click()}>Import JSON</button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void importJson(file)
            e.target.value = ''
          }}
        />
      </div>
    </section>
  )
}
