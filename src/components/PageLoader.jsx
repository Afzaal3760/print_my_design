import { useEffect, useMemo, useState } from 'react';

const NAVY = '#161C3A';
const WHITE = '#fff';
const GRID = [
  '..........',
  '.XXXXX....',
  '.XXXXXX...',
  '.XX..XXX..',
  '.XX..XXX..',
  '.XXXXXX...',
  '.XXXXX....',
  '.XX.......',
  '.XX.......',
  '..........',
];

export default function PageLoader() {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  const dots = useMemo(() => {
    const cells = [];
    GRID.forEach((row, r) => {
      for (let c = 0; c < 10; c++) {
        if (row[c] === 'X') cells.push([r, c]);
      }
    });

    const result = [];
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const isP = GRID[r][c] === 'X';
        let rad;
        let fill;

        if (isP) {
          rad = 5.7;
          fill = WHITE;
        } else {
          let d = 99;
          cells.forEach((q) => {
            const x = Math.hypot(c - q[1] - 1, r - q[0] - 1);
            if (x < d) d = x;
          });
          const k = 1 - d / 3.2;
          rad = k > 0 ? 5.4 * Math.pow(k, 1.2) : 0;
          fill = NAVY;
        }

        if (rad < 0.6) continue;
        result.push({
          key: `${r}-${c}`,
          cx: c * 12 + 6,
          cy: r * 12 + 6,
          r: rad.toFixed(2),
          fill,
          delay: `${((r + c) * 0.062).toFixed(3)}s`,
        });
      }
    }
    return result;
  }, []);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 3100);
    const removeTimer = setTimeout(() => setRemoved(true), 3600);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[99999] bg-[#F47A1F] flex flex-col items-center justify-center transition-opacity duration-500 ${
        fading ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'
      }`}
    >
      <div className="w-[min(480px,92vw)] flex flex-col items-center justify-center gap-6">
        <svg viewBox="0 0 120 120" className="w-[min(230px,55vw)] h-auto">
          {dots.map((dot) => (
            <circle
              key={dot.key}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={dot.fill}
              className="pmd-dot"
              style={{ animationDelay: dot.delay }}
            />
          ))}
        </svg>

        <div className="w-[168px] h-1 rounded bg-white/30 overflow-hidden">
          <span className="block h-full bg-white rounded pmd-bar-fill" />
        </div>

        <div className="text-white text-base font-medium tracking-[0.01em] leading-none">
          Printing your design
        </div>
      </div>
    </div>
  );
}
