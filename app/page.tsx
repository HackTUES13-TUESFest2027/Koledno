import { sait, type ProgramaRed } from "@/content/sait";
import { chetiKarta } from "@/lib/karta";
import { Elha } from "@/components/elha";
import { RegistraciaMenu } from "@/components/registracia";
import { ObratnoBroene } from "@/components/obratno-broene";
import { Ukrasa } from "@/components/ukrasa";
import { KartaInteraktivna } from "@/components/karta-interaktivna";

// Редът следва страницата: „За партито“ е преди „Програма“.
const MENU = [
  { href: "#za-partito", text: sait.opisanie.zaglavie },
  { href: "#programa", text: sait.programa.zaglavie },
  { href: "#pravila", text: sait.pravila.zaglavie },
  { href: "#karta", text: sait.karta.zaglavie },
  { href: "#vaprosi", text: sait.vaprosi.zaglavie },
];

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const etiket =
  "inline-flex items-center gap-2 rounded-[0.25rem] border-2 border-muted-foreground px-2 py-0.5 font-console text-lg leading-none text-muted-foreground sm:text-2xl";
const pill = "inline-flex items-center gap-3 font-console text-2xl leading-none text-muted-foreground sm:text-3xl lg:text-4xl";

export default function Home() {
  const karta = chetiKarta();
  const { nachalo, registracia, opisanie, programa, pravila, sankcii, vaprosi, blagodarnost, dolu } = sait;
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
                    className="font-console rounded-md px-2 py-2 text-lg text-muted-foreground hover:text-foreground lg:text-2xl"
                  >
                    {m.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <RegistraciaMenu zaglavie={registracia.zaglavie} butoni={registracia.butoni} />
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

        {/* „За партито“: снимка от партито с тъмен слой отгоре и карти на стъпала. */}
        <section id="za-partito" aria-labelledby="za-partito-z" className="relative overflow-hidden border-b">
          {opisanie.snimka ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${opisanie.snimka})` }}
            />
          ) : null}
          <div aria-hidden="true" className="absolute inset-0 bg-[var(--k-zatamniavane)]" />
          <div className={`${wrap} reveal relative py-16 sm:py-20`}>
            <h2 id="za-partito-z" className="font-console relative text-5xl sm:text-6xl lg:ml-6">
              <Ukrasa ime="zvezda" className="twinkle absolute -left-2 top-12 hidden w-16 lg:-left-20 lg:top-8 lg:block" />
              {opisanie.zaglavie}
            </h2>
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-0">
              {opisanie.abzaci.map((a, i) => {
                const posleden = i === opisanie.abzaci.length - 1;
                return (
                  <div
                    key={i}
                    className={`relative flex min-h-48 w-full max-w-[26.5rem] flex-col justify-between gap-6 rounded-2xl border-4 border-muted-foreground bg-background p-6 ${
                      i % 2 === 1 ? "lg:mt-52" : "lg:justify-self-end lg:mr-6"
                    }`}
                  >
                    <p className="text-lg leading-relaxed">{a}</p>
                    {posleden ? (
                      <a
                        href="#programa"
                        className="font-console inline-flex min-h-11 items-center self-start rounded-xl border-4 border-buton-green-ramka bg-buton-green px-3 text-base text-foreground hover:bg-lenta-red hover:border-nomer-red"
                      >
                        {opisanie.butonProgramata}
                      </a>
                    ) : null}
                    {i % 2 === 1 ? (
                      <Ukrasa ime="zvezda" className="twinkle pointer-events-none absolute -right-16 -top-12 hidden w-16 lg:block" />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Sekcia id="programa" zaglavie={programa.zaglavie}>
          {programa.redove.length ? (
            <ol className="mx-auto flex max-w-[44rem] flex-col gap-12">
              {poChas(programa.redove as ProgramaRed[]).map((grupa, i) => (
                <li key={grupa.chas} className="grid grid-cols-[2.25rem_1fr] gap-4 sm:grid-cols-[3rem_1fr] sm:gap-12">
                  <div aria-hidden="true" className="flex flex-col items-center gap-3">
                    <Ukrasa ime="zvezda" className="w-9 shrink-0 sm:w-12" />
                    <div className="liniia-programa w-1.5 flex-1 rounded-full" />
                  </div>
                  {/* Нещата, които вървят по едно и също време, са едно до друго. */}
                  <ul className={grupa.redove.length > 1 ? "grid gap-4 sm:grid-cols-2" : "grid"}>
                    {grupa.redove.map((r, j) => {
                      const malka = grupa.redove.length > 1;
                      return (
                        <li
                          key={j}
                          className={`rounded-xl bg-karta ${malka ? "p-5 sm:p-6" : "p-6 sm:p-10"} ${r.opisanie && !malka ? "min-h-56" : ""} ${(i + j) % 2 === 0 ? "lenta-red" : "lenta-green"}`}
                        >
                          <h3 className={`font-console leading-none ${malka ? "text-2xl sm:text-3xl" : "text-3xl sm:text-5xl"}`}>{r.zaglavie}</h3>
                          <ul className="mt-3 flex flex-wrap gap-3">
                            {r.miasto ? (
                              <li className={etiket}>
                                <IkonaMiasto />
                                <span className="sr-only">Място: </span>
                                {r.miasto}
                              </li>
                            ) : null}
                            <li className={etiket}>
                              <IkonaChasovnik />
                              <span className="sr-only">Час: </span>
                              {r.chas}
                            </li>
                          </ul>
                          {r.opisanie ? (
                            <p className="mt-4 text-lg leading-snug text-opisanie sm:text-2xl">{r.opisanie}</p>
                          ) : null}
                          {r.link ? (
                            <a
                              href={r.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-console mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border-4 border-buton-green-ramka bg-buton-green px-3 text-base text-foreground hover:border-nomer-red hover:bg-lenta-red"
                            >
                              {r.linkTekst || "Запиши се"}
                              <span className="sr-only"> за {r.zaglavie} (отваря Google форма в нов раздел)</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          ) : (
            <Prazno>Програмата ще бъде публикувана скоро.</Prazno>
          )}
        </Sekcia>

        <Sekcia id="pravila" zaglavie={pravila.zaglavie} bezLiniia>
          <Ukrasa ime="zvezda" className="twinkle pointer-events-none absolute right-[12%] top-12 hidden w-24 lg:block" />
          <Ukrasa ime="zvezda-2" className="twinkle pointer-events-none absolute right-[6%] top-36 hidden w-32 lg:block" />
          <Spisak spisak={pravila.spisak} cviat="red" prazno="Правилата ще бъдат публикувани скоро." />
        </Sekcia>

        <Sekcia id="sankcii" zaglavie={sankcii.zaglavie}>
          {/* Подаръците стоят в празното място вляво от списъка и се показват само когато има място за тях. */}
          <div className="relative mx-auto max-w-[42rem]">
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-full mr-8 hidden w-max items-end gap-3 xl:flex">
              <Ukrasa ime="podarak" className="w-24" />
              <Ukrasa ime="podarak" className="w-14" />
            </div>
            <Spisak spisak={sankcii.spisak} cviat="green" prazno="Санкциите ще бъдат публикувани скоро." />
          </div>
        </Sekcia>

        <Sekcia id="karta" zaglavie={sait.karta.zaglavie}>
          <p className="max-w-prose text-lg leading-relaxed">{sait.karta.tekst}</p>
          {karta ? (
            <KartaInteraktivna src={karta.src} alt={sait.karta.alt} width={karta.width} height={karta.height} />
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
            <div className="mx-auto max-w-2xl divide-y rounded-xl border bg-card">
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

        {blagodarnost.zaglavie ? (
          <Sekcia
            id="blagodarnost"
            zaglavie={blagodarnost.zaglavie}
            zaglavieClass="text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            <div aria-hidden="true">
              <Ukrasa ime="zvezda" className="twinkle pointer-events-none absolute left-[4%] top-28 hidden w-20 lg:block" />
              <Ukrasa ime="zvezda-2" className="twinkle pointer-events-none absolute left-[1%] top-52 hidden w-10 lg:block" />
            </div>
            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-10 pb-6 sm:flex-row sm:items-end sm:justify-center sm:gap-6">
              {/* Сянката под логото и подаръка. */}
              <div aria-hidden="true" className="absolute inset-x-[4%] bottom-0 hidden h-20 rounded-[50%] bg-karta-fon sm:block" />
              <a
                href={blagodarnost.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-64 shrink-0 transition-transform hover:-translate-y-1 sm:w-72"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- SVG лого; next/image не оптимизира SVG. */}
                <img src="/digger-video.svg" alt={blagodarnost.ime} width={1010} height={680} className="w-full" />
              </a>
              <div className="relative mt-14 w-full max-w-xs sm:mb-4 sm:w-64">
                <Pandelka className="absolute bottom-full left-1/2 -mb-1 w-32 -translate-x-1/2 text-border" />
                <p className="podarak-karta relative rounded-xl pb-10 sm:min-h-56 sm:pb-5 border-4 border-border bg-karta p-5 font-console text-lg leading-snug text-muted-foreground">
                  {blagodarnost.tekst}
                </p>
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-4 flex items-end sm:-right-24">
                  <Ukrasa ime="podarak" className="relative z-10 w-12 sm:w-14" />
                  <Ukrasa ime="podarak" className="-ml-2 mb-4 w-16 sm:w-20" />
                </div>
              </div>
            </div>
          </Sekcia>
        ) : null}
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

function Sekcia({
  id,
  zaglavie,
  children,
  bezLiniia,
  zaglavieClass = "text-5xl sm:text-6xl lg:text-7xl",
}: {
  id: string;
  zaglavie: string;
  children: React.ReactNode;
  bezLiniia?: boolean;
  zaglavieClass?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-z`} className={`mreja relative overflow-hidden py-16 sm:py-20 ${bezLiniia ? "" : "border-b"}`}>
      <div className={`${wrap} reveal relative`}>
        <h2 id={`${id}-z`} className={`font-console mb-10 text-center ${zaglavieClass}`}>
          {zaglavie}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** Номерирани карти за правилата (червени) и санкциите (зелени). */
function Spisak({ spisak, cviat, prazno }: { spisak: string[]; cviat: "red" | "green"; prazno: string }) {
  if (!spisak.length) return <Prazno>{prazno}</Prazno>;
  return (
    <ol className="mx-auto flex max-w-[42rem] flex-col gap-8">
      {spisak.map((t, i) => (
        <li
          key={i}
          className={`font-console flex gap-4 rounded-2xl bg-karta p-6 text-xl leading-snug sm:p-8 sm:text-2xl ${
            cviat === "red" ? "lenta-red" : "lenta-green"
          }`}
        >
          <span aria-hidden="true" className={cviat === "red" ? "text-nomer-red" : "text-nomer-green"}>
            {i + 1}.
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ol>
  );
}

function Prazno({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`rounded-xl border border-dashed p-6 text-muted-foreground ${className ?? ""}`}>{children}</p>
  );
}

/** Панделката над картата-подарък в благодарността. Рисува се с текущия цвят на текста. */
function Pandelka({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 56" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M64 50C52 26 22 4 12 14S28 46 64 50Z" />
        <path d="M64 50C76 26 106 4 116 14S100 46 64 50Z" />
        <path d="M64 50l-14 4M64 50l14 4" />
      </g>
    </svg>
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

function IkonaChasovnik() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.9em] shrink-0" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Събира поредните точки с еднакъв час в една група, за да стоят на един ред. */
function poChas(redove: ProgramaRed[]) {
  const grupi: { chas: string; redove: ProgramaRed[] }[] = [];
  for (const r of redove) {
    const posledna = grupi.at(-1);
    if (posledna?.chas === r.chas) posledna.redove.push(r);
    else grupi.push({ chas: r.chas, redove: [r] });
  }
  return grupi;
}
