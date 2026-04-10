"use client"
export default function Page() {
  const cases = [
    {
      title: "Twitch и Kick интеграции",
      value: "стриминговые интеграции",
      tags: ["LATAM", "RU"],
    },
    {
      title: "Shorts",
      value: "2 млрд в месяц",
      tags: ["YouTube", "RU", "INDIA", "LATAM"],
    },
    {
      title: "IG Reels",
      value: "запуск IG Reels",
      tags: ["MENA", "LATAM", "RU"],
    },
    {
      title: "YouTube — лонг интеграции",
      value: "нативные форматы",
      tags: ["YouTube"],
    },
  ]

  const workedWith = [
    "MELBET",
    "1X",
    "BETBOOM",
    "GETX",
    "JETTON",
    "AMNEZIA VPN",
    "1WIN",
  ]

  const formats = [
    ["Twitch", "стримы, интеграции, охваты"],
    ["Kick", "перфоманс-стримы и закупка"],
    ["YouTube", "лонг, шортс, интеграции"],
    ["Instagram", "баннерные форматы и креативы"],
  ]

  const steps = [
    "Вы приходите с задачей и объемом",
    "Мы анализируем рынок и находим самое дешевое решение",
    "Подбираем инфлюенсеров, каналы и форматы",
    "Запускаем и полностью ведем кампанию под ключ",
    "Масштабируем рабочую связку",
  ]

  const marquee = [...workedWith, ...workedWith]

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-4 rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold tracking-[0.18em]">
                NOX AGENCY
              </div>
              <div className="mt-1 text-sm text-white/50">
                маркетинговое агентство полного цикла
              </div>
            </div>

            <a
              href="https://t.me/nox_alex"
              className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Telegram
            </a>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-8 backdrop-blur-xl">
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

            <div className="relative">
              <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                инфлюенс баинг и трафик по всему миру
              </div>

              <h1 className="mt-6 max-w-3xl text-[44px] font-semibold leading-[0.92] tracking-[-0.05em] sm:text-[56px] lg:text-[72px]">
                Запускаем рекламу
                <br />
                под ключ
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
                Вы даете задачу — мы находим самое дешевое решение и
                реализуем кампанию полностью
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#cases"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
                >
                  Кейсы
                </a>
                <a
                  href="#how"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Как работаем
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="text-sm text-white/45">результат</div>
              <div className="mt-2 text-3xl font-semibold tracking-[-0.03em]">
                дешевый трафик
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="text-sm text-white/45">форматы размещений</div>

              <div className="mt-4 space-y-3">
                {formats.map(([title, desc]) => (
                  <div
                    key={title}
                    className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-4 py-4"
                  >
                    <div>
                      <div className="text-sm font-medium">{title}</div>
                      <div className="mt-1 text-xs text-white/50">{desc}</div>
                    </div>
                    <div className="text-white/30">→</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 py-5 backdrop-blur-xl">
          <div className="px-5 pb-4 text-sm text-white/45">с кем работали</div>

          <div className="overflow-hidden">
            <div className="marquee flex w-max gap-3 px-4">
              {marquee.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="flex h-16 min-w-[190px] items-center justify-center rounded-[20px] border border-white/10 bg-white/5 px-5 text-sm font-semibold tracking-[0.16em] text-white/90"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="cases" className="mt-6 grid gap-3 lg:grid-cols-4">
          {cases.map((item) => (
            <div
              key={item.title}
              className="rounded-[22px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-medium tracking-[-0.02em]">
                    {item.title}
                  </div>
                  <div className="mt-1 text-xs text-white/50">{item.value}</div>
                </div>

                <div className="flex max-w-[48%] flex-wrap justify-end gap-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section id="how" className="mt-6 grid gap-3">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-[22px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl"
            >
              <div className="flex items-start gap-4">
                <div className="min-w-8 text-sm text-white/30">
                  0{index + 1}
                </div>
                <div className="text-sm leading-6 text-white/90">{step}</div>
              </div>
            </div>
          ))}
        </section>

        <section id="contact" className="mt-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-6 backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-2xl font-semibold tracking-[-0.02em]">
                Обсудить запуск
              </div>

              <a
                href="https://t.me/nox_alex"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
              >
                Telegram
              </a>
            </div>
          </div>
        </section>
      </div>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
        }

        .marquee {
          animation: marquee 22s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </main>
  )
}