/* eslint-disable @next/next/no-img-element -- SVG украси; next/image не оптимизира SVG. */

/**
 * Украсите са SVG файлове, изнесени от коледните материали във Figma (public/ukrasa/).
 * Всички са декорация, затова alt="".
 */
type Props = { className?: string };

const RAZMERI = {
  zvezda: [338, 357],
  "zvezda-2": [422, 447],
  podarak: [516, 545],
  "podarak-naklonen": [340, 360],
  listo: [108, 120],
  plod: [60, 60],
} as const;

export function Ukrasa({ ime, className }: Props & { ime: keyof typeof RAZMERI }) {
  const [width, height] = RAZMERI[ime];
  return (
    <img
      src={`/ukrasa/${ime}.svg`}
      alt=""
      width={width}
      height={height}
      className={className}
      decoding="async"
      draggable={false}
    />
  );
}

/** Клонка бодлива зеленика от банерите: две листа и три плода. Позицията идва от className. */
export function Zelenika({ className }: Props) {
  return (
    <div className={`pointer-events-none ${className ?? "relative"}`} aria-hidden="true">
      <Ukrasa ime="listo" className="absolute right-6 top-0 w-20 rotate-[20deg] sm:w-24" />
      <Ukrasa ime="listo" className="absolute right-16 top-2 w-16 -rotate-[30deg] sm:w-20" />
      <Ukrasa ime="plod" className="absolute right-12 top-14 w-7 sm:w-8" />
      <Ukrasa ime="plod" className="absolute right-19 top-16 w-6 sm:w-7" />
      <Ukrasa ime="plod" className="absolute right-15 top-20 w-5 sm:w-6" />
    </div>
  );
}
