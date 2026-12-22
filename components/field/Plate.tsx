/** Small, self-contained prints for the field guide. */
export type Subject = 'cherry' | 'grinder' | 'cup' | 'book' | 'cone' | 'beans';

function Leaf({ turn, color }: { turn: string; color: string }) {
  return (
    <g transform={turn}>
      <path fill={color} d="M0 0Q16-53 96-22Q80-17 65-2Q39 25 0 0Z" />
      <path
        stroke="#c6d58e"
        strokeWidth="1.6"
        fill="none"
        d="M1 0Q52-17 85-20M16-5l15-16M33-10l17-12M50-14l15-6M16-5l18 9M32-10l17 7M51-14l10 4"
      />
    </g>
  );
}
function Branch() {
  return (
    <g>
      <path d="M13 152Q90 113 170 59" stroke="#704129" strokeWidth="5" fill="none" />
      <Leaf turn="translate(69 121) rotate(-68) scale(.96 1.3)" color="#206a50" />
      <Leaf turn="translate(109 99) rotate(-41) scale(1.27 1.4)" color="#48834f" />
      <Leaf turn="translate(143 75) rotate(26) scale(1.15)" color="#1a5848" />
      <Leaf turn="translate(98 108) rotate(50) scale(1.08)" color="#45805a" />
      <Leaf turn="translate(51 130) rotate(24) scale(.87)" color="#386b45" />
      {[
        [111, 81],
        [139, 70],
        [160, 61],
        [148, 91],
        [122, 106],
        [97, 110],
        [173, 82],
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${i * 41})`}>
          <ellipse rx="14" ry="16" fill={i === 2 ? '#e4a12a' : '#af3925'} />
          <ellipse
            cx="-2"
            cy="-3"
            rx="11"
            ry="12"
            stroke="none"
            fill={i === 2 ? '#ffcd50' : '#ed6440'}
          />
          <path d="M-8-5q1-5 6-5" stroke="#ffe5a5" fill="none" strokeWidth="3" />
          <path d="M-2 12l4-1" />
        </g>
      ))}
    </g>
  );
}
function Bean({ turn, fill = '#94512e' }: { turn: string; fill?: string }) {
  return (
    <g transform={turn}>
      <ellipse rx="23" ry="32" fill={fill} />
      <path d="M0-31C-18-12 18 10 0 31" fill="none" strokeWidth="4" />
      <path d="M-15-9q-4 13 2 20M10-20q6 5 6 13" fill="none" stroke="#f6b777" strokeWidth="2" />
    </g>
  );
}
function Drawing({ subject }: { subject: Subject }) {
  switch (subject) {
    case 'cherry':
      return <Branch />;
    case 'beans':
      return (
        <>
          <Bean turn="translate(77 108) rotate(-41) scale(1.45)" fill="#c67b42" />
          <Bean turn="translate(146 78) rotate(39) scale(1.34)" />
          <Bean turn="translate(180 131) rotate(66)" fill="#62361e" />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M33 70l91-1 95-6-6 69-87 20-93-15Z" fill="#346749" />
          <path d="M32 59q55-23 95 2 53-31 94-12l-15 79q-42-11-81 13-38-20-79-10Z" fill="#fff1c8" />
          <path
            d="M127 61l-2 80m-65-40q18-5 42 1m-38 10q20-4 37 1M149 76q21-10 45-9m-47 22q20-9 44-9m-46 22q20-9 44-9"
            fill="none"
            stroke="#93623f"
          />
          <Bean turn="translate(80 75) rotate(40) scale(.45)" />
          <path d="M158 109l-2 32 8-7 7 5 3-34Z" fill="#e96537" />
        </>
      );
    case 'grinder':
      return (
        <>
          <path d="M126 58V39l63-16" fill="none" strokeWidth="7" />
          <rect x="178" y="14" width="33" height="19" rx="8" fill="#a96030" />
          <path d="M87 55h78l-7 95H94Z" fill="#f5c268" />
          <path d="M89 70h74l-4 46H92Z" fill="#216451" />
          <path d="M98 79l2 26m5-26 2 26m5-26 2 26" stroke="#a1c997" />
          <rect x="84" y="49" width="84" height="15" rx="5" fill="#fbdf97" />
          <path d="M94 137h64" />
          <Bean turn="translate(68 139) rotate(61) scale(.54)" />
        </>
      );
    case 'cone':
      return (
        <>
          <path d="M98 100l-16 32q-8 18 11 18h72q14-1 8-18l-17-32Z" fill="#fffae2" />
          <path d="M91 121h72l9 18q1 7-8 7H93q-13 0-9-10Z" fill="#8a4828" />
          <path d="M61 44h132l-41 58h-49Z" fill="#d8713a" />
          <path d="M79 44l32 57m-8-57 17 57m8-57v57m25-57-17 57m39-57-32 57" stroke="#ffce81" />
          <ellipse cx="127" cy="44" rx="66" ry="13" fill="#fff1d0" />
          <ellipse cx="127" cy="46" rx="50" ry="8" fill="#814225" />
          <rect x="87" y="99" width="79" height="9" rx="3" fill="#386551" />
        </>
      );
    case 'cup':
      return (
        <>
          <ellipse cx="122" cy="144" rx="86" ry="12" fill="#fae5a9" />
          <path d="M175 81c68-25 44 53-14 45l3-13q54-6 15-19Z" fill="#e8993a" />
          <path d="M58 75q6 73 60 70t63-70Z" fill="#f8b740" />
          <ellipse cx="120" cy="75" rx="62" ry="18" fill="#ffe39a" />
          <ellipse cx="120" cy="77" rx="54" ry="13" fill="#844327" />
          <path d="M91 77q19-12 29-2 10-10 29 0l-29 9Z" fill="#ffebbe" stroke="none" />
          <path
            d="M102 52q10-9 0-18t0-18M127 52q10-9 0-18t0-18M151 52q10-9 0-18"
            fill="none"
            stroke="#fff9dd"
            strokeWidth="5"
          />
          <path d="M74 95q4 17 16 26" stroke="#ffe39a" fill="none" strokeWidth="5" />
        </>
      );
  }
}
export function Plate({ subject }: { subject: Subject }) {
  return (
    <svg
      className={'plate plate-' + subject}
      viewBox="0 0 250 180"
      aria-hidden="true"
      stroke="#412c20"
      strokeWidth="2.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g stroke="none">
        <path
          d="M13 127C0 89 36 64 68 59Q105 2 160 25C211 37 245 81 235 119Q233 143 188 146H54Q19 145 13 127Z"
          fill="var(--sky,#efc894)"
        />
        <circle cx="183" cy="62" r="28" fill="#fff0b3" />
        <path
          d="M14 127Q41 83 80 97L131 61 191 105 215 91 237 110Q235 144 208 145H34Z"
          fill="var(--hills,#c18454)"
        />
        <path d="M14 125Q51 95 111 123T236 112Q235 150 184 150H53Q22 148 14 125Z" fill="#52806a" />
        <ellipse cx="128" cy="150" rx="101" ry="9" fill="#4a281a" opacity=".19" />
      </g>
      <Drawing subject={subject} />
    </svg>
  );
}
