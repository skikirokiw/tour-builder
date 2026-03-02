import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-[1200px] px-6">{children}</div>;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/40 px-4 py-1 text-xs text-zinc-300">
      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
      {children}
    </div>
  );
}

function SectionTitle({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-2xl">
      {kicker ? (
        <div className="text-xs uppercase tracking-widest text-zinc-500">
          {kicker}
        </div>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-3 text-zinc-300 leading-relaxed">{desc}</p>
      ) : null}
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  tag,
}: {
  title: string;
  desc: string;
  tag?: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
      {tag ? (
        <div className="mb-3 inline-flex rounded-full border border-zinc-800 bg-zinc-950/40 px-3 py-1 text-[11px] text-zinc-300">
          {tag}
        </div>
      ) : null}
      <div className="text-lg font-semibold text-zinc-50">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-zinc-300">{desc}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Subtle background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.14),transparent_40%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.10),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.0),rgba(0,0,0,0.55),rgba(0,0,0,0.95))]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-900/70 bg-zinc-950/70 backdrop-blur">
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-800 bg-zinc-900/40">
                <span className="text-sm font-semibold text-blue-300">TB</span>
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">Tour Builder</div>
                <div className="text-xs text-zinc-400">
                  Інтерактивні плани для нерухомості
                </div>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
              <a className="hover:text-zinc-50" href="#features">
                Переваги
              </a>
              <a className="hover:text-zinc-50" href="#how">
                Як працює
              </a>
              <a className="hover:text-zinc-50" href="#usecases">
                Для кого
              </a>
              <a className="hover:text-zinc-50" href="#integration">
                Інтеграція
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/builder"
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900"
              >
                Демо
              </Link>
              <Link
                href="/demo"
                className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:opacity-90"
              >
                Запустити тур
              </Link>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="pt-14 sm:pt-18">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge>Продуктовий MVP (під ринок)</Badge>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                Зробіть план квартири{" "}
                <span className="text-blue-300">інтерактивним</span> —
                зрозуміло за 10 секунд
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">
                Тут ти потім підставиш свої тексти. Сенс: план + точки + “хід”
                між кімнатами. Виглядає як частина сайту, а не як окрема демка.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/builder"
                  className="rounded-xl bg-white px-6 py-3 font-medium text-zinc-950 hover:opacity-90"
                >
                  Спробувати (побудувати план)
                </Link>
                <Link
                  href="/demo"
                  className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-6 py-3 text-zinc-100 hover:bg-zinc-900"
                >
                  Подивитись тур
                </Link>
                <a
                  href="#integration"
                  className="rounded-xl border border-zinc-800 px-6 py-3 text-zinc-300 hover:bg-zinc-900/40"
                >
                  Як вбудувати
                </a>
              </div>

              {/* Social proof placeholder */}
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-6 text-sm text-zinc-400">
                <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-4">
                  <div className="text-zinc-50 font-semibold">Mobile</div>
                  <div className="mt-1">Працює на телефоні</div>
                </div>
                <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-4">
                  <div className="text-zinc-50 font-semibold">Швидко</div>
                  <div className="mt-1">Зрозуміло з 1 екрану</div>
                </div>
                <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-4">
                  <div className="text-zinc-50 font-semibold">Вбудовується</div>
                  <div className="mt-1">Як віджет на сайт</div>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="relative">
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-4 shadow-2xl">
                <div className="flex items-center justify-between px-2 pb-3">
                  <div className="text-xs text-zinc-400">
                    Live preview (твій /demo)
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-black">
                  <iframe
                    src="/demo"
                    className="h-[520px] w-full border-0"
                    title="Tour preview"
                  />
                </div>
              </div>

              <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-blue-500/15 blur-3xl" />
            </div>
          </div>
        </Container>
      </section>

      {/* Logos / proof */}
      <section className="mt-16">
        <Container>
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/30 p-8">
            <div className="text-center text-xs uppercase tracking-widest text-zinc-500">
              Місце для довіри (потім додаси реальні лого)
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["Забудовники", "Агенції", "Платформи", "Маркетологи"].map(
                (t) => (
                  <div
                    key={t}
                    className="grid place-items-center rounded-2xl border border-zinc-900 bg-zinc-950/40 py-6 text-sm text-zinc-300"
                  >
                    {t}
                  </div>
                )
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="mt-20">
        <Container>
          <SectionTitle
            kicker="Переваги"
            title="Чому це працює краще за статичні плани"
            desc="Тут залишив рибу — ти потім підставиш свої формулювання. Важливо: коротко, конкретно, без води."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              tag="UX"
              title="Зрозуміло з першого погляду"
              desc="Користувач клікає по кімнаті — і одразу бачить, що де знаходиться."
            />
            <FeatureCard
              tag="Конверсія"
              title="Більше часу на сторінці"
              desc="Інтерактивність = довше дивляться, більше довіри, більше заявок."
            />
            <FeatureCard
              tag="Мобільні"
              title="Працює на телефоні"
              desc="Люди реально шукають житло з мобільного — віджет має бути зручним."
            />
            <FeatureCard
              tag="Контент"
              title="Фото/360/відео — як тобі зручно"
              desc="Сьогодні — фото. Завтра — 360, відео, короткі описи, CTA."
            />
            <FeatureCard
              tag="Інтеграція"
              title="Вбудовується як віджет"
              desc="Сайт залишається їхній. Ти додаєш тур як блок/секцію."
            />
            <FeatureCard
              tag="Редактор"
              title="Простий builder"
              desc="Маркетолог/контент-менеджер зможе зібрати план без креслярських програм."
            />
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how" className="mt-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <SectionTitle
              kicker="Як працює"
              title="3 кроки, щоб зробити тур"
              desc="Ми вже реалізували основу: /builder → /demo. Тут красиво показуємо процес."
            />

            <div className="grid gap-4">
              {[
                {
                  n: "01",
                  t: "Намалюй план",
                  d: "Додаєш кімнати прямокутниками та розставляєш як треба (MVP).",
                },
                {
                  n: "02",
                  t: "Додай точки та контент",
                  d: "Кожній точці: назва + фото (пізніше 360/відео).",
                },
                {
                  n: "03",
                  t: "Опублікуй або вбудуй",
                  d: "Тур відкривається як сторінка або вставляється на сайт як віджет.",
                },
              ].map((s) => (
                <div
                  key={s.n}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-zinc-500">{s.n}</div>
                      <div className="mt-1 text-lg font-semibold text-zinc-50">
                        {s.t}
                      </div>
                      <div className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {s.d}
                      </div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-800 bg-zinc-950/40 text-blue-300">
                      ✓
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Use cases */}
      <section id="usecases" className="mt-20">
        <Container>
          <SectionTitle
            kicker="Для кого"
            title="Підходить для будь-якого real estate сайту"
            desc="Ми не пишемо “для всіх” — ми показуємо конкретні сценарії."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <FeatureCard
              tag="ЖК / забудовники"
              title="Сторінки планувань"
              desc="Показати типові планування так, щоб покупець не плутався в схемах і фото."
            />
            <FeatureCard
              tag="Агенції"
              title="Оголошення / лістинги"
              desc="Пояснює квартиру без зайвих дзвінків “а де кухня/санвузол?”."
            />
            <FeatureCard
              tag="Платформи"
              title="Каталоги нерухомості"
              desc="Покращує UX і диференціює сервіс. Зменшує “незрозумілі” оголошення."
            />
          </div>
        </Container>
      </section>

      {/* Integration */}
      <section id="integration" className="mt-20">
        <Container>
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 md:p-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <SectionTitle
                kicker="Інтеграція"
                title="Вбудовується на сайт як блок"
                desc="Зараз це риба. Пізніше зробимо embed-режим красиво (без зайвих кнопок/хедера)."
              />

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4">
                <div className="text-xs text-zinc-400">Приклад (пізніше):</div>
                <pre className="mt-3 overflow-auto rounded-xl border border-zinc-900 bg-black/60 p-4 text-xs text-zinc-200">
{`<iframe
  src="https://your-domain.com/demo?embed=1"
  width="100%"
  height="600"
  style="border:0;border-radius:16px;overflow:hidden;"
></iframe>`}
                </pre>

                <div className="mt-3 text-xs text-zinc-400">
                  Під Wix/Webflow/WordPress — це вставляється як HTML блок.
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="mt-20 pb-20">
        <Container>
          <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/40 to-zinc-950/40 p-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-500">
                  CTA
                </div>
                <div className="mt-3 text-3xl font-semibold tracking-tight">
                  Хочеш під твій сайт? Зробимо тур за 5 хвилин.
                </div>
                <p className="mt-3 text-zinc-300 leading-relaxed">
                  Тут ти потім підставиш нормальний call-to-action і контакт
                  (телеграм/форма/пошта). Зараз головне — відчуття продукту.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/builder"
                    className="rounded-xl bg-white px-6 py-3 font-medium text-zinc-950 hover:opacity-90"
                  >
                    Зібрати демо
                  </Link>
                  <Link
                    href="/demo"
                    className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-6 py-3 text-zinc-100 hover:bg-zinc-900"
                  >
                    Подивитись приклад
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6">
                <div className="text-sm font-semibold text-zinc-50">
                  Що ти можеш додати потім
                </div>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  <li>• Вибір шрифту (ти це й хотів)</li>
                  <li>• Реальні кейси / цифри</li>
                  <li>• Прайс (після перших 2-3 клієнтів)</li>
                  <li>• Embed-режим і “копіювати код”</li>
                  <li>• Публікація турів (URL на кожну квартиру)</li>
                </ul>
              </div>
            </div>
          </div>

          <footer className="mt-10 flex flex-col gap-3 border-t border-zinc-900 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Tour Builder</div>
            <div className="flex gap-4">
              <a className="hover:text-zinc-300" href="#features">
                Переваги
              </a>
              <a className="hover:text-zinc-300" href="#how">
                Як працює
              </a>
              <a className="hover:text-zinc-300" href="#integration">
                Інтеграція
              </a>
            </div>
          </footer>
        </Container>
      </section>
    </main>
  );
}