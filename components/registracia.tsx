import type { Registracia } from "@/content/sait";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold transition-colors";

/**
 * Бутоните към Google формите. Празен линк = регистрацията още не е отворена:
 * показваме „Скоро“ вместо бутон, който не води наникъде.
 */
export function RegistraciaButoni({ butoni, className }: { butoni: Registracia[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      {butoni.map((b) => (
        <li key={b.etiket}>
          {b.link ? (
            <a
              href={b.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${base} bg-brand text-brand-foreground hover:bg-foreground`}
            >
              {b.etiket}
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(отваря Google форма в нов раздел)</span>
            </a>
          ) : (
            <span className={`${base} cursor-not-allowed border border-dashed border-muted-foreground/60 text-muted-foreground`}>
              {b.etiket}
              <span className="text-sm font-normal">· скоро</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
