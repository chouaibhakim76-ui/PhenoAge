import { useEffect, useMemo, useState } from 'react'
import { MARKERS, fromModelUnits, toModelUnits, validateMarker, type MarkerId, type Markers } from './lib/markers'
import { calculatePhenoAge, midRangePhenoAge, whatIf } from './lib/phenoage'
import { isRealDate, loadHistory, saveHistory, type SavedPanel } from './lib/history'
import { editable, fmt, inputText, localToday, signed, years } from './lib/format'
import { MarkerRow } from './components/MarkerRow'
import { AgeRuler } from './components/AgeRuler'
import { Drivers } from './components/Drivers'
import { WhatIf } from './components/WhatIf'
import { History } from './components/History'
import { About } from './components/About'

type Texts = Record<MarkerId, string>
type Units = Record<MarkerId, string>

const DRAFT_KEY = 'phenoage.draft.v1'

const SAMPLE: { age: number; markers: Markers } = {
  age: 50,
  markers: { albumin: 42, creatinine: 80, glucose: 5.0, crp: 0.1, lymphocytePct: 30, mcv: 90, rdw: 13.0, alp: 70, wbc: 6.0 },
}

const emptyTexts = (): Texts => Object.fromEntries(MARKERS.map((m) => [m.id, ''])) as Texts
const defaultUnits = (): Units => Object.fromEntries(MARKERS.map((m) => [m.id, m.units[0].label])) as Units
const today = localToday

const TUBES = [
  {
    id: 'chem',
    title: 'Chemistry panel',
    note: 'Usually from the gold-top serum tube: a metabolic panel plus CRP.',
    markers: ['albumin', 'creatinine', 'glucose', 'crp', 'alp'] as MarkerId[],
  },
  {
    id: 'cbc',
    title: 'Full blood count',
    note: 'Usually from the lavender-top tube: the complete blood count with differential.',
    markers: ['wbc', 'lymphocytePct', 'mcv', 'rdw'] as MarkerId[],
  },
]

interface Draft { age: string; date: string; texts: Texts; units: Units }

function loadDraft(): Draft {
  const fallback: Draft = { age: '', date: today(), texts: emptyTexts(), units: defaultUnits() }
  try {
    const raw = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null') as Partial<Draft> | null
    if (!raw || typeof raw !== 'object') return fallback
    const texts = { ...fallback.texts }
    const units = { ...fallback.units }
    for (const m of MARKERS) {
      if (typeof raw.texts?.[m.id] === 'string') texts[m.id] = raw.texts[m.id]
      const u = raw.units?.[m.id]
      if (typeof u === 'string' && m.units.some((o) => o.label === u)) units[m.id] = u
    }
    return {
      age: typeof raw.age === 'string' ? raw.age : '',
      date: typeof raw.date === 'string' && isRealDate(raw.date) ? raw.date : today(),
      texts,
      units,
    }
  } catch {
    return fallback
  }
}

function parseNumber(text: string): number | null {
  const t = text.trim().replace(',', '.')
  if (t === '') return null
  const n = Number(t)
  return Number.isFinite(n) ? n : NaN
}

function textsFor(markers: Markers, units: Units): Texts {
  return Object.fromEntries(MARKERS.map((m) => [m.id, inputText(fromModelUnits(m.id, markers[m.id], units[m.id]))])) as Texts
}

