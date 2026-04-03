// 3D animated SVG icons for lifestyle factors
// Each icon is a self-contained SVG with CSS animations

export function StressIcon({ value }: { value: number }) {
  const intensity = value / 10
  const color = value <= 3 ? '#8BAA7F' : value <= 6 ? '#E8985A' : '#E06B5E'
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="brain-grad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor={value <= 3 ? '#A8D5A2' : value <= 6 ? '#F2B97B' : '#F08080'} />
          <stop offset="100%" stopColor={value <= 3 ? '#5A8F55' : value <= 6 ? '#C96A20' : '#B22222'} />
        </radialGradient>
        <radialGradient id="brain-shine" cx="35%" cy="25%" r="40%">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <filter id="brain-shadow">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor={color} floodOpacity="0.4" />
        </filter>
        <style>{`
          @keyframes brain-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(${1 + intensity * 0.08}); }
          }
          @keyframes ring-expand {
            0% { r: 28; opacity: 0.6; }
            100% { r: 36; opacity: 0; }
          }
          .brain-body { 
            animation: brain-pulse ${3 - intensity * 1.5}s ease-in-out infinite;
            transform-origin: 32px 32px;
          }
        `}</style>
      </defs>

      {/* Pulsing rings for high stress */}
      {value > 5 && (
        <>
          <circle cx="32" cy="32" r="28" stroke={color} strokeWidth="1.5" fill="none" opacity="0">
            <animate attributeName="r" values="22;34" dur={`${2 - intensity * 0.8}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur={`${2 - intensity * 0.8}s`} repeatCount="indefinite" />
          </circle>
          {value > 7 && (
            <circle cx="32" cy="32" r="28" stroke={color} strokeWidth="1.5" fill="none" opacity="0">
              <animate attributeName="r" values="22;34" dur={`${2 - intensity * 0.8}s`} begin="0.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0" dur={`${2 - intensity * 0.8}s`} begin="0.4s" repeatCount="indefinite" />
            </circle>
          )}
        </>
      )}

      <g className="brain-body" filter="url(#brain-shadow)">
        {/* Brain shape */}
        <path
          d="M32 14 C24 14, 16 19, 15 27 C13 28, 11 31, 12 35 C11 38, 13 42, 17 43 C18 47, 22 50, 27 50 L37 50 C42 50, 46 47, 47 43 C51 42, 53 38, 52 35 C53 31, 51 28, 49 27 C48 19, 40 14, 32 14Z"
          fill="url(#brain-grad)"
        />
        {/* Brain centerline crease */}
        <path d="M32 16 C32 16, 31 25, 32 34 C32 40, 32 48, 32 50" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" fill="none" />
        {/* Left lobe wrinkles */}
        <path d="M20 28 C18 31, 19 34, 21 36" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M18 36 C20 39, 22 41, 25 42" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Right lobe wrinkles */}
        <path d="M44 28 C46 31, 45 34, 43 36" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M46 36 C44 39, 42 41, 39 42" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Shine overlay */}
        <path
          d="M32 14 C24 14, 16 19, 15 27 C13 28, 11 31, 12 35 C11 38, 13 42, 17 43 C18 47, 22 50, 27 50 L37 50 C42 50, 46 47, 47 43 C51 42, 53 38, 52 35 C53 31, 51 28, 49 27 C48 19, 40 14, 32 14Z"
          fill="url(#brain-shine)"
        />
      </g>

      {/* Stress lightning bolts for high values */}
      {value >= 7 && (
        <g opacity="0">
          <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" />
          <path d="M10 6 L6 14 L11 14 L7 22" stroke="#E06B5E" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 6 L58 14 L53 14 L57 22" stroke="#E06B5E" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}

export function DietIcon({ value }: { value: number }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bowl-grad" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#FFF8E8" />
          <stop offset="100%" stopColor="#E8C88A" />
        </radialGradient>
        <radialGradient id="bowl-inner" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={value >= 7 ? '#4CAF50' : value >= 4 ? '#8BC34A' : '#FF9800'} />
          <stop offset="100%" stopColor={value >= 7 ? '#2E7D32' : value >= 4 ? '#558B2F' : '#E65100'} />
        </radialGradient>
        <filter id="bowl-shadow">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#C8A050" floodOpacity="0.35" />
        </filter>
        <style>{`
          @keyframes float-leaf {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-4px) rotate(8deg); }
          }
          @keyframes shimmer {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }
          .leaf-1 { animation: float-leaf 2.4s ease-in-out infinite; transform-origin: 26px 26px; }
          .leaf-2 { animation: float-leaf 2.8s ease-in-out infinite 0.4s; transform-origin: 36px 24px; }
          .leaf-3 { animation: float-leaf 2.2s ease-in-out infinite 0.8s; transform-origin: 32px 20px; }
        `}</style>
      </defs>

      <g filter="url(#bowl-shadow)">
        {/* Bowl base */}
        <path d="M10 36 C10 50, 18 56, 32 56 C46 56, 54 50, 54 36 Z" fill="url(#bowl-grad)" />
        {/* Bowl rim */}
        <ellipse cx="32" cy="36" rx="22" ry="5" fill="#E8C88A" />
        <ellipse cx="32" cy="36" rx="22" ry="5" fill="white" opacity="0.3" />
        {/* Bowl contents */}
        <ellipse cx="32" cy="36" rx="20" ry="4" fill="url(#bowl-inner)" />
      </g>

      {/* Food items floating */}
      {value >= 3 && (
        <g className="leaf-1">
          {/* Leaf / lettuce */}
          <ellipse cx="26" cy="26" rx="7" ry="4" fill="#66BB6A" transform="rotate(-20 26 26)" />
          <path d="M22 27 C24 24, 28 24, 30 27" stroke="#43A047" strokeWidth="0.8" fill="none" />
        </g>
      )}
      {value >= 5 && (
        <g className="leaf-2">
          {/* Tomato */}
          <circle cx="38" cy="25" r="5" fill="#EF5350" />
          <ellipse cx="38" cy="21" rx="2" ry="1.5" fill="#66BB6A" />
          <path d="M35 23 C36 21, 40 21, 41 23" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" fill="none" />
        </g>
      )}
      {value >= 7 && (
        <g className="leaf-3">
          {/* Avocado half */}
          <ellipse cx="32" cy="18" rx="5" ry="7" fill="#8BC34A" />
          <ellipse cx="32" cy="19" rx="3" ry="4" fill="#F9A825" />
          <ellipse cx="32" cy="20" rx="1.5" ry="2" fill="#5D4037" />
        </g>
      )}

      {/* Sparkle for high quality diet */}
      {value >= 8 && (
        <g opacity="0">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
          <path d="M52 12 L53 8 L54 12 L58 13 L54 14 L53 18 L52 14 L48 13 Z" fill="#FFD54F" />
        </g>
      )}
    </svg>
  )
}

export function ExerciseIcon({ value }: { value: number }) {
  const speed = Math.max(0.6, 2.5 - value * 0.18)
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="runner-grad" cx="40%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#FFB74D" />
          <stop offset="100%" stopColor="#E65100" />
        </radialGradient>
        <radialGradient id="runner-shine" cx="30%" cy="20%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <filter id="runner-shadow">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#E65100" floodOpacity="0.3" />
        </filter>
        <style>{`
          @keyframes run {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-${value * 0.5}px); }
          }
          @keyframes motion-fade {
            0%, 100% { opacity: 0.7; }
            50% { opacity: 0.2; }
          }
          .runner-body { 
            animation: run ${speed}s ease-in-out infinite;
            transform-origin: 35px 35px;
          }
          .motion-line { animation: motion-fade ${speed * 0.8}s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Motion lines */}
      {value >= 3 && (
        <g className="motion-line">
          <line x1="8" y1="28" x2="20" y2="28" stroke="#E8985A" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <line x1="10" y1="34" x2="22" y2="34" stroke="#E8985A" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
          <line x1="12" y1="40" x2="24" y2="40" stroke="#E8985A" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
        </g>
      )}
      {value >= 7 && (
        <g className="motion-line" style={{ animationDelay: '0.2s' }}>
          <line x1="6" y1="22" x2="18" y2="22" stroke="#E06B5E" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
          <line x1="4" y1="44" x2="16" y2="44" stroke="#E06B5E" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
        </g>
      )}

      <g className="runner-body" filter="url(#runner-shadow)">
        {/* Head */}
        <circle cx="40" cy="14" r="7" fill="url(#runner-grad)" />
        <circle cx="40" cy="14" r="7" fill="url(#runner-shine)" />

        {/* Torso tilted forward */}
        <path d="M38 20 L34 35" stroke="url(#runner-grad)" strokeWidth="5" strokeLinecap="round" />

        {/* Arms */}
        <path d="M37 24 L28 20" stroke="url(#runner-grad)" strokeWidth="4" strokeLinecap="round" />
        <path d="M36 29 L45 25" stroke="url(#runner-grad)" strokeWidth="4" strokeLinecap="round" />

        {/* Legs */}
        <path d="M34 35 L26 46 L26 52" stroke="url(#runner-grad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 35 L40 45 L46 52" stroke="url(#runner-grad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Shoes */}
        <ellipse cx="26" cy="52" rx="5" ry="2.5" fill="#D4A76A" />
        <ellipse cx="46" cy="52" rx="5" ry="2.5" fill="#D4A76A" />
      </g>
    </svg>
  )
}

