/* eslint-disable @next/next/no-img-element -- картата е SVG; next/image не оптимизира SVG. */
import { sait } from "@/content/sait";
import { chetiKarta } from "@/lib/karta";
import { Elha } from "@/components/elha";
import { RegistraciaButoni } from "@/components/registracia";
import { ObratnoBroene } from "@/components/obratno-broene";
import { Ukrasa } from "@/components/ukrasa";

// Редът е като в дизайна.
const MENU = [
  { href: "#programa", text: sait.programa.zaglavie },
  { href: "#za-partito", text: sait.opisanie.zaglavie },
  { href: "#pravila", text: sait.pravila.zaglavie },
  { href: "#karta", text: sait.karta.zaglavie },
  { href: "#vaprosi", text: sait.vaprosi.zaglavie },
];

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const pill =
  "inline-flex items-center gap-2 rounded-lg border-2 border-muted-foreground px-2 py-1 font-console text-xl leading-none text-foreground sm:text-2xl lg:text-3xl";

export default function Home() {
  const karta = chetiKarta();
  const { nachalo, registracia, opisanie, programa, pravila, vaprosi, dolu } = sait;
  // България е на UTC+2 през декември.
  const zapochva = `${nachalo.dataMashinno}T${nachalo.chas}:00+02:00`;

  return (
    <>
      <a href="#sadarzhanie" className="skip-link">
        Към съдържанието
      </a>

      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#" className="whitespace-nowrap font-pixel text-lg leading-none sm:text-2xl">
            <span className="pixel-gradient" lang="en">
              {nachalo.nadZaglavie}
            </span>
            <span className="sr-only"> – {nachalo.zaglavie}</span>
          </a>

          <nav aria-label="Основно меню" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-3">
              {MENU.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className="font-console rounded-md px-2 py-2 text-lg text-muted-foreground hover:text-foreground lg:text-xl"
                  >
                    {m.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#registracia"
              className="font-console inline-flex min-h-11 items-center rounded-lg border-2 border-muted-foreground px-3 text-base text-foreground hover:border-brand hover:text-brand"
            >
              {registracia.zaglavie}
            </a>
            {/* Менюто на телефон работи и без JavaScript. */}
            <details className="relative md:hidden">
              <summary className="font-console flex min-h-11 cursor-pointer list-none items-center rounded-lg border-2 border-border px-3 text-base">
                Меню
              </summary>
              <nav aria-label="Меню" className="absolute right-0 mt-2 w-56 rounded-lg border bg-card p-2 shadow-xl">
                <ul>
                  {MENU.map((m) => (
                    <li key={m.href}>
                      <a href={m.href} className="font-console block rounded-md px-3 py-3 text-lg hover:bg-background">
                        {m.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="sadarzhanie">
        {/* Начало: текстът отляво, елхата отдясно, мрежа с плюсчета отзад. */}
        <section aria-labelledby="zaglavie" className="mreja relative overflow-hidden border-b">
          <div
            className={`${wrap} relative grid min-h-[calc(100svh-4rem)] items-center gap-10 py-14 md:grid-cols-[1fr_1fr] md:py-16`}
          >
            <div className="relative">
              <Ukrasa
                ime="zvezda"
                className="twinkle pointer-events-none absolute left-[62%] top-6 hidden w-14 sm:block lg:left-[66%] lg:w-16"
              />
              <p className="font-pixel text-2xl sm:text-3xl">
                <span className="pixel-gradient" lang="en">
                  {nachalo.nadZaglavie}
                </span>
              </p>
              <h1
                id="zaglavie"
                className="font-console mt-2 text-6xl leading-[0.95] sm:text-7xl lg:text-[6.5rem]"
              >
                {nachalo.zaglavie}
              </h1>

              <ul className="mt-6 flex flex-col items-start gap-3">
                <li className={pill}>
                  <IkonaMiasto />
                  <span className="sr-only">Място: </span>
                  {nachalo.miasto}
                </li>
                <li className={pill}>
                  <IkonaKalendar />
                  <span className="sr-only">Начало: </span>
                  <time dateTime={zapochva}>
                    {nachalo.data} {nachalo.chas}
                  </time>
                </li>
              </ul>

              <div className="relative mt-6">
                <Ukrasa
                  ime="zvezda-2"
                  className="twinkle pointer-events-none absolute -left-14 top-2 hidden w-10 lg:block"
                />
                <Ukrasa
                  ime="zvezda"
                  className="twinkle pointer-events-none absolute -left-12 top-14 hidden w-14 lg:block"
                />
                <ObratnoBroene nachalo={zapochva} />
              </div>
            </div>

            <div className="relative flex h-72 items-center justify-center sm:h-96 md:h-[36rem]">
              <Elha className="pointer-events-none h-full w-auto max-w-full" />
              <Ukrasa
                ime="zvezda"
                className="twinkle pointer-events-none absolute right-[12%] top-0 w-16 sm:w-20 lg:right-[16%]"
              />
              <Ukrasa
                ime="zvezda-2"
                className="twinkle pointer-events-none absolute right-[5%] top-16 w-10 sm:w-12 lg:right-[9%]"
              />
            </div>
          </div>
        </section>

        <Sekcia id="za-partito" zaglavie={opisanie.zaglavie}>
          <div className="max-w-prose space-y-4 text-lg leading-relaxed">
            {opisanie.abzaci.map((a, i) => (
              <p key={i}>{a}</p>
            ))}
          </div>
        </Sekcia>

        <Sekcia id="programa" zaglavie={programa.zaglavie}>
          {programa.redove.length ? (
            <ol className="max-w-2xl divide-y rounded-xl border bg-card">
              {programa.redove.map((r, i) => (
                <li key={i} className="grid grid-cols-[5rem_1fr] gap-4 px-5 py-4 sm:grid-cols-[6rem_1fr]">
                  <span className="font-semibold tabular-nums text-brand">{r.chas}</span>
                  <div>
                    <p className="font-semibold">{r.zaglavie}</p>
                    {"opisanie" in r && r.opisanie ? <p className="mt-1 text-muted-foreground">{r.opisanie}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <Prazno>Програмата ще бъде публикувана скоро.</Prazno>
          )}
        </Sekcia>

        <Sekcia id="pravila" zaglavie={pravila.zaglavie}>
          {pravila.spisak.length ? (
            <ol className="max-w-prose space-y-4">
              {pravila.spisak.map((p, i) => (
                <li key={i} className="flex gap-4 text-lg leading-relaxed">
                  <span className="font-pixel text-xl leading-7 text-brand-alt" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          ) : (
            <Prazno>Правилата ще бъдат публикувани скоро.</Prazno>
          )}
        </Sekcia>

        <Sekcia id="karta" zaglavie={sait.karta.zaglavie}>
          <p className="max-w-prose text-lg leading-relaxed">{sait.karta.tekst}</p>
          {karta ? (
            <figure className="mt-6">
              <a href={karta.src} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border bg-card">
                <img
                  src={karta.src}
                  alt={sait.karta.alt}
                  width={karta.width}
                  height={karta.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Натисни картата, за да я отвориш в цял размер.
              </figcaption>
            </figure>
          ) : (
            <Prazno className="mt-6">Картата ще бъде добавена скоро.</Prazno>
          )}
          {sait.karta.googleMaps ? (
            <a
              href={sait.karta.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4"
            >
              Отвори в Google Maps
            </a>
          ) : null}
        </Sekcia>

        <Sekcia id="vaprosi" zaglavie={vaprosi.zaglavie}>
          {vaprosi.spisak.length ? (
            <div className="max-w-2xl divide-y rounded-xl border bg-card">
              {vaprosi.spisak.map((v, i) => (
                <details key={i} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold">
                    {v.vapros}
                    <span className="chevron shrink-0 text-2xl leading-none text-brand transition-transform" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="space-y-3 px-5 pb-5 leading-relaxed text-muted-foreground">
                    {v.otgovor.map((o, j) => (
                      <p key={j}>{o}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <Prazno>Все още няма въпроси.</Prazno>
          )}
        </Sekcia>

        <Sekcia id="registracia" zaglavie={registracia.zaglavie}>
          <p className="max-w-prose text-lg leading-relaxed">{registracia.tekst}</p>
          <RegistraciaButoni butoni={registracia.butoni} className="mt-6" />
        </Sekcia>
      </main>

      <footer className="border-t">
        <div className={`${wrap} flex flex-col items-center gap-6 py-10`}>
          <div className="flex items-end gap-2" aria-hidden="true">
            <Ukrasa ime="podarak" className="w-14" />
            <Ukrasa ime="podarak-naklonen" className="w-12" />
            <Ukrasa ime="podarak" className="w-9" />
          </div>
          <p className="text-center text-muted-foreground">
            <span lang="en">{dolu.tekst}</span> ·{" "}
            <a href={dolu.link} className="text-foreground underline underline-offset-4 hover:text-brand">
              {dolu.linkTekst}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

function Sekcia({ id, zaglavie, children }: { id: string; zaglavie: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-z`} className="border-b py-16 sm:py-20">
      <div className={`${wrap} reveal`}>
        <h2 id={`${id}-z`} className="font-console mb-8 flex items-center gap-3 text-4xl sm:text-5xl">
          <Ukrasa ime="zvezda" className="w-8 shrink-0 sm:w-9" />
          {zaglavie}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Prazno({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`rounded-xl border border-dashed p-6 text-muted-foreground ${className ?? ""}`}>{children}</p>
  );
}

function IkonaMiasto() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.9em] shrink-0" aria-hidden="true" focusable="false">
      <path
        d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" fill="currentColor" />
    </svg>
  );
}

function IkonaKalendar() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.9em] shrink-0" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
