import { useRef, useEffect, useMemo, useCallback } from 'react'
import type { GeneRegion } from '../types'

interface DNAStrandProps {
  regions: GeneRegion[]
  width?: number
  height?: number
  animate?: boolean
  showLabels?: boolean
  highlightRegion?: string | null
  onRegionHover?: (regionId: string | null, x: number, y: number) => void
  onRegionClick?: (regionId: string) => void
  className?: string
}

// Helix math — shared by path generation AND dot placement
const AMPLITUDE = 20
const FREQUENCY = 0.024
const BREATHE_SPEED = 0.001
const WAVE_SPEED = 0.0007

function getHelixY(x: number, phase: number, time: number, animated: boolean): number {
  const breathOffset = animated ? Math.sin(time * BREATHE_SPEED) * 2.5 : 0
  return Math.sin(x * FREQUENCY + phase + time * WAVE_SPEED) * (AMPLITUDE + breathOffset)
}

export default function DNAStrand({
  regions,
  width = 1200,
  height = 200,
  animate = true,
  showLabels = true,
  highlightRegion,
  onRegionHover,
  onRegionClick,
  className = '',
}: DNAStrandProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animRef = useRef<number>(0)
  const timeRef = useRef(0)

  const strandY = height / 2
  const padding = 60
  const strandWidth = width - padding * 2

  const regionPositions = useMemo(() => {
    const segmentWidth = strandWidth / regions.length
    return regions.map((r, i) => ({
      region: r,
      x: padding + segmentWidth * i + segmentWidth / 2,
      startX: padding + segmentWidth * i,
      endX: padding + segmentWidth * (i + 1),
      width: segmentWidth,
    }))
  }, [regions, strandWidth, padding])

  // Pre-assign each methylated site to top (π) or bottom (0) strand — alternating
  const dotAssignments = useMemo(() => {
    const list: Array<{
      id: string
      dotX: number
      phase: number   // Math.PI for top, 0 for bottom
      locked: boolean
      partial: boolean
      color: string
      size: number
    }> = []

    let toggle = 0
    regionPositions.forEach(({ region, startX, width: segWidth }) => {
      const methylated = region.sites.filter(s => s.state !== 'unmethylated').length
      const ratio = methylated / region.sites.length
      const color =
        ratio < 0.25 ? '#C8A870' :
        ratio < 0.45 ? '#E8985A' :
        ratio < 0.65 ? '#E06B5E' :
        ratio < 0.82 ? '#C0392B' : '#8B0000'

      region.sites.forEach((site, si) => {
        if (site.state === 'unmethylated') return
        const dotX = startX + (segWidth * (si + 0.5)) / region.sites.length
        list.push({
          id: `dot-${region.id}-${si}`,
          dotX,
          phase: toggle % 2 === 0 ? Math.PI : 0,
          locked: site.locked,
          partial: site.state === 'partial',
          color,
          size: site.locked ? 6.5 : site.state === 'partial' ? 5 : 4.5,
        })
        toggle++
      })
    })
    return list
  }, [regionPositions])

  const RUNG_COUNT = 34

  // Build helix path string
  const buildPath = useCallback((time: number, phase: number): string => {
    const N = 220
    let d = ''
    for (let i = 0; i <= N; i++) {
      const x = padding + (strandWidth * i) / N
      const y = strandY + getHelixY(x, phase, time, animate)
      d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `
    }
    return d
  }, [padding, strandWidth, strandY, animate])

  // Animation loop — updates paths, rungs, and ALL dot positions in sync
  useEffect(() => {
    if (!animate || !svgRef.current) return

    const loop = () => {
      timeRef.current += 16
      const t = timeRef.current
      const svg = svgRef.current
      if (!svg) return

      // Helix paths
      ;(svg.querySelector('#helix-top') as SVGPathElement)?.setAttribute('d', buildPath(t, Math.PI))
      ;(svg.querySelector('#helix-bottom') as SVGPathElement)?.setAttribute('d', buildPath(t, 0))

      // Rungs
      svg.querySelectorAll<SVGLineElement>('.dna-rung').forEach((rung, i) => {
        const x = padding + (strandWidth * i) / (RUNG_COUNT - 1)
        rung.setAttribute('y1', (strandY + getHelixY(x, Math.PI, t, true)).toFixed(1))
        rung.setAttribute('y2', (strandY + getHelixY(x, 0, t, true)).toFixed(1))
      })

      // Dots — each one locked to its strand
      dotAssignments.forEach(({ id, dotX, phase, size }) => {
        const dotY = strandY + getHelixY(dotX, phase, t, true)
        ;(svg.querySelector(`#${id}-glow`) as SVGCircleElement)?.setAttribute('cy', dotY.toFixed(1))
        ;(svg.querySelector(`#${id}-circle`) as SVGCircleElement)?.setAttribute('cy', dotY.toFixed(1))
        const lock = svg.querySelector(`#${id}-lock`) as SVGTextElement
        if (lock) lock.setAttribute('y', (dotY + size * 0.22).toFixed(1))
      })

      animRef.current = requestAnimationFrame(loop)
    }

    animRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animRef.current)
  }, [animate, buildPath, dotAssignments, padding, strandWidth, strandY, RUNG_COUNT])

  const getRegionColor = (region: GeneRegion): string => {
    const ratio = region.sites.filter(s => s.state !== 'unmethylated').length / region.sites.length
    if (ratio < 0.25) return '#C8A870'
    if (ratio < 0.45) return '#E8985A'
    if (ratio < 0.65) return '#E06B5E'
    if (ratio < 0.82) return '#C0392B'
    return '#8B0000'
  }

  const LABEL_OFFSET_ABOVE = AMPLITUDE + 22
  const LABEL_OFFSET_BELOW = AMPLITUDE + 16
  const ARC_OFFSET_BELOW = AMPLITUDE + 32
  const viewH = height + (showLabels ? 55 : 0)

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${viewH}`}
      className={`w-full ${className}`}
      style={{ maxHeight: viewH, overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="sg-top" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F0D5A8" />
          <stop offset="50%" stopColor="#E8985A" />
          <stop offset="100%" stopColor="#D4A76A" />
        </linearGradient>
        <linearGradient id="sg-bot" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F5E2C0" />
          <stop offset="50%" stopColor="#D4A76A" />
          <stop offset="100%" stopColor="#C48850" />
        </linearGradient>
        <filter id="dot-bloom" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="strand-glow" x="-5%" y="-50%" width="110%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#E8985A" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Region background bands */}
      {regionPositions.map(({ region, startX, width: sw }) => (
        <rect
          key={`bg-${region.id}`}
          x={startX + 3}
          y={strandY - AMPLITUDE - 14}
          width={sw - 6}
          height={(AMPLITUDE + 14) * 2}
          rx="10"
          fill={getRegionColor(region)}
          opacity={highlightRegion === region.id ? 0.13 : 0.045}
          className="transition-opacity duration-300"
        />
      ))}

      {/* Rungs */}
      {Array.from({ length: RUNG_COUNT }, (_, i) => {
        const x = padding + (strandWidth * i) / (RUNG_COUNT - 1)
        const yTop = strandY + getHelixY(x, Math.PI, 0, false)
        const yBot = strandY + getHelixY(x, 0, 0, false)
        // Opacity peaks when strands are far apart (rung is most visible)
        const spread = Math.abs(yTop - yBot) / (AMPLITUDE * 2)
        return (
          <line
            key={`rung-${i}`}
            className="dna-rung"
            x1={x}
            y1={yTop}
            x2={x}
            y2={yBot}
            stroke={`rgba(212,167,106,${(0.12 + spread * 0.28).toFixed(2)})`}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )
      })}

      {/* Bottom strand */}
      <path
        id="helix-bottom"
        d={buildPath(0, 0)}
        fill="none"
        stroke="url(#sg-bot)"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#strand-glow)"
        opacity="0.75"
      />

      {/* Top strand */}
      <path
        id="helix-top"
        d={buildPath(0, Math.PI)}
        fill="none"
        stroke="url(#sg-top)"
        strokeWidth="4.5"
        strokeLinecap="round"
        filter="url(#strand-glow)"
      />

      {/* Methylation dots — perfectly tracked on their strand */}
      {dotAssignments.map(({ id, dotX, phase, locked, partial, color, size }) => {
        const dotY = strandY + getHelixY(dotX, phase, 0, false)
        return (
          <g key={id}>
            {/* Soft outer glow */}
            <circle
              id={`${id}-glow`}
              cx={dotX}
              cy={dotY}
              r={size + 5}
              fill={color}
              opacity={locked ? 0.3 : 0.18}
            />
            {/* Main dot */}
            <circle
              id={`${id}-circle`}
              cx={dotX}
              cy={dotY}
              r={size}
              fill={partial ? '#E8985A' : color}
              stroke={locked ? 'rgba(255,255,255,0.85)' : 'none'}
              strokeWidth={locked ? 1.8 : 0}
              filter="url(#dot-bloom)"
            />
            {/* Lock mark */}
            {locked && (
              <text
                id={`${id}-lock`}
                x={dotX}
                y={dotY + size * 0.22}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="5.5"
                fill="white"
                fontWeight="bold"
              >
                ✕
              </text>
            )}
          </g>
        )
      })}

      {/* Labels and risk arcs */}
      {showLabels && regionPositions.map(({ region, x, startX, width: sw }) => {
        const rc = getRegionColor(region)
        const methylRatio = region.sites.filter(s => s.state !== 'unmethylated').length / region.sites.length
        const arcLen = Math.PI * Math.min(1, methylRatio)
        const r = 12
        const arcY = strandY + ARC_OFFSET_BELOW

        return (
          <g key={`lbl-${region.id}`}>
            {/* Gene name */}
            <text
              x={x}
              y={strandY - LABEL_OFFSET_ABOVE}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={highlightRegion === region.id ? '#3D2B1F' : '#8B7355'}
              fontFamily="var(--font-body)"
              className="transition-colors duration-300"
            >
              {region.name}
            </text>

            {/* Full name */}
            <text
              x={x}
              y={strandY + LABEL_OFFSET_BELOW}
              textAnchor="middle"
              fontSize="9"
              fill="#A89880"
              fontFamily="var(--font-body)"
            >
              {region.fullName}
            </text>

            {/* Risk arc */}
            <path
              d={`M ${x - r} ${arcY} A ${r} ${r} 0 0 1 ${x + r} ${arcY}`}
              fill="none"
              stroke="#E8D5C0"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {methylRatio > 0 && (
              <path
                d={`M ${(x + r * Math.cos(Math.PI)).toFixed(1)} ${(arcY + r * Math.sin(Math.PI)).toFixed(1)} A ${r} ${r} 0 ${arcLen > Math.PI ? 1 : 0} 1 ${(x + r * Math.cos(Math.PI + arcLen)).toFixed(1)} ${(arcY + r * Math.sin(Math.PI + arcLen)).toFixed(1)}`}
                fill="none"
                stroke={rc}
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}

            {/* Hover/click target */}
            <rect
              x={startX}
              y={strandY - AMPLITUDE - 26}
              width={sw}
              height={(AMPLITUDE + 26) * 2 + 28}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={(e) => {
                const b = (e.target as SVGRectElement).getBoundingClientRect()
                onRegionHover?.(region.id, b.x + b.width / 2, b.y)
              }}
              onMouseLeave={() => onRegionHover?.(null, 0, 0)}
              onClick={() => onRegionClick?.(region.id)}
            />
          </g>
        )
      })}

      {!showLabels && regionPositions.map(({ region, startX, width: sw }) => (
        <rect
          key={`ht-${region.id}`}
          x={startX}
          y={strandY - AMPLITUDE - 20}
          width={sw}
          height={(AMPLITUDE + 20) * 2}
          fill="transparent"
          className="cursor-pointer"
          onMouseEnter={(e) => {
            const b = (e.target as SVGRectElement).getBoundingClientRect()
            onRegionHover?.(region.id, b.x + b.width / 2, b.y)
          }}
          onMouseLeave={() => onRegionHover?.(null, 0, 0)}
          onClick={() => onRegionClick?.(region.id)}
        />
      ))}
    </svg>
  )
}