export function SleepIcon({ value }: { value: number }) {
  const quality = value / 10
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="moon-grad" cx="40%" cy="30%" r="65%">
          <stop offset="0%" stopColor={value >= 6 ? '#B39DDB' : value >= 3 ? '#CE93D8' : '#EF9A9A'} />
          <stop offset="100%" stopColor={value >= 6 ? '#512DA8' : value >= 3 ? '#7B1FA2' : '#C62828'} />
        </radialGradient>
        <radialGradient id="moon-shine" cx="30%" cy="25%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <filter id="moon-glow">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={value >= 6 ? '#9575CD' : '#CE93D8'} floodOpacity={0.3 + quality * 0.3} />
        </filter>
        <style>{`
          @keyframes moon-float {
            0%, 100% { transform: translateY(0) rotate(-5deg); }
            50% { transform: translateY(-5px) rotate(5deg); }
          }
          @keyframes star-twinkle {
            0%, 100% { opacity: 0.3; transform: scale(0.7); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          @keyframes star-twinkle2 {
            0%, 100% { opacity: 0.8; transform: scale(1); }
            50% { opacity: 0.2; transform: scale(0.6); }
          }
          .moon-body { 
            animation: moon-float 3s ease-in-out infinite;
            transform-origin: 32px 32px;
          }
          .star-1 { animation: star-twinkle 1.8s ease-in-out infinite; transform-origin: 14px 14px; }
          .star-2 { animation: star-twinkle2 2.2s ease-in-out infinite 0.5s; transform-origin: 50px 10px; }
          .star-3 { animation: star-twinkle 2.6s ease-in-out infinite 1s; transform-origin: 8px 44px; }
          .star-4 { animation: star-twinkle2 1.5s ease-in-out infinite 0.3s; transform-origin: 56px 40px; }
        `}</style>
      </defs>

      {/* Stars (more visible for higher quality sleep) */}
      <g className="star-1" opacity={0.3 + quality * 0.7}>
        <path d="M14 10 L15 7 L16 10 L19 11 L16 12 L15 15 L14 12 L11 11 Z" fill="#FFD54F" />
      </g>
      <g className="star-2" opacity={quality * 0.9}>
        <path d="M50 8 L51 5.5 L52 8 L54.5 9 L52 10 L51 12.5 L50 10 L47.5 9 Z" fill="#FFD54F" />
      </g>
      {value >= 5 && (
        <>
          <g className="star-3" opacity={0.4 + quality * 0.6}>
            <path d="M8 44 L8.8 41.5 L9.6 44 L12 44.8 L9.6 45.6 L8.8 48 L8 45.6 L5.5 44.8 Z" fill="#E1BEE7" />
          </g>
          <g className="star-4" opacity={quality * 0.8}>
            <circle cx="56" cy="40" r="1.5" fill="#FFD54F" />
            <circle cx="58" cy="36" r="1" fill="#FFD54F" opacity="0.7" />
          </g>
        </>
      )}

      {/* Small Zs for low sleep */}
      {value <= 4 && (
        <g opacity={1 - quality * 2} fontSize="10" fontWeight="bold" fill="#EF9A9A">
          <text x="48" y="24">z</text>
          <text x="52" y="16" fontSize="7">z</text>
        </g>
      )}

      <g className="moon-body" filter="url(#moon-glow)">
        {/* Crescent moon shape */}
        <path
          d="M32 10 C20 10, 12 20, 12 33 C12 46, 20 55, 32 55 C38 55, 44 52, 48 46 C42 46, 36 42, 32 37 C28 32, 27 25, 30 18 C27 14.5, 29 10, 32 10Z"
          fill="url(#moon-grad)"
        />
        {/* Shine */}
        <path
          d="M32 10 C20 10, 12 20, 12 33 C12 46, 20 55, 32 55 C38 55, 44 52, 48 46 C42 46, 36 42, 32 37 C28 32, 27 25, 30 18 C27 14.5, 29 10, 32 10Z"
          fill="url(#moon-shine)"
        />
        {/* Moon craters for texture */}
        <circle cx="22" cy="30" r="3" fill="rgba(0,0,0,0.06)" />
        <circle cx="19" cy="42" r="2" fill="rgba(0,0,0,0.05)" />
        <circle cx="30" cy="48" r="2.5" fill="rgba(0,0,0,0.06)" />
      </g>
    </svg>
  )
}

