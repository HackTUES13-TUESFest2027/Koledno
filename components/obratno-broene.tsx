"use client";

import { useSyncExternalStore } from "react";

/**
 * Обратното броене до началото на партито, в кутии-подаръци като в дизайна.
 * В HTML-а от сървъра (и докато JavaScript се зареди) пише „--“, защото страницата е статична
 * и времето при build би било грешно. След началото показва нули.
 */

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export function ObratnoBroene({ nachalo, className }: { nachalo: string; className?: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const target = Math.floor(new Date(nachalo).getTime() / 1000);
  const left = now === null ? null : Math.max(0, target - now);

  const chasti: [string, string][] = [
    [left === null ? "--" : pad(Math.floor(left / 86400)), "дни"],
    [left === null ? "--" : pad(Math.floor((left % 86400) / 3600)), "часа"],
    [left === null ? "--" : pad(Math.floor((left % 3600) / 60)), "мин"],
    [left === null ? "--" : pad(left % 60), "сек"],
  ];

  return (
    <div role="timer" aria-label="Обратно броене до началото на партито" className={`flex gap-2 sm:gap-3 ${className ?? ""}`}>
      {chasti.map(([chislo, edinica], i) => (
        <Podarak key={edinica} chislo={chislo} edinica={edinica} naklon={i % 2 === 1} />
      ))}
    </div>
  );
}

/** Кутия с панделка: бели контури, числото и единицата в пикселния шрифт. */
function Podarak({ chislo, edinica, naklon }: { chislo: string; edinica: string; naklon: boolean }) {
  return (
    <div className={`relative w-[4.25rem] sm:w-24 lg:w-28 ${naklon ? "mt-2 sm:mt-3" : ""}`}>
      <svg viewBox="0 0 112 30" className="block w-full text-foreground" aria-hidden="true" focusable="false">
        <path
          d="M56 28 C46 10 30 2 24 9 C18 16 32 26 56 28 C80 26 94 16 88 9 C82 2 66 10 56 28 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <div className="-mt-1 flex aspect-square flex-col items-center justify-center rounded-xl border-[3px] border-foreground bg-background font-console leading-none">
        <span className="text-3xl tabular-nums sm:text-4xl lg:text-5xl">{chislo}</span>
        <span className="mt-1 text-base sm:text-xl lg:text-2xl">{edinica}</span>
      </div>
    </div>
  );
}
