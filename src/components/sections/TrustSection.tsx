import { ShieldCheck, Baby } from "@phosphor-icons/react/dist/ssr";

export function TrustSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-text-primary)] mb-3">
            Надёжность и удобство
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
            Официальная лицензия, налоговый вычет и оплата материнским капиталом
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Образовательная лицензия */}
          <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-card)] min-w-0 p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-violet-50)] flex items-center justify-center shrink-0">
                <ShieldCheck size={24} weight="fill" className="text-[var(--color-brand)]" />
              </div>
              <div className="min-w-0 break-words">
                <h3 className="text-xl font-extrabold text-[var(--color-text-primary)] mb-1">
                  Образовательная лицензия
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Лицензия на образовательную деятельность
                </p>
              </div>
            </div>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed break-words">
              Образовательные услуги TirSkix Academy оказывает ИП Тирских Кирилл Сергеевич.
              Лицензия предоставлена Министерством образования Иркутской области на дополнительное
              образование детей и взрослых.
            </p>

            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              {[
                "Лицензированные образовательные программы",
                "Официальные документы об обучении",
                "Налоговый вычет 13% за обучение (ст. 219 НК РФ)",
                "Выдаём сертификат по окончании курса",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--color-brand)] mt-0.5 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-4 sm:p-5 space-y-3 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                Реквизиты лицензии
              </p>
              <p className="text-base sm:text-lg font-extrabold text-[var(--color-text-primary)] break-words">
                № Л035-01220-38/01046753
              </p>
              <dl className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <div>
                  <dt className="text-xs text-[var(--color-text-muted)]">Дата предоставления</dt>
                  <dd>6 февраля 2024 года</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-text-muted)]">Приказ</dt>
                  <dd>№ 55-29-мпр-л от 06.02.2024</dd>
                </div>
              </dl>
              <div className="grid gap-2">
                <a
                  href="https://islod.obrnadzor.gov.ru/rlic/details/248be10f-bccc-4089-46da-90db986ac6f7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[var(--color-brand)] text-white text-center px-3 py-2.5 text-sm font-semibold break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
                >
                  Проверить в реестре Рособрнадзора ↗
                </a>
                <a
                  href="/documents/license-extract-public.pdf"
                  target="_blank"
                  rel="noopener"
                  className="rounded-lg border border-[var(--color-border)] text-[var(--color-brand)] text-center px-3 py-2.5 text-sm font-semibold break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
                >
                  Открыть копию выписки (PDF) ↗
                </a>
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                Копия выписки от 06.02.2024 с закрытым адресом. Электронная подпись оригинала
                в копии не сохраняется. Актуальный статус проверяйте в реестре.
              </p>
            </div>
          </div>

          {/* Материнский капитал */}
          <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-card)] min-w-0 p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "color-mix(in srgb, var(--color-track-studio) 12%, transparent)" }}>
                <Baby size={24} weight="fill" className="text-[var(--color-track-studio)]" />
              </div>
              <div className="min-w-0 break-words">
                <h3 className="text-xl font-extrabold text-[var(--color-text-primary)] mb-1">
                  Материнский капитал
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Принимаем оплату средствами МСК
                </p>
              </div>
            </div>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed break-words">
              Вы можете оплатить обучение ребёнка средствами материнского (семейного) капитала.
              Мы работаем с Социальным фондом России напрямую — без лишних бумаг и задержек.
            </p>

            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Оставьте заявку",
                  desc: "Напишите нам, что хотите оплатить маткапиталом",
                },
                {
                  step: "02",
                  title: "Договор и реквизиты",
                  desc: "Подготовим договор и все документы для СФР",
                },
                {
                  step: "03",
                  title: "Подача в СФР",
                  desc: "Направляете заявление в СФР через Госуслуги или МФЦ",
                },
                {
                  step: "04",
                  title: "Начинаете учиться",
                  desc: "После одобрения СФР — занятия стартуют",
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-black text-[var(--color-track-studio)]"
                    style={{ background: "color-mix(in srgb, var(--color-track-studio) 12%, transparent)" }}>
                    {step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-4 border-t border-[var(--color-border)]">
              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                Остались вопросы по оплате маткапиталом?{" "}
                <a
                  href="https://t.me/academy_wincode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-brand)] hover:underline font-medium"
                >
                  Напишите нам в Telegram
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
