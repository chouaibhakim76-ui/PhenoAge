// ULTRA 3D animated SVG icons for lifestyle factors
// Each icon has deep gradients, specular highlights, glow effects and dynamic animations

export function StressIcon({ value }: { value: number }) {
  const intensity = value / 10
  const isHigh = value >= 7
  const isMid = value >= 4 && value < 7
  const c1 = isHigh ? '#F48080' : isMid ? '#F2B97B' : '#A8D5A2'
  const c2 = isHigh ? '#C62828' : isMid ? '#C96A20' : '#4A7A45'
  const glow = isHigh ? '#E06B5E' : isMid ? '#E8985A' : '#8BAA7F'
  const pulseSpeed = isHigh ? '0.8s' : isMid ? '1.4s' : '2.5s'
  const uid = `stress${value}`
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* 3D sphere-like gradient */}
        <radialGradient id={`${uid}bg`} cx="42%" cy="30%" r="65%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="55%" stopColor={isHigh ? '#D44040' : isMid ? '#D48840' : '#6BA060'} />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
        {/* specular highlight */}
        <radialGradient id={`${uid}shine`} cx="30%" cy="20%" r="45%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="60%" stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        {/* rim light */}
        <radialGradient id={`${uid}rim`} cx="80%" cy="85%" r="50%">
          <stop offset="0%" stopColor={glow} stopOpacity="0.35" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        {/* ambient glow filter */}
        <filter id={`${uid}glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id={`${uid}shadow`}>
          <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor={glow} floodOpacity={0.3 + intensity * 0.3} />
        </filter>
        <style>{`
          @keyframes ${uid}pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(${1 + intensity * 0.1}); }
          }
          @keyframes ${uid}ring {
            0% { r: 23; opacity: ${0.4 + intensity * 0.4}; }
            100% { r: 36; opacity: 0; }
          }
          @keyframes ${uid}arc {
            0%, 100% { opacity: 0; }
            10%, 90% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          @keyframes ${uid}neural {
            0%, 100% { stroke-dashoffset: 40; opacity: 0.2; }
            50% { stroke-dashoffset: 0; opacity: ${0.4 + intensity * 0.5}; }
          }
          .${uid}body {
            animation: ${uid}pulse ${pulseSpeed} ease-in-out infinite;
            transform-origin: 36px 36px;
          }
          .${uid}neural { 
            stroke-dasharray: 40;
            animation: ${uid}neural 1.8s ease-in-out infinite;
          }
          .${uid}neural2 { 
            stroke-dasharray: 40;
            animation: ${uid}neural 1.8s ease-in-out 0.6s infinite;
          }
          .${uid}neural3 { 
            stroke-dasharray: 40;
            animation: ${uid}neural 1.8s ease-in-out 1.2s infinite;
          }
        `}</style>
      </defs>

      {/* pulsing halo rings */}
      <circle cx="36" cy="36" r="23" stroke={glow} strokeWidth="1.5" fill="none">
        <animate attributeName="r" values="23;36" dur={pulseSpeed} repeatCount="indefinite" />
        <animate attributeName="opacity" values={`${0.4 + intensity * 0.4};0`} dur={pulseSpeed} repeatCount="indefinite" />
      </circle>
      {isHigh && (
        <circle cx="36" cy="36" r="23" stroke={glow} strokeWidth="1" fill="none">
          <animate attributeName="r" values="23;36" dur={pulseSpeed} begin="0.35s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0" dur={pulseSpeed} begin="0.35s" repeatCount="indefinite" />
        </circle>
      )}

      {/* neural network lines (synapses firing) */}
      <path className={`${uid}neural`} d="M20 28 C26 22, 32 32, 38 26 C42 22, 46 30, 52 26" stroke={glow} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path className={`${uid}neural2`} d="M18 36 C24 30, 30 42, 36 36 C40 32, 44 40, 52 38" stroke={glow} strokeWidth="1" fill="none" strokeLinecap="round" />
      <path className={`${uid}neural3`} d="M22 44 C28 38, 34 48, 40 44 C44 40, 48 46, 54 44" stroke={glow} strokeWidth="0.8" fill="none" strokeLinecap="round" />

      {/* main brain body */}
      <g className={`${uid}body`} filter={`url(#${uid}shadow)`}>
        {/* back shadow for 3D depth */}
        <path
          d="M36 16 C26 16, 17 22, 16 31 C14 32, 11 36, 13 41 C11 44, 13 49, 18 50 C19 55, 24 58, 30 58 L42 58 C48 58, 53 55, 54 50 C59 49, 61 44, 59 41 C61 36, 58 32, 56 31 C55 22, 46 16, 36 16Z"
          fill={c2} opacity="0.4" transform="translate(2,3)"
        />
        {/* main brain */}
        <path
          d="M36 16 C26 16, 17 22, 16 31 C14 32, 11 36, 13 41 C11 44, 13 49, 18 50 C19 55, 24 58, 30 58 L42 58 C48 58, 53 55, 54 50 C59 49, 61 44, 59 41 C61 36, 58 32, 56 31 C55 22, 46 16, 36 16Z"
          fill={`url(#${uid}bg)`}
        />
        {/* centerline fissure */}
        <path d="M36 18 C35 28, 36 40, 36 58" stroke="rgba(0,0,0,0.15)" strokeWidth="1.8" fill="none" />
        {/* left lobe folds */}
        <path d="M22 32 C19 36, 20 40, 23 42" stroke="rgba(0,0,0,0.12)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M19 42 C22 46, 25 48, 28 49" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M24 26 C21 29, 22 32, 24 34" stroke="rgba(0,0,0,0.08)" strokeWidth="1" fill="none" strokeLinecap="round" />
        {/* right lobe folds */}
        <path d="M50 32 C53 36, 52 40, 49 42" stroke="rgba(0,0,0,0.12)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M53 42 C50 46, 47 48, 44 49" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M48 26 C51 29, 50 32, 48 34" stroke="rgba(0,0,0,0.08)" strokeWidth="1" fill="none" strokeLinecap="round" />
        {/* specular highlight */}
        <path
          d="M36 16 C26 16, 17 22, 16 31 C14 32, 11 36, 13 41 C11 44, 13 49, 18 50 C19 55, 24 58, 30 58 L42 58 C48 58, 53 55, 54 50 C59 49, 61 44, 59 41 C61 36, 58 32, 56 31 C55 22, 46 16, 36 16Z"
          fill={`url(#${uid}shine)`}
        />
        {/* rim light */}
        <path
          d="M36 16 C26 16, 17 22, 16 31 C14 32, 11 36, 13 41 C11 44, 13 49, 18 50 C19 55, 24 58, 30 58 L42 58 C48 58, 53 55, 54 50 C59 49, 61 44, 59 41 C61 36, 58 32, 56 31 C55 22, 46 16, 36 16Z"
          fill={`url(#${uid}rim)`}
        />
      </g>

      {/* Electric sparks for high stress */}
      {isHigh && (
        <g>
          <path d="M8 8 L5 16 L11 16 L8 24" stroke="#E06B5E" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${uid}glow)`}>
            <animate attributeName="opacity" values="0;1;1;0;0;0" dur="1.1s" repeatCount="indefinite" />
          </path>
          <path d="M64 8 L67 16 L61 16 L64 24" stroke="#F0A080" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${uid}glow)`}>
            <animate attributeName="opacity" values="0;0;0;1;1;0" dur="1.1s" repeatCount="indefinite" />
          </path>
          <path d="M8 50 L5 58 L11 58 L8 66" stroke="#E06B5E" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <animate attributeName="opacity" values="0;0;1;0;0;0" dur="1.8s" begin="0.3s" repeatCount="indefinite" />
          </path>
        </g>
      )}

      {/* floating spark particles */}
      {[12,60,6,66,36,36].map((x,i) => (
        <circle key={i} cx={x} cy={i < 2 ? 6 : i < 4 ? 66 : (i===4 ? 4 : 68)} r={i%2===0?1.5:1} fill={glow}>
          <animate attributeName="opacity" values={i%2===0?"0;1;0":"0;0;1;0"} dur={`${1.2 + i*0.3}s`} begin={`${i*0.22}s`} repeatCount="indefinite" />
          <animate attributeName="r" values={i%2===0?"0;2;0":"0;1.5;0"} dur={`${1.2 + i*0.3}s`} begin={`${i*0.22}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  )
}

export function DietIcon({ value }: { value: number }) {
  const uid = `diet${value}`
  const freshColor = value >= 7 ? '#52C45A' : value >= 4 ? '#78B84A' : '#E8985A'
  const freshDark = value >= 7 ? '#2A7D30' : value >= 4 ? '#3D6A20' : '#B05A10'
  const bowlGold1 = '#FFF0C0'
  const bowlGold2 = '#D4A76A'
  const bowlGold3 = '#A87840'
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Bowl outer gradient — warm gold ceramic */}
        <linearGradient id={`${uid}bowl`} x1="36" y1="36" x2="36" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={bowlGold1} />
          <stop offset="40%" stopColor={bowlGold2} />
          <stop offset="100%" stopColor={bowlGold3} />
        </linearGradient>
        {/* bowl rim specular */}
        <linearGradient id={`${uid}rim`} x1="14" y1="0" x2="58" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.1" />
          <stop offset="35%" stopColor="white" stopOpacity="0.7" />
          <stop offset="65%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
        {/* food fill gradient */}
        <radialGradient id={`${uid}food`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor={freshColor} />
          <stop offset="100%" stopColor={freshDark} />
        </radialGradient>
        {/* sparkle overlay */}
        <radialGradient id={`${uid}glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={freshColor} stopOpacity="0.25" />
          <stop offset="100%" stopColor={freshColor} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}shadow`}>
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor={bowlGold2} floodOpacity="0.45" />
        </filter>
        <filter id={`${uid}fshadow`}>
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={freshDark} floodOpacity="0.3" />
        </filter>
        <style>{`
          @keyframes ${uid}float1 { 0%,100%{transform:translateY(0) rotate(-15deg) scale(1);} 50%{transform:translateY(-5px) rotate(-8deg) scale(1.05);} }
          @keyframes ${uid}float2 { 0%,100%{transform:translateY(0) rotate(10deg) scale(1);} 50%{transform:translateY(-7px) rotate(18deg) scale(1.08);} }
          @keyframes ${uid}float3 { 0%,100%{transform:translateY(0) rotate(0deg) scale(1);} 50%{transform:translateY(-4px) rotate(-5deg) scale(1.04);} }
          @keyframes ${uid}orbit { from{transform:rotate(0deg) translateX(22px) rotate(0deg);} to{transform:rotate(360deg) translateX(22px) rotate(-360deg);} }
          @keyframes ${uid}spark { 0%,100%{opacity:0;transform:scale(0);} 50%{opacity:1;transform:scale(1);} }
          .${uid}f1{animation:${uid}float1 2.2s ease-in-out infinite; transform-origin:26px 24px;}
          .${uid}f2{animation:${uid}float2 2.8s ease-in-out infinite 0.5s; transform-origin:42px 22px;}
          .${uid}f3{animation:${uid}float3 2.0s ease-in-out infinite 1s; transform-origin:34px 16px;}
          .${uid}orbit{animation:${uid}orbit 4s linear infinite; transform-origin:36px 36px;}
          .${uid}spark1{animation:${uid}spark 1.8s ease-in-out infinite;}
          .${uid}spark2{animation:${uid}spark 2.2s ease-in-out infinite 0.6s;}
          .${uid}spark3{animation:${uid}spark 1.6s ease-in-out infinite 1.1s;}
        `}</style>
      </defs>

      {/* ambient glow under bowl */}
      <ellipse cx="36" cy="64" rx="22" ry="5" fill={bowlGold2} opacity="0.18" />

      {/* orbiting vitamin dot — only for high values */}
      {value >= 7 && (
        <g className={`${uid}orbit`}>
          <circle cx="36" cy="14" r="3.5" fill={freshColor} opacity="0.8" />
          <circle cx="36" cy="14" r="3.5" fill="white" opacity="0.25" />
        </g>
      )}

      {/* Floating food items ABOVE bowl */}
      {value >= 2 && (
        <g className={`${uid}f1`} filter={`url(#${uid}fshadow)`}>
          {/* stylized leaf */}
          <path d="M20 28 C16 22, 24 16, 28 22 C30 25, 26 30, 20 28Z" fill="#5DBF63" />
          <path d="M20 28 C22 24, 26 20, 28 22" stroke="#2E8A34" strokeWidth="0.8" fill="none" />
          <path d="M22 26 C23 24, 25 23, 26 24" stroke="rgba(255,255,255,0.4)" strokeWidth="0.7" fill="none" />
        </g>
      )}
      {value >= 4 && (
        <g className={`${uid}f2`} filter={`url(#${uid}fshadow)`}>
          {/* tomato sphere */}
          <circle cx="44" cy="22" r="7" fill="#EF4444" />
          <circle cx="44" cy="22" r="7" fill="url(#tomato_shine_d)" />
          <defs>
            <radialGradient id="tomato_shine_d" cx="35%" cy="28%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.5" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M42 16 C42 14, 44 13, 46 15" stroke="#2E7D32" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M44 16 L44 14" stroke="#388E3C" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {value >= 7 && (
        <g className={`${uid}f3`} filter={`url(#${uid}fshadow)`}>
          {/* avocado */}
          <path d="M34 8 C28 8, 24 14, 24 20 C24 26, 28 30, 34 30 C40 30, 44 26, 44 20 C44 14, 40 8, 34 8Z" fill="#78B848" />
          <path d="M34 8 C28 8, 24 14, 24 20 C24 26, 28 30, 34 30 C40 30, 44 26, 44 20 C44 14, 40 8, 34 8Z" fill="url(#avo_shine)" />
          <defs>
            <radialGradient id="avo_shine" cx="35%" cy="25%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.3" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="34" cy="20" rx="5" ry="7" fill="#F9C840" />
          <ellipse cx="34" cy="20" rx="3" ry="4.5" fill="#7D4E28" />
        </g>
      )}

      {/* Bowl */}
      <g filter={`url(#${uid}shadow)`}>
        {/* bowl body shape */}
        <path d="M10 40 C10 57, 20 64, 36 64 C52 64, 62 57, 62 40 Z" fill={`url(#${uid}bowl)`} />
        {/* bowl inner shadow */}
        <path d="M10 40 C10 57, 20 64, 36 64 C52 64, 62 57, 62 40 Z" fill="rgba(0,0,0,0.06)" />
        {/* bowl rim ellipse */}
        <ellipse cx="36" cy="40" rx="26" ry="6.5" fill={bowlGold2} />
        {/* rim specular */}
        <ellipse cx="36" cy="40" rx="26" ry="6.5" fill={`url(#${uid}rim)`} />
        {/* food contents visible in bowl */}
        <ellipse cx="36" cy="40" rx="23" ry="5" fill={`url(#${uid}food)`} />
        {/* food surface shine */}
        <ellipse cx="32" cy="39" rx="8" ry="2.5" fill="rgba(255,255,255,0.3)" />
      </g>

      {/* Sparkle stars for high quality */}
      {value >= 6 && (
        <>
          <g className={`${uid}spark1`}>
            <path d="M60 14 L61 11 L62 14 L65 15 L62 16 L61 19 L60 16 L57 15Z" fill="#FFD54F" />
          </g>
          <g className={`${uid}spark2`}>
            <path d="M10 16 L11 13.5 L12 16 L14.5 17 L12 18 L11 20.5 L10 18 L7.5 17Z" fill="#FFD54F" />
          </g>
          <g className={`${uid}spark3`}>
            <circle cx="58" cy="42" r="2" fill="#FFE082" />
          </g>
        </>
      )}
    </svg>
  )
}

