import type { Registracia } from "@/content/sait";

/**
 * Бутонът „Регистрация“ в хедъра. В новия дизайн няма отделна секция за регистрация, затова бутонът
 * отваря списък с Google формите. Работи и без JavaScript (<details>).
 * Празен линк = формата още не е отворена: редът показва „скоро“ и не води наникъде.
 */
export function RegistraciaMenu({ zaglavie, butoni }: { zaglavie: string; butoni: Registracia[] }) {
  return (
    <details className="relative">
      <summary className="font-console inline-flex min-h-11 cursor-pointer list-none items-center rounded-lg border-[3px] border-muted-foreground px-3 text-base text-muted-foreground hover:border-foreground hover:text-foreground">
        {zaglavie}
      </summary>
      <div className="absolute right-0 mt-2 w-60 rounded-xl border-[3px] border-muted-foreground bg-background p-2 shadow-xl">
        <ul>
          {butoni.map((b) => (
            <li key={b.etiket}>
              {b.link ? (
                <a
                  href={b.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-console flex min-h-11 items-center justify-between gap-2 rounded-md px-3 text-lg hover:bg-karta"
                >
                  {b.etiket}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(отваря Google форма в нов раздел)</span>
                </a>
              ) : (
                <span className="font-console flex min-h-11 cursor-not-allowed items-center justify-between gap-2 px-3 text-lg text-muted-foreground">
                  {b.etiket}
                  <span className="text-sm">скоро</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
