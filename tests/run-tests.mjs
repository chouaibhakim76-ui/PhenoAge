// Loads the TypeScript modules through Vite and runs plain node:assert tests.
// Usage: npm test
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
})

let failed = 0
async function test(name, fn) {
  try {
    await fn()
    console.log(`ok - ${name}`)
  } catch (error) {
    failed++
    console.error(`not ok - ${name}\n  ${error.message.split('\n').join('\n  ')}`)
  }
}

const close = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg ?? ''} expected ${expected} ± ${tol}, got ${actual}`)

// Inputs in the paper's units (Levine et al. 2018, Table 1).
// Expected values were computed independently in Python from the expression in
// the BioAge R package (R/phenoage_calc.R, orig = TRUE), not from this code.
const typical50 = { albumin: 42, creatinine: 80, glucose: 5.0, crp: 0.1, lymphocytePct: 30, mcv: 90, rdw: 13.0, alp: 70, wbc: 6.0 }
const inflamed60 = { albumin: 38, creatinine: 110, glucose: 6.8, crp: 1.2, lymphocytePct: 18, mcv: 96, rdw: 15.5, alp: 120, wbc: 9.5 }
const healthy30 = { albumin: 48, creatinine: 70, glucose: 4.6, crp: 0.03, lymphocytePct: 35, mcv: 88, rdw: 12.2, alp: 55, wbc: 5.0 }

try {
  const pheno = await server.ssrLoadModule('/src/lib/phenoage.ts')
  const units = await server.ssrLoadModule('/src/lib/markers.ts')
  const history = await server.ssrLoadModule('/src/lib/history.ts')

  // --- Seam 1: calculatePhenoAge -------------------------------------------
  await test('matches the published formula for a typical 50-year-old', () => {
    const r = pheno.calculatePhenoAge(typical50, 50)
    close(r.phenoAge, 42.9558, 0.001, 'phenoAge')
    close(r.mortalityScore, 0.024713, 1e-6, 'mortality score')
  })

  await test('matches the published formula for an inflamed 60-year-old', () => {
    const r = pheno.calculatePhenoAge(inflamed60, 60)
    close(r.phenoAge, 78.7813, 0.001, 'phenoAge')
    close(r.mortalityScore, 0.468845, 1e-6, 'mortality score')
  })

  await test('matches the published formula for a healthy 30-year-old', () => {
    const r = pheno.calculatePhenoAge(healthy30, 30)
    close(r.phenoAge, 14.5843, 0.001, 'phenoAge')
  })

  await test('reports the gap between phenotypic and chronological age', () => {
    const r = pheno.calculatePhenoAge(typical50, 50)
    close(r.gap, 42.9558 - 50, 0.001, 'gap')
  })

  await test('stays finite when the mortality score rounds to 1', () => {
    const extreme = { ...inflamed60, crp: 20, glucose: 25, rdw: 25, wbc: 30, albumin: 20 }
    const r = pheno.calculatePhenoAge(extreme, 85)
    assert.ok(Number.isFinite(r.phenoAge), `phenoAge was ${r.phenoAge}`)
    assert.ok(r.phenoAge > 85)
  })

  // --- Seam 2: unit conversion ---------------------------------------------
  await test('converts common US units into the paper units', () => {
    close(units.toModelUnits('albumin', 4.2, 'g/dL'), 42, 1e-9)
    close(units.toModelUnits('creatinine', 1.0, 'mg/dL'), 88.4, 0.01)
    close(units.toModelUnits('glucose', 90, 'mg/dL'), 4.995, 0.001)
    close(units.toModelUnits('crp', 1.0, 'mg/L'), 0.1, 1e-9)
    close(units.toModelUnits('wbc', 6.0, '10⁹/L'), 6.0, 1e-9)
  })

  await test('converts back so the UI can show values in the chosen unit', () => {
    close(units.fromModelUnits('glucose', 4.995, 'mg/dL'), 90, 0.02) // 4.995 is rounded
    close(units.fromModelUnits('crp', 0.1, 'mg/L'), 1, 1e-9)
  })

  // --- Seam 3: validation ---------------------------------------------------
  await test('rejects values outside a physiologically plausible range', () => {
    assert.equal(units.validateMarker('albumin', 4.2).ok, false, 'g/dL typed into a g/L field should fail')
    assert.equal(units.validateMarker('albumin', 42).ok, true)
    assert.equal(units.validateMarker('lymphocytePct', 130).ok, false)
    assert.equal(units.validateMarker('crp', -1).ok, false)
  })

  await test('raises CRP below the detection floor to the floor and says so', () => {
    const r = pheno.calculatePhenoAge({ ...typical50, crp: 0 }, 50)
    assert.ok(Number.isFinite(r.phenoAge))
    assert.ok(r.notes.some((n) => /CRP/.test(n)), 'expected a CRP floor note')
  })

  // --- Seam 4: what-if effects ---------------------------------------------
  await test('halving CRP lowers phenotypic age by the amount the formula gives', () => {
    const before = pheno.calculatePhenoAge(typical50, 50).phenoAge
    const after = pheno.whatIf(typical50, 50, { crp: 0.05 }).phenoAge
    close(before - after, 42.9558 - 42.2227, 0.001)
  })

  await test('ranks markers by how many years they add compared with mid-range', () => {
    const effects = pheno.markerEffects(inflamed60, 60)
    assert.equal(effects.length, 9)
    assert.ok(effects[0].years >= effects[1].years, 'sorted descending')
    assert.equal(effects[0].marker, 'rdw', 'RDW 15.5% is the largest driver here')
  })

  await test('splits the result into a mid-range baseline plus per-marker effects', () => {
    const baseline = pheno.midRangePhenoAge(50)
    close(baseline, 43.6808, 0.001, 'baseline (oracle: all markers at mid-range, age 50)')
    const total = pheno.markerEffects(typical50).reduce((sum, e) => sum + e.years, 0)
    close(baseline + total, 42.9558, 0.001, 'baseline + effects = Phenotypic Age')
  })

  // --- Seam 5: saved history -----------------------------------------------
  await test('round-trips saved panels and drops corrupt entries', () => {
    const entry = { id: 'a', date: '2026-01-10', age: 50, markers: typical50 }
    const raw = JSON.stringify([entry, { id: 'b', date: 'nope' }, 42])
    assert.deepEqual(history.parseHistory(raw), [entry])
    assert.deepEqual(history.parseHistory('not json'), [])
  })

  await test('drops saved panels with impossible dates or out-of-range values', () => {
    const good = { id: 'a', date: '2026-01-10', age: 50, markers: typical50 }
    const raw = JSON.stringify([
      { ...good, id: 'b', date: '2024-13-45' },
      { ...good, id: 'c', age: -3 },
      { ...good, id: 'd', markers: { ...typical50, albumin: 4.2 } },
      good,
    ])
    assert.deepEqual(history.parseHistory(raw).map((p) => p.id), ['a'])
  })

  // --- Seam 6: values shown in another unit survive a round trip ------------
  await test('a value converted for display parses back to the same stored value', async () => {
    const format = await server.ssrLoadModule('/src/lib/format.ts')
    const cases = [['creatinine', 80, 'mg/dL'], ['glucose', 5.0, 'mg/dL'], ['crp', 0.004 * 0.1 + 0.01, 'mg/L'], ['albumin', 42.3, 'g/dL']]
    for (const [id, model, unit] of cases) {
      const text = format.inputText(units.fromModelUnits(id, model, unit))
      close(units.toModelUnits(id, Number(text), unit), model, model * 1e-5, `${id} via "${text}" ${unit}`)
    }
  })
} finally {
  await server.close()
}

if (failed > 0) {
  console.error(`\n${failed} test(s) failed`)
  process.exit(1)
}
