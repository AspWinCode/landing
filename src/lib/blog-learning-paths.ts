import { OGE_TRIAL_HREF } from "./trial-links";

export interface BlogLearningPath {
  title: string;
  task: string;
  answer: string;
  course: { href: string; label: string };
  trialHref: string;
  trialLabel: string;
  continuation: string;
  related: readonly string[];
}

const oge = {
  course: { href: "/podgotovka-k-oge-po-informatike", label: "Программа подготовки к ОГЭ" },
  trialHref: OGE_TRIAL_HREF,
  trialLabel: "Бесплатный пробный урок по ОГЭ",
};
const python = {
  course: { href: "/programmist", label: "Курс «Программист» — Python" },
  trialHref: "/besplatnyj-probnyj-urok#trial-form",
  trialLabel: "Бесплатный пробный урок",
};
const paths: Record<string, BlogLearningPath> = {
  "grafy-i-derevya-zadaniya-s-grafami-na-oge-po-informatike-2026": {
    ...oge,
    title: "Найди кратчайший путь",
    task: "Дороги двусторонние: A–B = 4 км, A–C = 2 км, C–B = 1 км, B–D = 3 км, C–D = 8 км. Какова длина кратчайшего пути из A в D? Попробуй нарисовать схему и сравнить маршруты.",
    answer: "6 км: A → C → B → D (2 + 1 + 3). Через A → B → D получилось бы 7 км, а A → C → D — 10 км.",
    continuation: "На пробном уроке разберём, как находить кратчайший путь по таблице дорог и проверять, что не пропущен более выгодный маршрут.",
    related: ["kak-podgotovitsya-k-oge-po-informatike", "logicheskie-operatsii-oge-informatika-razbor-zadaniy-2026"],
  },
  "kak-podgotovitsya-k-oge-po-informatike": {
    ...oge,
    title: "Проверь, с чего начать подготовку",
    task: "В поиске по слову «Кот» найдено 80 страниц, по слову «Собака» — 70, а по запросу «Кот | Собака» — 120. Сколько страниц содержат оба слова?",
    answer: "30 страниц: 80 + 70 − 120. При сложении дважды учитываются страницы с обоими словами.",
    continuation: "На пробном уроке определим, какие типы заданий уже получаются, а какие нужно разобрать с тренером, и наметим план подготовки.",
    related: ["grafy-i-derevya-zadaniya-s-grafami-na-oge-po-informatike-2026", "sistemy-schisleniya-oge-dvoichnaya-vosemchernaya-shestnadtsaterychnaya-2026"],
  },
  "logicheskie-operatsii-oge-informatika-razbor-zadaniy-2026": {
    ...oge,
    title: "Проверь логическое условие",
    task: "Какое из чисел 2, 4, 5, 8 удовлетворяет условию (x > 3) И (x < 7) И НЕ (x = 5)?",
    answer: "4. Числа 4 и 5 проходят первые два условия, но 5 исключается третьим.",
    continuation: "На пробном уроке потренируемся переводить условия на обычный язык и проверять варианты без угадывания.",
    related: ["kak-podgotovitsya-k-oge-po-informatike", "sistemy-schisleniya-oge-dvoichnaya-vosemchernaya-shestnadtsaterychnaya-2026"],
  },
  "sistemy-schisleniya-oge-dvoichnaya-vosemchernaya-shestnadtsaterychnaya-2026": {
    ...oge,
    title: "Переведи число без калькулятора",
    task: "Запиши 101101₂ в десятичной системе. Затем проверь себя: переведи полученное число обратно в двоичную.",
    answer: "45: 32 + 8 + 4 + 1. При обратном переводе 45 = 32 + 8 + 4 + 1, биты: 101101.",
    continuation: "На пробном уроке разберём перевод по весам разрядов и проверим, где чаще всего возникают ошибки.",
    related: ["logicheskie-operatsii-oge-informatika-razbor-zadaniy-2026", "kak-podgotovitsya-k-oge-po-informatike"],
  },
  "kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026": {
    ...python,
    title: "Придумай правило для игры",
    task: "Игрок начинает с 0 очков. За монету получает 3 очка, за столкновение теряет 2. Он собрал две монеты, столкнулся с препятствием и собрал ещё одну. Сколько очков будет? Как записать эти изменения в Python?",
    answer: "7. Начни с score = 0, затем score += 3, score += 3, score -= 2, score += 3. Проверь результат командой print(score).",
    continuation: "В курсе Python ученик учится превращать правила игры в переменные, условия и циклы, а затем собирать собственные программы.",
    related: ["cikly-v-programmirovanii-for-i-while-prostymi-slovami-2026", "python-dlya-detej-kak-nachat"],
  },
  "cikly-v-programmirovanii-for-i-while-prostymi-slovami-2026": {
    ...python,
    title: "Предскажи результат цикла",
    task: "В Python выполняется for i in range(1, 5): print(i * 2). Какие числа появятся на экране? Не запускай код, пока не запишешь ответ.",
    answer: "2, 4, 6, 8 — каждое на новой строке. range(1, 5) не включает 5.",
    continuation: "На пробном уроке можно разобрать циклы на небольших задачах, найти ошибку и изменить программу самостоятельно.",
    related: ["kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026", "python-dlya-detej-kak-nachat"],
  },
  "python-dlya-detej-kak-nachat": {
    ...python,
    title: "Первый маленький алгоритм",
    task: "Напиши программу, которая хранит количество занятий за неделю (2) и количество недель (4), вычисляет общее число занятий и выводит его. Что изменится при пяти неделях?",
    answer: "lessons = 2; weeks = 4; print(lessons * weeks) выведет 8. Если weeks = 5, получится 10.",
    continuation: "На бесплатном пробном уроке подберём уровень и покажем ребёнку, как из простого алгоритма получается работающая программа.",
    related: ["cikly-v-programmirovanii-for-i-while-prostymi-slovami-2026", "kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026"],
  },
  "gdevelop-pervaya-igra-bez-opyta": {
    course: { href: "/game-studio", label: "Ступень «Новичок» — GDevelop и другие среды" },
    trialHref: python.trialHref,
    trialLabel: python.trialLabel,
    title: "Спроектируй событие в GDevelop",
    task: "Герой соприкасается с монетой. Нужно прибавить 1 к счёту и удалить эту монету, чтобы её нельзя было собрать снова. Назови условие и два действия.",
    answer: "Условие: столкновение героя и монеты. Действия: увеличить переменную счёта на 1 и удалить выбранную монету.",
    continuation: "В «Новичке» ребёнок учится связывать условия с действиями и проверять логику своего игрового проекта.",
    related: ["kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026", "cikly-v-programmirovanii-for-i-while-prostymi-slovami-2026"],
  },
  "git-dlya-shkolnikov-zachem-eto-nuzhno-i-kak-nachat-2026": {
    course: { href: "/ekspert", label: "Курс «Эксперт» — Git, ООП и алгоритмы" },
    trialHref: python.trialHref,
    trialLabel: python.trialLabel,
    title: "Разберись с версиями проекта",
    task: "Ты сохранил файл игры в Git. Затем изменил его, но ещё не создал новый коммит. Какая команда покажет изменённые файлы, какая покажет сами строки изменений, а какая — историю коммитов?",
    answer: "git status показывает состояние файлов, git diff — незаписанные в индекс изменения строк, git log — историю коммитов. Для сохранения новой версии понадобятся git add и git commit.",
    continuation: "На ступени «Эксперт» ученики осваивают Git на проектах, а также ООП и алгоритмы. Входной уровень уточним на пробном занятии.",
    related: ["kak-sozdat-svoyu-pervuyu-igr-u-na-python-poshagovyy-gayd-2026", "python-dlya-detej-kak-nachat"],
  },
};

export function getBlogLearningPath(slug: string): BlogLearningPath | undefined {
  return Object.hasOwn(paths, slug) ? paths[slug] : undefined;
}
