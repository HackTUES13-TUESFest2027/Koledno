/**
 * Елхата от еквалайзер ленти. Редовете и размерите са измерени от плаката във Figma
 * („plakat“ → Vector). В новия дизайн лентите са двойно повече и по-тънки, редовете са центрирани
 * и по-ниски, а преливането е по диагонал: зелено горе вляво, червено долу вдясно.
 * Лентите са статични. Декорация е, затова е скрита от екранните четци.
 */
const REDOVE = [4, 10, 18, 26, 34, 48, 56, 62, 10, 10];
const BAR_W = 18;
const STEP_X = 26;
const BAR_H = 143;
const STEP_Y = 165;
const WIDTH = Math.max(...REDOVE) * STEP_X - (STEP_X - BAR_W);
const HEIGHT = REDOVE.length * STEP_Y - (STEP_Y - BAR_H);

export function Elha({ className }: { className?: string }) {
  let i = 0;
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax meet"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="elha-grad" x1="0" y1="0" x2={WIDTH} y2={HEIGHT} gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--k-grad-green)" }} />
          <stop offset="1" style={{ stopColor: "var(--k-grad-red)" }} />
        </linearGradient>
      </defs>
      <g fill="url(#elha-grad)" fillOpacity="0.6">
        {REDOVE.map((broi, red) => {
          const start = (WIDTH - (broi * STEP_X - (STEP_X - BAR_W))) / 2;
          return Array.from({ length: broi }, (_, k) => {
            const n = i++;
            return <rect key={n} x={start + k * STEP_X} y={red * STEP_Y} width={BAR_W} height={BAR_H} />;
          });
        })}
      </g>
    </svg>
  );
}
