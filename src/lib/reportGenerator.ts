import type { SimulationResult, UserProfile } from '../types'

export function generateReportHTML(profile: UserProfile, result: SimulationResult): string {
  const ageDiff = result.finalBiologicalAge - result.finalChronologicalAge
  const ageText = ageDiff > 0
    ? `${Math.round(Math.abs(ageDiff))} years older`
    : ageDiff < 0
    ? `${Math.round(Math.abs(ageDiff))} years younger`
    : 'the same as'

  const topRisks = [...result.regionRisks]
    .sort((a, b) => b.risk - a.risk)
    .slice(0, 3)

  const reversibleCount = result.years[result.years.length - 1]?.regions
    .flatMap(r => r.sites)
    .filter(s => s.reversible && s.state !== 'unmethylated').length || 0

  const permanentCount = result.years[result.years.length - 1]?.regions
    .flatMap(r => r.sites)
    .filter(s => s.locked).length || 0

  return `
    <div style="font-family: 'DM Sans', sans-serif; max-width: 700px; margin: 0 auto; padding: 40px; background: #FBF7F0; color: #3D2B1F;">
      <h1 style="font-family: 'Playfair Display', serif; font-size: 32px; color: #3D2B1F; margin-bottom: 8px;">Your EpiGenome Report</h1>
      <p style="color: #8B7355; margin-bottom: 32px;">Generated from ${profile.simulationYears}-year simulation</p>
      
      <div style="background: white; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
        <h2 style="font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 16px;">Age Analysis</h2>
        <p>Chronological Age: <strong>${result.finalChronologicalAge}</strong></p>
        <p>Biological Age: <strong style="color: ${ageDiff > 0 ? '#E06B5E' : '#8BAA7F'}">${Math.round(result.finalBiologicalAge)}</strong> (${ageText})</p>
        <p>Overall Risk: <strong>${result.overallRisk}%</strong></p>
      </div>

      <div style="background: white; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
        <h2 style="font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 16px;">Top Risk Regions</h2>
        ${topRisks.map(r => `<p><strong>${r.regionId}</strong> — ${r.risk}% risk, ${r.methylationPercent}% methylated</p>`).join('')}
      </div>

      <div style="background: white; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
        <h2 style="font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 16px;">Recommendations</h2>
        ${result.recommendations.map(r => `<p style="margin-bottom: 8px;">• ${r}</p>`).join('')}
      </div>

      <div style="background: white; border-radius: 16px; padding: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
        <h2 style="font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 16px;">Methylation Marks</h2>
        <p>Reversible marks: <strong>${reversibleCount}</strong></p>
        <p>Permanent (locked) marks: <strong>${permanentCount}</strong></p>
      </div>

      <p style="text-align: center; margin-top: 32px; color: #8B7355; font-size: 12px;">
        EpiGenome — Built by Hakim Chouaib • Health Informatics Research
      </p>
    </div>
  `
}

export function downloadReport(profile: UserProfile, result: SimulationResult) {
  const html = generateReportHTML(profile, result)
  const blob = new Blob([`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>EpiGenome Report</title>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    </head>
    <body style="margin: 0; background: #FBF7F0;">
      ${html}
    </body>
    </html>
  `], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'epigenome-report.html'
  a.click()
  URL.revokeObjectURL(url)
}
