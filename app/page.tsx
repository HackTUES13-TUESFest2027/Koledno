/* eslint-disable @next/next/no-img-element -- картата е SVG; next/image не оптимизира SVG. */
import { sait } from "@/content/sait";
import { chetiKarta } from "@/lib/karta";
import { Elha } from "@/components/elha";
import { RegistraciaButoni } from "@/components/registracia";
import { Ukrasa, Zelenika } from "@/components/ukrasa";

const MENU = [
  { href: "#za-partito", text: sait.opisanie.zaglavie },
  { href: "#programa", text: sait.programa.zaglavie },
  { href: "#pravila", text: sait.pravila.zaglavie },
  { href: "#karta", text: sait.karta.zaglavie },
  { href: "#vaprosi", text: sait.vaprosi.zaglavie },
];

const wrap = "mx-auto w-full max-w-5xl px-4 sm:px-6";

export default function Home() {
  const karta = chetiKarta();
  const { nachalo, registracia, opisanie, programa, pravila, vaprosi, dolu } = sait;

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
            <ul className="flex items-center gap-1">
              {MENU.map((m) => (
                <li key={m.href}>
                  <a href={m.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground">
                    {m.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#registracia"
              className="inline-flex min-h-11 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground hover:bg-foreground"
            >
              {registracia.zaglavie}
            </a>
            {/* Менюто на телефон работи и без JavaScript. */}
            <details className="relative md:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-lg border px-3 text-sm">
                Меню
              </summary>
              <nav aria-label="Меню" className="absolute right-0 mt-2 w-56 rounded-lg border bg-card p-2 shadow-xl">
                <ul>
                  {MENU.map((m) => (
                    <li key={m.href}>
                      <a href={m.href} className="block rounded-md px-3 py-3 hover:bg-background">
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
        {/* Начало: като плаката, елхата отляво, текстът отдясно. */}
        <section aria-labelledby="zaglavie" className="relative overflow-hidden border-b">
          <Elha className="pointer-events-none absolute bottom-0 left-0 h-full w-auto max-w-none opacity-35 md:opacity-100" />
          <Ukrasa ime="zvezda" className="twinkle pointer-events-none absolute right-[6%] top-10 w-16 sm:right-[24%] sm:top-20 sm:w-20" />
          <Ukrasa
            ime="zvezda-2"
            className="twinkle pointer-events-none absolute left-[38%] top-[42%] hidden w-20 md:block lg:w-28"
          />
          <Zelenika className="absolute right-0 top-0 hidden h-28 w-40 sm:block" />

          <div className={`${wrap} relative grid min-h-[calc(100svh-4rem)] items-center py-16 md:grid-cols-2`}>
            <div className="md:col-start-2">
              <p className="font-pixel text-2xl sm:text-3xl" lang="en">
                <span className="pixel-gradient">{nachalo.nadZaglavie}</span>
              </p>
              <h1 id="zaglavie" className="mt-3 text-5xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">
                {nachalo.zaglavie}
              </h1>

              <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-lg sm:text-xl">
                <dt className="text-muted-foreground">Дата</dt>
                <dd className="font-semibold">
                  <time dateTime={nachalo.dataMashinno}>{nachalo.data}</time>
                </dd>
                <dt className="text-muted-foreground">Начало</dt>
                <dd className="font-semibold">
                  <time dateTime={`${nachalo.dataMashinno}T${nachalo.chas}`}>{nachalo.chas}</time>
                </dd>
                <dt className="text-muted-foreground">Място</dt>
                <dd className="font-semibold">{nachalo.miasto}</dd>
              </dl>

              <RegistraciaButoni butoni={registracia.butoni} className="mt-10" />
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
        <h2 id={`${id}-z`} className="mb-8 flex items-center gap-3 text-3xl font-bold sm:text-4xl">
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