export function ExerciseIcon({ value }: { value: number }) {
  const uid = `ex${value}`
  const speed = Math.max(0.5, 2.2 - value * 0.16)
  const energy = value / 10
  const c1 = '#FFB74D'
  const c2 = '#E65100'
  const accent = '#E8985A'
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`${uid}body`} cx="40%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#FFD082" />
          <stop offset="50%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
        <radialGradient id={`${uid}head`} cx="38%" cy="28%" r="60%">
          <stop offset="0%" stopColor="#FFD090" />
          <stop offset="100%" stopColor="#C07030" />
        </radialGradient>
        <radialGradient id={`${uid}headshine`} cx="30%" cy="22%" r="45%">
          <stop offset="0%" stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}shadow`} cx="50%" cy="100%" r="50%">
          <stop offset="0%" stopColor={c2} stopOpacity="0.35" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}glow`}>
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor={accent} floodOpacity={0.2 + energy * 0.35} />
        </filter>
        <filter id={`${uid}streak`}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
        </filter>
        <style>{`
          @keyframes ${uid}run {
            0%   { transform: translateY(0px)   rotate(0deg); }
            25%  { transform: translateY(-${4 + value * 0.5}px) rotate(-2deg); }
            50%  { transform: translateY(0px)   rotate(0deg); }
            75%  { transform: translateY(-${2 + value * 0.3}px) rotate(1deg); }
            100% { transform: translateY(0px)   rotate(0deg); }
          }
          @keyframes ${uid}streak {
            0%,100% { opacity:0; transform: scaleX(0.3); }
            50% { opacity:${0.3 + energy * 0.5}; transform: scaleX(1); }
          }
          @keyframes ${uid}particle {
            0% { opacity:0; transform: translate(0,0) scale(0); }
            30% { opacity:0.9; transform: translate(-8px, -4px) scale(1); }
            100% { opacity:0; transform: translate(-20px, -10px) scale(0.3); }
          }
          @keyframes ${uid}shadow {
            0%, 100% { transform: scaleX(1); opacity: 0.3; }
            50% { transform: scaleX(0.7); opacity: 0.15; }
          }
          .${uid}runner {
            animation: ${uid}run ${speed}s ease-in-out infinite;
            transform-origin: 44px 44px;
          }
          .${uid}s1 { animation: ${uid}streak ${speed}s ease-in-out infinite; transform-origin: 22px 28px; }
          .${uid}s2 { animation: ${uid}streak ${speed}s ease-in-out infinite 0.1s; transform-origin: 22px 36px; }
          .${uid}s3 { animation: ${uid}streak ${speed}s ease-in-out infinite 0.2s; transform-origin: 22px 44px; }
          .${uid}p1 { animation: ${uid}particle ${speed * 1.2}s ease-out infinite; }
          .${uid}p2 { animation: ${uid}particle ${speed * 1.2}s ease-out infinite 0.2s; }
          .${uid}p3 { animation: ${uid}particle ${speed * 1.2}s ease-out infinite 0.4s; }
          .${uid}groundshadow { animation: ${uid}shadow ${speed}s ease-in-out infinite; transform-origin: 44px 69px; }
        `}</style>
      </defs>

      {/* Ground shadow */}
      <g className={`${uid}groundshadow`}>
        <ellipse cx="44" cy="69" rx="16" ry="3" fill={c2} opacity="0.25" filter={`url(#${uid}streak)`} />
      </g>

      {/* Speed streaks */}
      {value >= 3 && (
        <>
          <g className={`${uid}s1`}>
            <line x1="6" y1="28" x2="24" y2="28" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g className={`${uid}s2`}>
            <line x1="8" y1="36" x2="24" y2="36" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className={`${uid}s3`}>
            <line x1="10" y1="44" x2="24" y2="44" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </>
      )}
      {value >= 7 && (
        <>
          <g className={`${uid}p1`}>
            <circle cx="38" cy="24" r="2.5" fill="#FFD082" />
          </g>
          <g className={`${uid}p2`}>
            <circle cx="34" cy="20" r="2" fill={c1} />
          </g>
          <g className={`${uid}p3`}>
            <circle cx="42" cy="18" r="1.5" fill="#E06B5E" />
          </g>
        </>
      )}

      {/* Runner */}
      <g className={`${uid}runner`} filter={`url(#${uid}glow)`}>
        {/* Head with 3D shine */}
        <circle cx="48" cy="15" r="9" fill={`url(#${uid}head)`} />
        <circle cx="48" cy="15" r="9" fill={`url(#${uid}headshine)`} />
        {/* neck */}
        <line x1="48" y1="24" x2="46" y2="28" stroke={`url(#${uid}body)`} strokeWidth="5" strokeLinecap="round" />
        {/* torso forward lean */}
        <path d="M46 28 L40 44" stroke={`url(#${uid}body)`} strokeWidth="6" strokeLinecap="round" />
        {/* arm 1 — back */}
        <path d="M44 32 L34 26" stroke={`url(#${uid}body)`} strokeWidth="4.5" strokeLinecap="round" />
        {/* arm 2 — forward */}
        <path d="M44 36 L54 30" stroke={`url(#${uid}body)`} strokeWidth="4.5" strokeLinecap="round" />
        {/* leg 1 — back stride */}
        <path d="M40 44 L30 56 L28 64" stroke={`url(#${uid}body)`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {/* leg 2 — forward stride */}
        <path d="M40 44 L48 56 L56 64" stroke={`url(#${uid}body)`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {/* shoes */}
        <ellipse cx="26" cy="64" rx="7" ry="3" fill={c2} />
        <ellipse cx="26" cy="64" rx="7" ry="3" fill="rgba(255,255,255,0.2)" />
        <ellipse cx="56" cy="64" rx="7" ry="3" fill="#D4A76A" />
        <ellipse cx="56" cy="64" rx="7" ry="3" fill="rgba(255,255,255,0.2)" />
      </g>

      {/* Energy aura ring */}
      {value >= 8 && (
        <circle cx="44" cy="36" r="24" stroke={accent} strokeWidth="1" fill="none" opacity="0">
          <animate attributeName="r" values="20;32" dur={`${speed * 1.5}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0" dur={`${speed * 1.5}s`} repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  )
}

export function SleepIcon({ value }: { value: number }) {
  const uid = `sleep${value}`
  const quality = value / 10
  const isGood = value >= 6
  const isMid = value >= 3 && value < 6
  const moonC1 = isGood ? '#C5A8E8' : isMid ? '#CE93D8' : '#EF9A9A'
  const moonC2 = isGood ? '#4527A0' : isMid ? '#7B1FA2' : '#C62828'
  const glowC = isGood ? '#9575CD' : isMid ? '#CE93D8' : '#EF9A9A'
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Deep 3D moon gradient */}
        <radialGradient id={`${uid}moon`} cx="38%" cy="28%" r="65%">
          <stop offset="0%" stopColor={moonC1} />
          <stop offset="50%" stopColor={isGood ? '#7E57C2' : isMid ? '#AB47BC' : '#E57373'} />
          <stop offset="100%" stopColor={moonC2} />
        </radialGradient>
        <radialGradient id={`${uid}shine`} cx="28%" cy="22%" r="45%">
          <stop offset="0%" stopColor="white" stopOpacity="0.55" />
          <stop offset="60%" stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}rim`} cx="80%" cy="80%" r="50%">
          <stop offset="0%" stopColor={glowC} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glowC} stopOpacity="0" />
        </radialGradient>
        {/* nebula glow inside crescent */}
        <radialGradient id={`${uid}nebula`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowC} stopOpacity={0.15 + quality * 0.2} />
          <stop offset="100%" stopColor={glowC} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}glow`}>
          <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor={glowC} floodOpacity={0.25 + quality * 0.35} />
        </filter>
        <filter id={`${uid}starglow`}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <style>{`
          @keyframes ${uid}float {
            0%,100% { transform: translateY(0) rotate(-4deg); }
            50% { transform: translateY(-6px) rotate(4deg); }
          }
          @keyframes ${uid}tw1 { 0%,100%{opacity:0.2;transform:scale(0.5);} 50%{opacity:1;transform:scale(1.3);} }
          @keyframes ${uid}tw2 { 0%,100%{opacity:0.7;transform:scale(0.8);} 50%{opacity:0.15;transform:scale(0.4);} }
          @keyframes ${uid}shoot {
            0% { transform: translate(0,0) scaleX(0); opacity: 0.9; }
            70% { transform: translate(-30px, 12px) scaleX(1); opacity: 0.5; }
            100% { transform: translate(-45px, 18px) scaleX(0.3); opacity: 0; }
          }
          @keyframes ${uid}zzz {
            0%   { transform: translate(0, 0) scale(1); opacity: 0.8; }
            100% { transform: translate(8px, -14px) scale(1.3); opacity: 0; }
          }
          .${uid}moon { animation: ${uid}float 3.5s ease-in-out infinite; transform-origin: 32px 36px; }
          .${uid}s1 { animation: ${uid}tw1 1.6s ease-in-out infinite; transform-origin: 14px 14px; }
          .${uid}s2 { animation: ${uid}tw2 2.1s ease-in-out infinite 0.4s; transform-origin: 56px 12px; }
          .${uid}s3 { animation: ${uid}tw1 2.5s ease-in-out infinite 0.9s; transform-origin: 8px 48px; }
          .${uid}s4 { animation: ${uid}tw2 1.4s ease-in-out infinite 1.3s; transform-origin: 62px 46px; }
          .${uid}s5 { animation: ${uid}tw1 1.9s ease-in-out infinite 0.7s; transform-origin: 34px 8px; }
          .${uid}shoot { animation: ${uid}shoot 3s ease-in 2s infinite; transform-origin: 58px 18px; }
          .${uid}z1 { animation: ${uid}zzz 2s ease-out infinite; }
          .${uid}z2 { animation: ${uid}zzz 2s ease-out infinite 0.5s; }
          .${uid}z3 { animation: ${uid}zzz 2s ease-out infinite 1s; }
        `}</style>
      </defs>

      {/* Stars scattered around */}
      <g className={`${uid}s1`} opacity={0.3 + quality * 0.7} filter={`url(#${uid}starglow)`}>
        <path d="M14 11 L15.2 8 L16.4 11 L19.5 12 L16.4 13 L15.2 16 L14 13 L10.9 12Z" fill="#FFD54F" />
      </g>
      <g className={`${uid}s2`} opacity={quality}>
        <path d="M56 10 L57 8 L58 10 L60 11 L58 12 L57 14 L56 12 L54 11Z" fill="#FFD54F" />
      </g>
      <g className={`${uid}s5`} opacity={0.5 + quality * 0.5}>
        <circle cx="34" cy="7" r="1.5" fill="#FFE082" />
      </g>
      {value >= 4 && (
        <>
          <g className={`${uid}s3`} opacity={0.3 + quality * 0.7} filter={`url(#${uid}starglow)`}>
            <path d="M8 48 L9 45.5 L10 48 L12.5 49 L10 50 L9 52.5 L8 50 L5.5 49Z" fill="#E1BEE7" />
          </g>
          <g className={`${uid}s4`} opacity={quality * 0.9}>
            <circle cx="62" cy="46" r="2" fill="#FFD54F" />
            <circle cx="65" cy="40" r="1.2" fill="#FFD54F" opacity="0.7" />
          </g>
        </>
      )}

      {/* Shooting star for high quality sleep */}
      {isGood && (
        <g className={`${uid}shoot`}>
          <line x1="58" y1="18" x2="58" y2="18" stroke="#FFD54F" strokeWidth="1.5" strokeLinecap="round">
            <animate attributeName="x2" values="58;26" dur="0.5s" fill="freeze" begin={`${uid}shoot.beginEvent`} />
          </line>
          <path d="M58 18 L42 22" stroke="url(#shoot_grad)" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          <defs>
            <linearGradient id="shoot_grad" x1="58" y1="18" x2="42" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD54F" />
              <stop offset="100%" stopColor="#FFD54F" stopOpacity="0" />
            </linearGradient>
          </defs>
        </g>
      )}

      {/* ZZZ for bad sleep */}
      {value <= 4 && (
        <>
          <g className={`${uid}z1`} fontSize="11" fontWeight="900" fill={glowC} opacity={0.9 - quality}>
            <text x="50" y="28" fontFamily="Arial" fontSize="12" fontWeight="bold">z</text>
          </g>
          <g className={`${uid}z2`} fontSize="10" fontWeight="900" fill={glowC} opacity={0.7 - quality * 0.5}>
            <text x="54" y="20" fontFamily="Arial" fontSize="9" fontWeight="bold">z</text>
          </g>
          <g className={`${uid}z3`} fontWeight="bold" fill={glowC} opacity={0.5 - quality * 0.3}>
            <text x="57" y="13" fontFamily="Arial" fontSize="7" fontWeight="bold">z</text>
          </g>
        </>
      )}

      {/* Moon */}
      <g className={`${uid}moon`} filter={`url(#${uid}glow)`}>
        {/* shadow clone for 3D depth */}
        <path
          d="M36 12 C22 12, 12 23, 12 37 C12 51, 22 62, 36 62 C43 62, 50 59, 55 53 C47 53, 40 48, 36 42 C31 36, 30 27, 34 20 Z"
          fill={moonC2} opacity="0.35" transform="translate(3,4)"
        />
        {/* main crescent */}
        <path
          d="M36 12 C22 12, 12 23, 12 37 C12 51, 22 62, 36 62 C43 62, 50 59, 55 53 C47 53, 40 48, 36 42 C31 36, 30 27, 34 20 Z"
          fill={`url(#${uid}moon)`}
        />
        {/* nebula inner glow */}
        <path
          d="M36 12 C22 12, 12 23, 12 37 C12 51, 22 62, 36 62 C43 62, 50 59, 55 53 C47 53, 40 48, 36 42 C31 36, 30 27, 34 20 Z"
          fill={`url(#${uid}nebula)`}
        />
        {/* specular highlight */}
        <path
          d="M36 12 C22 12, 12 23, 12 37 C12 51, 22 62, 36 62 C43 62, 50 59, 55 53 C47 53, 40 48, 36 42 C31 36, 30 27, 34 20 Z"
          fill={`url(#${uid}shine)`}
        />
        {/* rim glow */}
        <path
          d="M36 12 C22 12, 12 23, 12 37 C12 51, 22 62, 36 62 C43 62, 50 59, 55 53 C47 53, 40 48, 36 42 C31 36, 30 27, 34 20 Z"
          fill={`url(#${uid}rim)`}
        />
        {/* crater textures */}
        <circle cx="22" cy="33" r="4" fill="rgba(0,0,0,0.07)" />
        <circle cx="19" cy="46" r="2.5" fill="rgba(0,0,0,0.06)" />
        <circle cx="30" cy="55" r="3" fill="rgba(0,0,0,0.07)" />
        <circle cx="26" cy="24" r="2" fill="rgba(0,0,0,0.05)" />
      </g>
    </svg>
  )
}

export function SmokingIcon({ active }: { active: boolean }) {
  const uid = active ? 'smoke_on' : 'smoke_off'
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {active ? (
          <>
            <linearGradient id={`${uid}cig`} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FF5722" />
              <stop offset="8%" stopColor="#FFFFFF" />
              <stop offset="85%" stopColor="#F5F5F5" />
              <stop offset="100%" stopColor="#FF8A65" />
            </linearGradient>
            <radialGradient id={`${uid}ember`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFEB3B" />
              <stop offset="40%" stopColor="#FF9800" />
              <stop offset="100%" stopColor="#FF5722" />
            </radialGradient>
            <filter id={`${uid}glow`}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id={`${uid}shadow`}>
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#8B0000" floodOpacity="0.3" />
            </filter>
          </>
        ) : (
          <>
            <radialGradient id={`${uid}lung`} cx="40%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#A5D6A7" />
              <stop offset="100%" stopColor="#2E7D32" />
            </radialGradient>
            <radialGradient id={`${uid}shine`} cx="30%" cy="25%" r="45%">
              <stop offset="0%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <filter id={`${uid}glow`}>
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#4CAF50" floodOpacity="0.40" />
            </filter>
          </>
        )}
        <style>{`
          @keyframes ${uid}smoke1 {
            0%   { transform: translate(0,0)   scaleX(1);   opacity: 0.75; }
            40%  { transform: translate(4px,-10px) scaleX(1.3); opacity: 0.4; }
            100% { transform: translate(-2px,-22px) scaleX(1.8); opacity: 0; }
          }
          @keyframes ${uid}smoke2 {
            0%   { transform: translate(0,0)   scaleX(1);   opacity: 0.6; }
            50%  { transform: translate(-5px,-12px) scaleX(1.4); opacity: 0.35; }
            100% { transform: translate(3px,-24px) scaleX(2); opacity: 0; }
          }
          @keyframes ${uid}smoke3 {
            0%   { transform: translate(0,0)   scaleX(1);   opacity: 0.5; }
            60%  { transform: translate(2px,-14px) scaleX(1.6); opacity: 0.25; }
            100% { transform: translate(-4px,-26px) scaleX(2.2); opacity: 0; }
          }
          @keyframes ${uid}ember {
            0%,100% { opacity: 0.7; transform: scale(0.85); }
            50% { opacity: 1; transform: scale(1.15); }
          }
          @keyframes ${uid}warn {
            0%,100% { stroke-dashoffset: 0; opacity: 0.35; }
            50% { stroke-dashoffset: 50; opacity: 0.6; }
          }
          @keyframes ${uid}pulse {
            0%,100% { transform: scale(1); }
            50% { transform: scale(1.06); }
          }
          @keyframes ${uid}check {
            from { stroke-dashoffset: 40; opacity: 0; }
            to { stroke-dashoffset: 0; opacity: 1; }
          }
          @keyframes ${uid}breathe {
            0%,100% { transform: scale(1); }
            40% { transform: scale(1.05); }
            70% { transform: scale(0.98); }
          }
          .${uid}s1 { animation: ${uid}smoke1 2s ease-out infinite; transform-origin: 18px 42px; }
          .${uid}s2 { animation: ${uid}smoke2 2.5s ease-out infinite 0.5s; transform-origin: 22px 42px; }
          .${uid}s3 { animation: ${uid}smoke3 3s ease-out infinite 1s; transform-origin: 15px 42px; }
          .${uid}ember { animation: ${uid}ember 0.7s ease-in-out infinite; transform-origin: 16px 46px; }
          .${uid}warn { animation: ${uid}warn 2s linear infinite; }
          .${uid}lungs { animation: ${uid}breathe 2.5s ease-in-out infinite; transform-origin: 36px 38px; }
          .${uid}check { stroke-dasharray: 40; animation: ${uid}check 0.8s ease forwards; }
        `}</style>
      </defs>

      {active ? (
        <>
          {/* Warning dashed ring */}
          <circle cx="36" cy="36" r="32" stroke="#E06B5E" strokeWidth="1.5" strokeDasharray="6 4" fill="none" className={`${uid}warn`} />

          {/* Smoke wisps — physics-like curls */}
          <g className={`${uid}s1`}>
            <path d="M18 42 C16 37, 20 33, 17 28 C15 24, 19 20, 18 16" stroke="#9E9E9E" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
          <g className={`${uid}s2`}>
            <path d="M22 42 C25 37, 20 32, 23 27 C26 22, 22 18, 24 14" stroke="#BDBDBD" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
          <g className={`${uid}s3`}>
            <path d="M15 44 C12 39, 16 35, 13 30 C10 26, 14 22, 12 18" stroke="#EEEEEE" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>

          {/* Cigarette */}
          <g filter={`url(#${uid}shadow)`}>
            {/* main body */}
            <rect x="14" y="42" width="46" height="9" rx="4.5" fill={`url(#${uid}cig)`} />
            {/* paper texture lines */}
            <line x1="26" y1="43" x2="26" y2="50" stroke="rgba(200,200,200,0.5)" strokeWidth="0.7" />
            <line x1="36" y1="43" x2="36" y2="50" stroke="rgba(200,200,200,0.5)" strokeWidth="0.7" />
            <line x1="46" y1="43" x2="46" y2="50" stroke="rgba(200,200,200,0.5)" strokeWidth="0.7" />
            {/* filter band */}
            <rect x="52" y="42" width="8" height="9" rx="4" fill="#FF8A65" />
            {/* filter gloss */}
            <rect x="52" y="42" width="8" height="4.5" rx="4" fill="rgba(255,255,255,0.25)" />
          </g>

          {/* Ember circle with glow */}
          <g className={`${uid}ember`} filter={`url(#${uid}glow)`}>
            <circle cx="16" cy="46.5" r="5.5" fill={`url(#${uid}ember)`} />
            <circle cx="16" cy="46.5" r="3" fill="#FFEB3B" opacity="0.8" />
            <circle cx="16" cy="46.5" r="1.5" fill="white" opacity="0.6" />
          </g>
        </>
      ) : (
        <>
          {/* Healthy lungs icon */}
          <g className={`${uid}lungs`} filter={`url(#${uid}glow)`}>
            {/* left lobe */}
            <path d="M12 44 C8 34, 10 22, 18 18 C22 16, 24 18, 24 22 L24 50 C24 56, 18 58, 14 54 C12 52, 10 48, 12 44Z" fill={`url(#${uid}lung)`} />
            <path d="M12 44 C8 34, 10 22, 18 18 C22 16, 24 18, 24 22 L24 50 C24 56, 18 58, 14 54 C12 52, 10 48, 12 44Z" fill={`url(#${uid}shine)`} />
            {/* trachea */}
            <path d="M28 14 L28 26 C28 26, 24 26, 24 28" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M44 14 L44 26 C44 26, 48 26, 48 28" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M28 14 C28 8, 44 8, 44 14" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* right lobe */}
            <path d="M60 44 C64 34, 62 22, 54 18 C50 16, 48 18, 48 22 L48 50 C48 56, 54 58, 58 54 C60 52, 62 48, 60 44Z" fill={`url(#${uid}lung)`} />
            <path d="M60 44 C64 34, 62 22, 54 18 C50 16, 48 18, 48 22 L48 50 C48 56, 54 58, 58 54 C60 52, 62 48, 60 44Z" fill={`url(#${uid}shine)`} />
            {/* lung branch lines */}
            <path d="M18 32 C20 36, 20 42, 18 46" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M54 32 C52 36, 52 42, 54 46" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" strokeLinecap="round" />
          </g>

          {/* Animated checkmark */}
          <path
            d="M24 36 L32 44 L50 26"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className={`${uid}check`}
          />
        </>
      )}
    </svg>
  )
}
