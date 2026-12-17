import Image from "next/image";
import Link from "next/link";
import { TrialForm } from "@/components/forms/TrialForm";
import styles from "./moon-trial.module.css";

export const MOON_FAQ = [
  {
    q: "Пробный урок действительно бесплатный?",
    a: "Да. Пробный урок длится 45 минут и не обязывает записываться на дальнейшие занятия.",
  },
  {
    q: "Кому подойдёт эта миссия?",
    a: "Ребятам с 5 класса, которые уже знакомы с Roblox Studio и умеют ориентироваться в редакторе.",
  },
  {
    q: "Нужно ли заранее знать Luau?",
    a: "На уроке ребёнок будет дописывать код на Luau. Ментор объяснит нужные команды и поможет проверить результат в игре.",
  },
  {
    q: "Что нужно для урока?",
    a: "Компьютер или ноутбук с установленным Roblox Studio и доступом в интернет. Занятие проходит онлайн с ментором.",
  },
];

const MISSION = [
  { title: "Собери 3 кристалла", text: "На игровой карте найди три энергокристалла, которые заряжают портал." },
  { title: "Допиши код на Luau", text: "Вместе с ментором допиши счётчик и условие открытия портала." },
  { title: "Проверь портал в игре", text: "На двух кристаллах портал ещё закрыт. Собери третий и проверь, перенесёт ли он тебя на Луну." },
];

export function MoonTrial() {
  return (
    <main className={styles.moon} data-trial-variant="moon">
      <section className={styles.hero} aria-labelledby="moon-title">
        <div className={styles.wrap}>
          <nav className={styles.breadcrumb} aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Портал на Луну</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.copy}>
              <p className={styles.tag}><span aria-hidden="true" /> Урок в Roblox Studio</p>
              <h1 id="moon-title">Миссия:<br /><span>портал на Луну</span></h1>
              <p className={styles.lead}>Собери 3 кристалла. Запусти портал своим кодом!</p>
              <p className={styles.support}>Бесплатный пробный урок по программированию в Roblox Studio. Допишешь код на Luau и проверишь, как он работает в игре.</p>
              <a className={styles.cta} href="#trial-form">
                Записаться бесплатно <span aria-hidden="true">→</span>
              </a>
              <ul className={styles.facts} aria-label="Условия урока">
                <li>45 минут онлайн</li>
                <li>С 5 класса</li>
              </ul>
            </div>
            <div className={styles.scene}>
              <Image
                src="/moon-trial/portal-scene.webp"
                alt="Астронавт, три золотых кристалла и светящийся портал на Луну"
                width={1060}
                height={870}
                sizes="(max-width: 760px) 100vw, (max-width: 1280px) 52vw, 650px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.launch} aria-labelledby="moon-mission">
        <div className={`${styles.wrap} ${styles.launchGrid}`}>
          <div className={styles.mission}>
            <p className={styles.eyebrow}>ПЛАН МИССИИ</p>
            <h2 id="moon-mission">Что будем делать на уроке</h2>
            <ol>
              {MISSION.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.gem} aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div id="trial-form" className={styles.formCard} tabIndex={-1}>
            <p className={styles.eyebrow}>БЕСПЛАТНЫЙ ПРОБНЫЙ УРОК</p>
            <h2>Запись на «Портал на Луну»</h2>
            <p className={styles.formIntro}>С 5 класса, если ребёнок уже знаком с Roblox Studio. После заявки согласуем удобное время.</p>
            <TrialForm initialTrack="roblox" trialLesson="moon" />
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="moon-faq">
        <div className={styles.faqWrap}>
          <p className={styles.eyebrow}>ПЕРЕД СТАРТОМ</p>
          <h2 id="moon-faq">Частые вопросы</h2>
          {MOON_FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}<span aria-hidden="true">+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
