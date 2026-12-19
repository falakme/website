import { useId, type AnimationEvent, type CSSProperties } from 'react';

const plane = 'matrix(.7333 .4222 -.7333 .4222 200 0)';
const width = 132;
const height = 76;

const dataPixels = Array.from({ length: 34 * 34 }, (_, index) => {
  const column = index % 34;
  const row = Math.floor(index / 34);
  const x = 7 + column * 5;
  const y = 7 + row * 5;
  const noise = ((index * 1837 + row * 91) % 587) / 587;
  const distance = Math.hypot(x - 90, y - 90);
  return { x, y, noise, distance };
}).filter(({ x, y }) => Math.max(Math.abs(x - 90), Math.abs(y - 90)) > 19);

function StackShell({ depth, outline }: { depth: number; outline: string }) {
  return (
    <g stroke={outline} strokeLinejoin="round">
      <path d={`M${200 - width} ${height} 200 ${2 * height} ${200 + width} ${height}v${depth}L200 ${2 * height + depth} ${200 - width} ${height + depth}Z`} fill="#080808" />
      <path d="M200 0l132 76-132 76L68 76Z" fill="#0a0a0a" />
      <path d={`M200 152v${depth}`} fill="none" />
    </g>
  );
}

function markSettled(event: AnimationEvent<SVGGElement>) {
  if (event.target === event.currentTarget && event.animationName === 'stack-assemble') {
    event.currentTarget.setAttribute('data-stack-settled', '');
  }
}