export default function App() {
  const [draft] = useState(loadDraft)
  const [ageText, setAgeText] = useState(draft.age)
  const [date, setDate] = useState(draft.date)
  const [texts, setTexts] = useState<Texts>(draft.texts)
  const [units, setUnits] = useState<Units>(draft.units)
  const [history, setHistory] = useState<SavedPanel[]>(loadHistory)
  const [status, setStatus] = useState('')
  const [probe, setProbe] = useState<{ marker: MarkerId; value: number | null }>({ marker: 'crp', value: null })

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ age: ageText, date, texts, units }))
    } catch {
      // Storage blocked or full: the page still works, the draft just isn't kept.
    }
  }, [ageText, date, texts, units])

  const parsed = useMemo(() => {
    const values: Partial<Markers> = {}
    const errors: Partial<Record<MarkerId, string>> = {}
    for (const m of MARKERS) {
      const n = parseNumber(texts[m.id])
      if (n === null) continue
      if (Number.isNaN(n)) { errors[m.id] = 'Enter a number'; continue }
      const model = toModelUnits(m.id, n, units[m.id])
      const check = validateMarker(m.id, model, units[m.id])
      if (check.ok) values[m.id] = model
      else errors[m.id] = check.message
    }
    const ageNum = parseNumber(ageText)
    const ageError = ageNum === null ? undefined : Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120 ? 'Enter an age between 1 and 120' : undefined
    const complete = MARKERS.every((m) => values[m.id] !== undefined) && ageNum !== null && !ageError
    return { values, errors, age: ageNum, ageError, complete, filled: Object.keys(values).length }
  }, [texts, units, ageText])

  const markers = parsed.complete ? (parsed.values as Markers) : null
  const age = parsed.complete ? (parsed.age as number) : null
  const result = markers && age !== null ? calculatePhenoAge(markers, age) : null
  const probeValue = markers ? (probe.value ?? markers[probe.marker]) : null
  const projected = markers && age !== null && probeValue !== null ? whatIf(markers, age, { [probe.marker]: probeValue }).phenoAge : undefined

  function setUnit(id: MarkerId, unit: string) {
    const n = parseNumber(texts[id])
    if (n !== null && !Number.isNaN(n)) {
      const converted = fromModelUnits(id, toModelUnits(id, n, units[id]), unit)
      setTexts((t) => ({ ...t, [id]: inputText(converted) }))
    }
    setUnits((u) => ({ ...u, [id]: unit }))
  }

  function fillSample() {
    setAgeText(String(SAMPLE.age))
    setTexts(textsFor(SAMPLE.markers, units))
    setProbe((p) => ({ ...p, value: null }))
    setStatus('Filled with sample values for a made-up 50-year-old.')
  }

  function clearAll() {
    setAgeText('')
    setTexts(emptyTexts())
    setProbe((p) => ({ ...p, value: null }))
    setStatus('Cleared.')
  }

  function persist(next: SavedPanel[]) {
    const sorted = [...next].sort((a, b) => a.date.localeCompare(b.date))
    setHistory(sorted)
    try {
      saveHistory(sorted)
      return true
    } catch {
      setStatus('Could not save: this browser is blocking local storage.')
      return false
    }
  }

  function saveResult() {
    if (!markers || age === null) return
    const existing = history.find((p) => p.date === date)
    const panel: SavedPanel = { id: existing?.id ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, date, age, markers }
    if (persist([...history.filter((p) => p.id !== panel.id), panel])) {
      setStatus(existing ? `Updated the result for ${date}.` : `Saved the result for ${date}.`)
    }
  }

  function openPanel(panel: SavedPanel) {
    setAgeText(String(panel.age))
    setDate(panel.date)
    setTexts(textsFor(panel.markers, units))
    setProbe((p) => ({ ...p, value: null }))
    setStatus(`Opened the result for ${panel.date}.`)
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a className="skip" href="#calculator">Skip to calculator</a>
      <header className="site-header">
        <div className="wrap header-row">
          <span className="brand">PhenoAge</span>
          <nav aria-label="Page sections">
            <a href="#calculator">Calculator</a>
            <a href="#saved">Saved results</a>
            <a href="#how-it-works">How it works</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="intro wrap">
          <h1>How old does your blood test say you are?</h1>
          <p className="lede">
            Enter nine values from a routine blood test. A published formula (Levine et al., 2018) turns them
            into a Phenotypic Age: the age whose average mortality risk matches yours. It shows which results
            push that age up or down. It runs entirely in your browser.
          </p>
        </section>

        <div className="wrap workspace" id="calculator">
          <form className="entry" onSubmit={(e) => e.preventDefault()} aria-label="Blood test results">
            <div className="entry-top">
              <div className="field">
                <label htmlFor="age">Your age on the test date</label>
                <input id="age" inputMode="decimal" value={ageText} placeholder="—" onChange={(e) => setAgeText(e.target.value)}
                  aria-invalid={Boolean(parsed.ageError)} aria-describedby={parsed.ageError ? 'age-err' : undefined} />
                {parsed.ageError && <p className="marker-msg error" id="age-err">{parsed.ageError}</p>}
              </div>
              <div className="field">
                <label htmlFor="date">Date blood was drawn</label>
                <input id="date" type="date" value={date} max={today()} onChange={(e) => { if (isRealDate(e.target.value)) setDate(e.target.value) }} />
              </div>
            </div>

            {TUBES.map((tube) => (
              <fieldset key={tube.id} className={`tube tube-${tube.id}`}>
                <legend>
                  <span className="cap" aria-hidden="true" />
                  {tube.title}
                </legend>
                <p className="tube-note">{tube.note}</p>
                {tube.markers.map((id) => {
                  const def = MARKERS.find((m) => m.id === id)!
                  return (
                    <MarkerRow
                      key={id}
                      def={def}
                      text={texts[id]}
                      unit={units[id]}
                      value={parsed.values[id] ?? null}
                      error={parsed.errors[id]}
                      onText={(t) => {
                        setTexts((prev) => ({ ...prev, [id]: t }))
                        if (id === probe.marker) setProbe((p) => ({ ...p, value: null }))
                      }}
                      onUnit={(u) => setUnit(id, u)}
                    />
                  )
                })}
              </fieldset>
            ))}

            <div className="entry-actions">
              <button type="button" className="secondary" onClick={fillSample}>Use sample values</button>
              <button type="button" className="link" onClick={clearAll}>Clear all</button>
            </div>
          </form>

          <aside className="results" aria-label="Result">
            {result && markers ? (
              <>
                <p className="verdict" aria-live="polite">
                  {Math.abs(result.gap) < 0.5 ? (
                    <>Your blood looks about your age.</>
                  ) : (
                    <>
                      Your blood looks{' '}
                      <span className={result.gap > 0 ? 'older' : 'younger'}>
                        {years(result.gap)} {result.gap > 0 ? 'older' : 'younger'}
                      </span>{' '}
                      than your age.
                    </>
                  )}
                </p>
                <AgeRuler age={result.chronologicalAge} phenoAge={result.phenoAge} projected={projected} />
                <p className="muted small">
                  Phenotypic Age {fmt(result.phenoAge)} at calendar age {editable(result.chronologicalAge, 1)}. The model's
                  10-year mortality score for these values is {fmt(result.mortalityScore * 100)}%.
                </p>
                {result.notes.map((n) => <p key={n} className="note">{n}</p>)}

                <h2 className="results-h">What moves it</h2>
                <p className="muted small">
                  With every marker at the middle of its typical range, the formula gives a
                  {' '}{editable(result.chronologicalAge, 1)}-year-old a Phenotypic Age of{' '}
                  {fmt(midRangePhenoAge(result.chronologicalAge))}. Your results move that
                  by {signed(result.phenoAge - midRangePhenoAge(result.chronologicalAge))} years, marker by marker:
                </p>
                <Drivers markers={markers} />

                <h2 className="results-h">Try a different value</h2>
                <WhatIf
                  markers={markers}
                  age={result.chronologicalAge}
                  phenoAge={result.phenoAge}
                  units={units}
                  marker={probe.marker}
                  value={probeValue ?? markers[probe.marker]}
                  onMarker={(m) => setProbe({ marker: m, value: null })}
                  onValue={(v) => setProbe((p) => ({ ...p, value: v }))}
                />

                <div className="results-actions">
                  <button type="button" className="primary" onClick={saveResult}>Save result for {date}</button>
                  <button type="button" className="secondary" onClick={() => window.print()}>Print summary</button>
                </div>
              </>
            ) : (
              <div className="empty">
                <p>
                  <strong>{parsed.filled + (parsed.age !== null && !parsed.ageError ? 1 : 0)} of 10</strong> values entered.
                  Your result appears here once your age and all nine markers are filled in.
                </p>
                <p className="muted small">
                  Find them on a standard metabolic panel plus CRP and a full blood count. No results to hand?
                  Use the sample values to see how it works.
                </p>
              </div>
            )}
            <p className="status" role="status">{status}</p>
          </aside>
        </div>

        <div className="wrap" id="saved">
          <History
            panels={history}
            onLoad={openPanel}
            onDelete={(id) => { if (persist(history.filter((p) => p.id !== id))) setStatus('Deleted.') }}
            onImport={(panels) => {
              const byDate = new Map(history.map((p) => [p.date, p]))
              for (const p of panels) byDate.set(p.date, p)
              if (persist([...byDate.values()])) setStatus(`Imported ${panels.length} result${panels.length === 1 ? '' : 's'}.`)
            }}
            onImportError={setStatus}
          />
        </div>

        <div className="wrap">
          <About />
        </div>
      </main>

      <footer className="wrap site-footer">
        <p>
          For education and self-tracking. Not medical advice, and not a substitute for a clinician reading your results.
        </p>
      </footer>
    </>
  )
}
