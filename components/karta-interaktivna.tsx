"use client";
/* eslint-disable @next/next/no-img-element -- картата е SVG; next/image не оптимизира SVG. */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Картата на залите: приближава се и се мести направо в страницата, без нов раздел.
 *
 * - Телефон: два пръста приближават, един пръст мести картата, когато е приближена.
 *   Неприближена картата не пречи на скрола на страницата.
 * - Компютър: бутоните +/−, Ctrl + колелце (или щипване на тъчпада), влачене с мишката,
 *   двоен клик. От клавиатурата: + − 0 и стрелките.
 * - „Цял екран“ отваря картата върху цялата страница с фона на самата карта, затова няма бели
 *   ленти отстрани. Затваря се с ✕, Esc или бутона „назад“ на телефона.
 *
 * Без JavaScript картата се вижда като обикновена картинка.
 */

type Props = { src: string; alt: string; width: number; height: number };
/** z е мащабът спрямо „цялата карта се вижда“; cx, cy е точката от картата в центъра на прозореца. */
type Izgled = { z: number; cx: number; cy: number };

const MAX_Z = 6;
const STAPKA = 1.6;

export function KartaInteraktivna({ src, alt, width: w, height: h }: Props) {
  const [cial, setCial] = useState(false);
  const [razmer, setRazmer] = useState({ cw: 0, ch: 0 });
  const [izgled, setIzgled] = useState<Izgled>({ z: 1, cx: w / 2, cy: h / 2 });
  const [podskazka, setPodskazka] = useState(false);
  const [vlachene, setVlachene] = useState(false);

  const prozorec = useRef<HTMLDivElement | null>(null);
  const butonCial = useRef<HTMLButtonElement | null>(null);
  // Последните стойности за обработчиците на жестове, без да ги закачаме наново при всяко движение.
  const sega = useRef({ izgled, razmer, cial });
  sega.current = { izgled, razmer, cial };

  const fit = useCallback((cw: number, ch: number) => (cw && ch ? Math.min(cw / w, ch / h) : 0), [w, h]);

  /** Държи картата в прозореца: по-малка от него е центрирана, по-голяма не оставя празно. */
  const ogranichi = useCallback(
    (v: Izgled, cw: number, ch: number): Izgled => {
      const z = Math.min(MAX_Z, Math.max(1, v.z));
      const k = fit(cw, ch) * z;
      if (!k) return { z, cx: w / 2, cy: h / 2 };
      const os = (c: number, razmerKarta: number, razmerProzorec: number) => {
        const polovina = razmerProzorec / (2 * k);
        return razmerKarta * k <= razmerProzorec ? razmerKarta / 2 : Math.min(razmerKarta - polovina, Math.max(polovina, c));
      };
      return { z, cx: os(v.cx, w, cw), cy: os(v.cy, h, ch) };
    },
    [fit, w, h],
  );

  /** Смята новия изглед от най-новия (не от последния рендер), за да вървят мащаб и местене заедно. */
  const primeni = useCallback(
    (f: (v: Izgled, k: number, cw: number, ch: number) => Izgled) => {
      const { izgled: v, razmer: r } = sega.current;
      const k = fit(r.cw, r.ch) * v.z;
      if (!k) return;
      const nov = ogranichi(f(v, k, r.cw, r.ch), r.cw, r.ch);
      sega.current.izgled = nov;
      setIzgled(nov);
    },
    [fit, ogranichi],
  );

  /** Мащабира около точка (px, py) от прозореца, така че тя да остане под пръста/курсора. */
  const mashtab = useCallback(
    (noviZ: number | ((z: number) => number), px?: number, py?: number) =>
      primeni((v, k, cw, ch) => {
        const x = (px ?? cw / 2) - cw / 2;
        const y = (py ?? ch / 2) - ch / 2;
        const z = Math.min(MAX_Z, Math.max(1, typeof noviZ === "function" ? noviZ(v.z) : noviZ));
        const k2 = (k / v.z) * z;
        return { z, cx: v.cx + x / k - x / k2, cy: v.cy + y / k - y / k2 };
      }),
    [primeni],
  );

  const premesti = useCallback(
    (dx: number, dy: number) => primeni((v, k) => ({ ...v, cx: v.cx - dx / k, cy: v.cy - dy / k })),
    [primeni],
  );

  const nulirai = useCallback(() => {
    const nov = { z: 1, cx: w / 2, cy: h / 2 };
    sega.current.izgled = nov;
    setIzgled(nov);
  }, [w, h]);

  // Размерът на прозореца (сменя се при завъртане на телефона и при „цял екран“).
  useLayoutEffect(() => {
    const el = prozorec.current;
    if (!el) return;
    const izmeri = () => {
      const r = { cw: el.clientWidth, ch: el.clientHeight };
      setRazmer(r);
      setIzgled((v) => ogranichi(v, r.cw, r.ch));
    };
    izmeri();
    const ro = new ResizeObserver(izmeri);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cial, ogranichi]);

  // Жестове. Слушателите не са пасивни, за да спрат скрола само когато местим картата.
  useEffect(() => {
    const el = prozorec.current;
    if (!el) return;
    const tochka = (t: Touch) => {
      const b = el.getBoundingClientRect();
      return { x: t.clientX - b.left, y: t.clientY - b.top };
    };

    let posledna: { x: number; y: number } | null = null;
    let shtipane: { d: number; z: number } | null = null;
    let posledenTap = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const [a, b] = [tochka(e.touches[0]), tochka(e.touches[1])];
        shtipane = { d: Math.hypot(a.x - b.x, a.y - b.y), z: sega.current.izgled.z };
        posledna = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      } else if (e.touches.length === 1) {
        shtipane = null;
        posledna = tochka(e.touches[0]);
        const t = Date.now();
        if (t - posledenTap < 300) {
          e.preventDefault();
          const p = posledna;
          if (sega.current.izgled.z > 1.01) nulirai();
          else mashtab(2.5, p.x, p.y);
          posledenTap = 0;
        } else posledenTap = t;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const { izgled: v, cial: c } = sega.current;
      if (e.touches.length === 2 && shtipane) {
        e.preventDefault();
        const [a, b] = [tochka(e.touches[0]), tochka(e.touches[1])];
        const sreda = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (posledna) premesti(sreda.x - posledna.x, sreda.y - posledna.y);
        mashtab((shtipane.z * Math.hypot(a.x - b.x, a.y - b.y)) / shtipane.d, sreda.x, sreda.y);
        posledna = sreda;
      } else if (e.touches.length === 1 && posledna && (v.z > 1.01 || c)) {
        e.preventDefault();
        const p = tochka(e.touches[0]);
        premesti(p.x - posledna.x, p.y - posledna.y);
        posledna = p;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) shtipane = null;
      posledna = e.touches.length === 1 ? tochka(e.touches[0]) : null;
    };

    let skriiPodskazka: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      // Обикновеното колелце скролва страницата. Ctrl/⌘ + колелце и щипането на тъчпада мащабират.
      if (!(e.ctrlKey || e.metaKey || sega.current.cial)) {
        setPodskazka(true);
        clearTimeout(skriiPodskazka);
        skriiPodskazka = setTimeout(() => setPodskazka(false), 1500);
        return;
      }
      e.preventDefault();
      const b = el.getBoundingClientRect();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      mashtab((z) => z * Math.exp(-delta * 0.0025), e.clientX - b.left, e.clientY - b.top);
    };

    el.addEventListener("touchstart", onTouchStart, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(skriiPodskazka);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
    };
  }, [cial, mashtab, premesti, nulirai]);

  // Цял екран: страницата отдолу не скролва, Esc и „назад“ затварят.
  useEffect(() => {
    if (!cial) return;
    const html = document.documentElement;
    const predi = html.style.overflow;
    html.style.overflow = "hidden";
    history.pushState({ kartaCialEkran: true }, "");
    const onPop = () => setCial(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") zatvori();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    prozorec.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = predi;
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, [cial]);

  const otvori = () => {
    nulirai();
    setCial(true);
  };
  function zatvori() {
    // Махаме записа от историята, който сложихме при отваряне; popstate затваря прозореца.
    if (history.state?.kartaCialEkran) history.back();
    else setCial(false);
  }
  // След затваряне фокусът се връща на бутона „Цял екран“.
  const bilCial = useRef(false);
  useEffect(() => {
    if (bilCial.current && !cial) {
      nulirai();
      butonCial.current?.focus({ preventScroll: true });
    }
    bilCial.current = cial;
  }, [cial, nulirai]);

  // Мишка и писалка: влачене. Пръстите минават през touch събитията горе.
  const mishka = useRef<{ id: number; x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    mishka.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setVlachene(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const m = mishka.current;
    if (!m || m.id !== e.pointerId) return;
    premesti(e.clientX - m.x, e.clientY - m.y);
    mishka.current = { ...m, x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (mishka.current?.id !== e.pointerId) return;
    mishka.current = null;
    setVlachene(false);
  };
  const onDoubleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const b = e.currentTarget.getBoundingClientRect();
    if (izgled.z > 1.01) nulirai();
    else mashtab(2.5, e.clientX - b.left, e.clientY - b.top);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const stapka = 60;
    const deistvie: Record<string, () => void> = {
      "+": () => mashtab((z) => z * STAPKA),
      "=": () => mashtab((z) => z * STAPKA),
      "-": () => mashtab((z) => z / STAPKA),
      "0": nulirai,
      ArrowLeft: () => premesti(stapka, 0),
      ArrowRight: () => premesti(-stapka, 0),
      ArrowUp: () => premesti(0, stapka),
      ArrowDown: () => premesti(0, -stapka),
    };
    const f = deistvie[e.key];
    if (!f || (e.key.startsWith("Arrow") && izgled.z <= 1.01)) return;
    e.preventDefault();
    f();
  };

  const { cw, ch } = razmer;
  const k = fit(cw, ch) * izgled.z;
  const izmereno = k > 0;
  const tx = cw / 2 - izgled.cx * k;
  const ty = ch / 2 - izgled.cy * k;
  const priblizhena = izgled.z > 1.01;

  const buton =
    "flex size-11 items-center justify-center rounded-lg border-2 border-muted-foreground bg-background/90 text-foreground backdrop-blur hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40";

  const butoni = (
    <>
      {cial ? (
        <button type="button" className={buton} onClick={zatvori} aria-label="Затвори картата">
          <Ikona d="M6 6l12 12M18 6L6 18" />
        </button>
      ) : null}
      <button type="button" className={buton} onClick={() => mashtab((z) => z * STAPKA)} disabled={izgled.z >= MAX_Z - 0.01} aria-label="Приближи">
        <Ikona d="M12 5v14M5 12h14" />
      </button>
      <button type="button" className={buton} onClick={() => mashtab((z) => z / STAPKA)} disabled={!priblizhena} aria-label="Отдалечи">
        <Ikona d="M5 12h14" />
      </button>
      <button type="button" className={buton} onClick={nulirai} disabled={!priblizhena} aria-label="Покажи цялата карта">
        <Ikona d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
      </button>
    </>
  );

  const kutia = (
    <div
      ref={prozorec}
      tabIndex={0}
      role="img"
      aria-label={`${alt} Приближава се с + и −, мести се със стрелките.`}
      className={`relative w-full select-none overflow-hidden bg-karta-fon outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset ${
        cial ? "h-full" : "rounded-xl border"
      } ${priblizhena ? (vlachene ? "cursor-grabbing" : "cursor-grab") : ""}`}
      style={{
        aspectRatio: cial ? undefined : `${w} / ${h}`,
        // Неприближена картата пуска вертикалния скрол на страницата; иначе жестовете са за картата.
        touchAction: cial || priblizhena ? "none" : "pan-y",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={onDoubleClick}
      onKeyDown={onKeyDown}
    >
      <img
        src={src}
        alt=""
        width={w}
        height={h}
        decoding="async"
        draggable={false}
        className={izmereno ? "absolute left-0 top-0 max-w-none origin-top-left" : "absolute inset-0 h-full w-full object-contain"}
        style={
          izmereno
            ? { width: w, height: h, transform: `translate3d(${tx}px, ${ty}px, 0) scale(${k})`, willChange: "transform" }
            : undefined
        }
      />
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-1/2 mx-auto w-fit max-w-[90%] -translate-y-1/2 rounded-lg bg-background/90 px-4 py-2 text-center text-base transition-opacity ${
          podskazka ? "opacity-100" : "opacity-0"
        }`}
      >
        Задръж Ctrl (⌘ на Mac) и завърти колелцето, за да приближиш
      </p>
    </div>
  );

  if (cial) {
    return (
      <figure className="mt-6">
        {/* Мястото в страницата остава заето, за да не подскача съдържанието. */}
        <div className="rounded-xl border bg-karta-fon" style={{ aspectRatio: `${w} / ${h}` }} />
        {createPortal(
          <div role="dialog" aria-modal="true" aria-label="Картата на цял екран" className="fixed inset-0 z-[100] bg-karta-fon">
            {kutia}
            <div
              className="absolute flex flex-col gap-2"
              style={{ top: "max(0.75rem, env(safe-area-inset-top))", right: "max(0.75rem, env(safe-area-inset-right))" }}
            >
              {butoni}
            </div>
          </div>,
          document.body,
        )}
      </figure>
    );
  }

  return (
    <figure className="mt-6">
      {kutia}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <figcaption className="max-w-prose flex-1 basis-56 text-sm text-muted-foreground">
          <span className="sm:hidden">Приближи с два пръста или с +, после мести картата с един пръст.</span>
          <span className="hidden sm:inline">Приближи с + и −, Ctrl + колелце или двоен клик, после влачи картата с мишката.</span>
        </figcaption>
        <div className="flex gap-2">
          <button
            ref={butonCial}
            type="button"
            className={`${buton} w-auto gap-2 px-3 font-console text-base`}
            onClick={otvori}
          >
            <Ikona d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            Цял екран
          </button>
          {butoni}
        </div>
      </div>
    </figure>
  );
}

function Ikona({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