export function SecurityStackArt({ active }: { active: number }) {
  const id = useId();
  return (
    <svg className="security-stack" viewBox="0 0 400 480" aria-hidden="true">
      <defs>
        <pattern id={`${id}-matrix`} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect x="1.4" y="1.4" width="1.8" height="1.8" fill="#7b7b7b" opacity=".43" />
        </pattern>
      </defs>
      <g className="stack-frame" fill="none" stroke="#282828" strokeWidth=".8">
        <path className="stack-frame-line" pathLength="1" d="M200 14 366 109v263L200 468 34 372V109Z" />
        <path className="stack-frame-line" pathLength="1" d="M34 109 200 205 366 109M34 189 200 285 366 189M34 267 200 363 366 267M34 372 200 277 366 372" />
        <path d="M200 14v454M34 189 200 93l166 96M34 267l166-96 166 96" strokeDasharray="2 5" opacity=".7" />
      </g>
      <g transform="translate(0 213)">
        <g className="stack-stage stack-stage--logs" data-selected={active === 2 || undefined} onAnimationEnd={markSettled}>
          <StackShell depth={59} outline="#272727" />
          <g className="stack-detail">
            <g transform="matrix(1 .577 0 1 75 87)" fontFamily="monospace" fontSize="5">
              <rect width="100" height="44" rx="3" fill="#101010" stroke="#727272" strokeWidth=".6" />
              {['REQUEST APPROVED', 'TASK COMPLETED', 'HANDOFF RECORDED', 'RUN LOG SAVED'].map((event, i) => (
                <g className="stack-log" key={event} style={{ '--log-delay': `${i * 85}ms` } as CSSProperties}>
                  <rect x="6" y={8 + i * 8} width="2.2" height="2.2" fill="#dcdcdc" />
                  <text x="12" y={11 + i * 8} fill="#bdbdbd">{event}</text>
                </g>
              ))}
            </g>
            <g transform="matrix(1 -.577 0 1 207 158)" fill="none" stroke="#777" strokeWidth=".7">
              <rect width="25" height="28" />
              <circle cx="12.5" cy="14" r="9" /><circle cx="12.5" cy="14" r="6" />
              <path d="M34 5v20m4-20v20m4-20v20m4-20v20m4-20v20m4-20v20m4-20v20m4-20v20m4-20v20m4-20v20" />
              <rect x="82" y="10" width="8" height="8" rx="1" /><rect x="95" y="10" width="8" height="8" rx="1" />
            </g>
            <g transform={plane} fill="none" stroke="#686868" strokeWidth=".8">
              <rect x="5" y="5" width="170" height="170" rx="3" />
              <path d="M152 125v36m5-36v36m5-36v36m5-36v36" />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(0 139)">
        <g className="stack-stage stack-stage--approval" data-selected={active === 1 || undefined} onAnimationEnd={markSettled}>
          <StackShell depth={15} outline="#2b2b2b" />
          <g className="stack-detail">
            <g transform={plane} stroke="#525252" strokeWidth=".6">
              <rect x="7" y="7" width="166" height="166" rx="3" fill={`url(#${id}-matrix)`} />
              <path d="M25 52h125m-104 33h104m-125 32h125m-104 32h104M47 32v117m34-117v117m35-117v117m34-117v117" fill="none" />
            </g>
            {[[109, 82], [158, 104], [217, 107], [242, 71], [273, 78]].map(([x, y], i) => (
              <g key={x} className="stack-message" style={{ '--message-delay': `${i * .31}s` } as CSSProperties}>
                <path d={`M${x} ${y}h12v8h-12Zm0 0 6 4 6-4`} fill="#525252" stroke="#dedede" strokeWidth=".8" />
              </g>
            ))}
            <g transform="translate(110 59)">
              <rect width="67" height="16" rx="4" fill="#171717" stroke="#656565" strokeWidth=".65" />
              <rect x="5" y="4" width="19" height="8" rx="4" fill="#4a4a4a" />
              <circle className="stack-switch" cx="10" cy="8" r="2.8" fill="#e5e5e5" />
              <text x="29" y="11" fill="#c6c6c6" fontSize="8" fontFamily="Inter, sans-serif">Approve</text>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(0 56)">
        <g className="stack-stage stack-stage--data" data-selected={active === 0 || undefined} onAnimationEnd={markSettled}>
          <StackShell depth={15} outline="#333" />
          <g className="stack-detail" transform={plane}>
            <rect x="4" y="4" width="172" height="172" rx="4" fill="none" stroke="#797979" strokeWidth=".85" />
            <rect x="8" y="8" width="164" height="164" rx="3" fill="none" stroke="#575757" strokeWidth=".65" />
            {dataPixels.map(({ x, y, noise, distance }) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="2.8" height="2.8" fill="#eaeaea"
                className={noise > .92 ? 'stack-pixel stack-pixel--signal' : 'stack-pixel'}
                opacity={.05 + (noise > .84 ? noise * .82 : noise * .38)}
                style={{ '--pixel-delay': `${distance * 5 + noise * 350}ms` } as CSSProperties} />
            ))}
            <circle className="stack-signal-ring" cx="90" cy="90" r="72" fill="none" stroke="#c9c9c9" />
            <rect x="67" y="67" width="46" height="46" rx="2" fill="#171717" stroke="#737373" strokeWidth="1" />
            <rect x="72" y="72" width="36" height="36" rx="2" fill="#0a0a0a" stroke="#575757" strokeWidth=".85" />
            <circle cx="90" cy="90" r="9" fill="none" stroke="#929292" />
            <circle cx="90" cy="90" r="2.3" fill="#d8d8d8" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function SecurityLayerIcon({ index }: { index: number }) {
  const depth = index === 2 ? 11 : 3.5;
  return (
    <svg className="security-layer-icon" viewBox="0 0 50 50" width="50" height="50" aria-hidden="true">
      <g transform={`translate(0 ${index === 2 ? 0 : 3})`} fill="none" stroke="#777" strokeWidth=".55">
        <path d={`M25 9 49 22v${depth}L25 ${35 + depth} 1 ${22 + depth}V22Z`} fill="#0a0a0a" />
        <path d="M25 9 49 22 25 35 1 22Z M25 11l20 11-20 11L5 22Z M25 35v3" />
        {index === 0 && (
          <g>
            <path d="m25 17 9 5-9 5-9-5Zm0 2.4 4.7 2.6-4.7 2.6-4.7-2.6Z" />
            <path d="M10 22h1m2-2h1m2-2h1m2-2h1m10 0h1m2 2h1m2 2h1m2 2h1m-3 2h1m-4 2h1m-4 2h1m-4 2h1m-11 0h1m-4-2h1m-4-2h1m-4-2h1" stroke="#bfbfbf" />
          </g>
        )}
        {index === 1 && (
          <g>
            <path d="m11 21 18 10m-12-13 18 10m-12-13 18 10m-30 0 19-11m-13 15 19-11m-12 14 19-11" />
            <path d="m16 22 2-1 2 1-2 1Zm9-5 2-1 2 1-2 1Zm4 9 2-1 2 1-2 1Z" fill="#b8b8b8" />
          </g>
        )}
        {index === 2 && (
          <g>
            <path d="M25 35v11m-22-20 18 10v6L3 32Zm28 10 12-7v6l-12 7Z" />
            <path d="m6 28 11 6m-11-4 11 6m-11-4 11 6m-11-4 11 6m17-4v3m3-5v3m3-5v3" stroke="#b8b8b8" />
          </g>
        )}
      </g>
    </svg>
  );
}