export function SmokingIcon({ active }: { active: boolean }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          @keyframes smoke-rise {
            0% { transform: translateY(0) scaleX(1); opacity: 0.8; }
            100% { transform: translateY(-12px) scaleX(1.4); opacity: 0; }
          }
          @keyframes smoke-wave {
            0% { transform: translateY(0) translateX(0); opacity: 0.6; }
            50% { transform: translateY(-6px) translateX(3px); opacity: 0.3; }
            100% { transform: translateY(-14px) translateX(-3px); opacity: 0; }
          }
          .smoke-1 { animation: smoke-rise 2s ease-out infinite; transform-origin: 24px 26px; }
          .smoke-2 { animation: smoke-wave 2.4s ease-out infinite 0.4s; transform-origin: 20px 26px; }
          .smoke-3 { animation: smoke-rise 2.8s ease-out infinite 0.8s; transform-origin: 28px 26px; }
        `}</style>
        <filter id="no-shadow">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={active ? '#B22222' : '#666'} floodOpacity="0.25" />
        </filter>
      </defs>

      {active ? (
        <>
          {/* Active smoking - cigarette with smoke */}
          <g filter="url(#no-shadow)">
            {/* Cigarette body */}
            <rect x="12" y="34" width="36" height="8" rx="4" fill="white" stroke="#E0E0E0" strokeWidth="1" />
            {/* Filter (orange) */}
            <rect x="44" y="34" width="8" height="8" rx="3" fill="#FF8A65" />
            {/* Tobacco end glow */}
            <circle cx="14" cy="38" r="4" fill="#FF5722" />
            <circle cx="14" cy="38" r="2.5" fill="#FF9800">
              <animate attributeName="opacity" values="0.7;1;0.7" dur="0.8s" repeatCount="indefinite" />
            </circle>
            {/* Cigarette paper lines */}
            <line x1="22" y1="35" x2="22" y2="41" stroke="#E0E0E0" strokeWidth="0.6" />
            <line x1="30" y1="35" x2="30" y2="41" stroke="#E0E0E0" strokeWidth="0.6" />
            <line x1="38" y1="35" x2="38" y2="41" stroke="#E0E0E0" strokeWidth="0.6" />
          </g>
          {/* Smoke wisps */}
          <g className="smoke-1" opacity="0.7">
            <path d="M14 30 C12 26, 16 22, 14 18" stroke="#9E9E9E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
          <g className="smoke-2" opacity="0.5">
            <path d="M17 28 C20 24, 16 20, 19 16" stroke="#BDBDBD" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
          <g className="smoke-3" opacity="0.4">
            <path d="M11 32 C8 28, 12 24, 10 20" stroke="#E0E0E0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>
          {/* Warning glow */}
          <circle cx="32" cy="32" r="28" stroke="#E06B5E" strokeWidth="1.5" strokeDasharray="4 4" fill="none" opacity="0.4">
            <animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="8s" repeatCount="indefinite" />
          </circle>
        </>
      ) : (
        <>
          {/* Non-smoking - cigarette with big cross */}
          <g opacity="0.35" filter="url(#no-shadow)">
            <rect x="12" y="34" width="36" height="8" rx="4" fill="#9E9E9E" />
            <rect x="44" y="34" width="8" height="8" rx="3" fill="#BDBDBD" />
          </g>
          {/* Green circle with checkmark */}
          <circle cx="32" cy="28" r="20" fill="#E8F5E9" stroke="#66BB6A" strokeWidth="2" />
          <circle cx="32" cy="28" r="20" fill="url(#no-fill-grad)" />
          <path d="M22 28 L28 34 L42 20" stroke="#43A047" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <animate attributeName="stroke-dasharray" values="0 30;30 0" dur="0.6s" fill="freeze" />
          </path>
          <defs>
            <radialGradient id="no-fill-grad" cx="40%" cy="30%" r="60%">
              <stop offset="0%" stopColor="white" stopOpacity="0.6" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
        </>
      )}
    </svg>
  )
}
