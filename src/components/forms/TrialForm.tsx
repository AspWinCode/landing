"use client";

import { useEffect, useState, useRef, useId } from "react";
import { ArrowRight, CheckCircle, Warning } from "@phosphor-icons/react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { trackEvent, type EventParams } from "@/lib/analytics";
import { getStoredUtm } from "@/lib/utm";

const MOON_VK_PIXEL_ID = "3829068";
const MOON_VK_GOAL = "robloxMoonLead";

type VkPixelEvent =
  | { id: string; type: "pageView"; start: number }
  | { id: string; type: "reachGoal"; goal: string };

function queueMoonVkEvent(event: VkPixelEvent) {
  const browser = window as Window & { _tmr?: VkPixelEvent[] };
  (browser._tmr ??= []).push(event);
}

const TRACKS = [
  { value: "", label: "Не знаю — помогите выбрать" },
  { value: "game-studio", label: "🌱 Новичок (с 3 класса)" },
  { value: "roblox", label: "Roblox Studio (с 5 класса)" },
  { value: "programmist", label: "🐍 Программист — Python (с 6 класса)" },
  { value: "ekspert", label: "⚙️ Эксперт — Git, ООП, алгоритмы (7–8 класс)" },
  { value: "oge", label: "📗 Подготовка к ОГЭ" },
  { value: "ege", label: "📒 Подготовка к ЕГЭ" },
  { value: "individual", label: "👤 Индивидуальные занятия" },
];

interface FieldProps {
  label: string;
  fieldId: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, fieldId, error, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-[var(--color-text-primary)]">
        {label}
        {required && <span className="text-[var(--color-brand)] ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500">
          <Warning size={12} weight="fill" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  cn(
    "w-full px-4 py-3 rounded-xl border text-[var(--color-text-primary)] bg-[var(--color-surface)] text-sm transition-colors placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:ring-offset-1",
    hasError
      ? "border-red-400 focus:ring-red-400"
      : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
  );

export function TrialForm({
  initialTrack = "",
  trialLesson,
  international = false,
  surface = "page",
}: { initialTrack?: "" | "roblox" | "oge"; trialLesson?: "moon"; international?: boolean; surface?: "page" | "modal" } = {}) {
  const formId = useId();
  const [fields, setFields] = useState({
    name: "", contact: "", track: initialTrack as string, message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const hpRef = useRef<HTMLInputElement>(null);
  const startedRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const viewedRef = useRef(false);
  const submittingRef = useRef(false);
  const moonPixelStarted = useRef(false);
  const variant = international ? "abroad" : trialLesson === "moon" ? "moon" : "standard";
  // Allowlisted metadata only. Never include contact, name, comment, or input values.
  const params = (track: string): EventParams => ({
    form: "trial", surface, variant,
    track: TRACKS.some((t) => t.value === track) && track ? track : "unspecified",
    ...(international ? { location: "abroad" } : {}),
  });
  const trackTrial = (event: "form_start" | "lead_submit" | "lead_submit_error", extra: EventParams = {}) => {
    const metadata = { ...params(fields.track), ...extra };
    trackEvent(event, metadata); // preserve pre-existing GA / Metrica reports
    trackEvent(`trial_${event}`, metadata); // isolate trial from the contact form
  };
  useEffect(() => {
    const element = formRef.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.1) || viewedRef.current) return;
      viewedRef.current = true;
      trackEvent("trial_form_view", { form: "trial", surface, variant, track: initialTrack || "unspecified" });
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [initialTrack, surface, variant]);

  const ensureView = () => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    trackEvent("trial_form_view", params(fields.track));
  };
  const ensureStart = () => {
    ensureView();
    if (startedRef.current) return;
    startedRef.current = true;
    trackTrial("form_start");
  };

  useEffect(() => {
    if (trialLesson !== "moon" || moonPixelStarted.current) return;
    moonPixelStarted.current = true;
    try {
      queueMoonVkEvent({ id: MOON_VK_PIXEL_ID, type: "pageView", start: Date.now() });
      if (!document.getElementById("tmr-code")) {
        const script = document.createElement("script");
        script.id = "tmr-code";
        script.async = true;
        script.src = "https://top-fwz1.mail.ru/js/code.js";
        document.head.appendChild(script);
      }
    } catch {
      // Analytics must not interfere with the form.
    }
  }, [trialLesson]);

  const set = (k: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    ensureStart();
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((err) => ({ ...err, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) e.name = "Введите имя (минимум 2 символа)";
    if (!fields.contact.trim() || fields.contact.trim().length < 5) e.contact = "Введите телефон или e-mail";
    if (international && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.contact.trim())) e.contact = "Укажите e-mail; иностранный телефон можно добавить в комментарий.";
    if (!consent) e.consent = "Необходимо согласие на обработку персональных данных";
    return e;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || status === "success") return;
    ensureStart();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      trackEvent("trial_form_validation_error", {
        ...params(fields.track), invalid_name: !!errs.name,
        invalid_contact: !!errs.contact, invalid_consent: !!errs.consent,
      });
      return;
    }

    submittingRef.current = true;
    setStatus("loading");
    setServerError("");
    const honeypot = hpRef.current?.value ?? "";

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          // Retain the existing CRM category. Include the specific request in the lead.
          track: fields.track === "roblox" ? "game-studio" : fields.track,
          message: international || fields.track === "roblox"
            ? [
              international ? "Запрос: обучение на русском за рубежом" : "",
              fields.track === "roblox" ? "Направление: Roblox Studio" : "",
              trialLesson === "moon" ? "Пробный урок: «Портал на Луну»" : "",
              fields.message.trim(),
            ].filter(Boolean).join("\n")
            : fields.message,
          _hp: honeypot,
          ...getStoredUtm(),
        }),
      });
      const data = await res.json();
      if (!res.ok || data?.ok !== true) {
        setServerError(data?.error || "Ошибка сервера");
        setStatus("error");
        trackTrial("lead_submit_error", { reason: "server" });
        return;
      }
      setStatus("success");
      if (trialLesson === "moon" && fields.track === "roblox" && data.ok === true && !honeypot) {
        try {
          queueMoonVkEvent({ id: MOON_VK_PIXEL_ID, type: "reachGoal", goal: MOON_VK_GOAL });
        } catch {
          // A tracking failure is not a lead submission failure.
        }
      }
      if (!honeypot) trackTrial("lead_submit");
    } catch {
      setServerError("Не удалось отправить заявку. Попробуйте позже или напишите нам напрямую.");
      setStatus("error");
      trackTrial("lead_submit_error", { reason: "network" });
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center py-8 gap-4">
        <div className="w-16 h-16 rounded-full bg-[var(--color-track-studio-light)] flex items-center justify-center">
          <CheckCircle size={36} weight="fill" className="text-[var(--color-track-studio)]" />
        </div>
        <h3 className="text-xl font-extrabold text-[var(--color-text-primary)]">Заявка отправлена!</h3>
        <p className="text-[var(--color-text-secondary)] max-w-xs">
          {international ? "Мы свяжемся с вами по указанному контакту, чтобы согласовать время занятия." : "Мы свяжемся с вами в течение часа. Проверьте телефон или e-mail."}
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">Без спама. Обещаем.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-5">
      {/* Honeypot — скрыто от людей, видно ботам */}
      <input
        ref={hpRef}
        name="_hp"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute opacity-0 h-0 w-0 pointer-events-none"
      />

      <Field fieldId={`${formId}-name`} label={international ? "Имя родителя" : "Ваше имя"} required error={errors.name}>
        <input
          type="text"
          id={`${formId}-name`}
          placeholder="Например: Елена"
          autoComplete="name"
          value={fields.name}
          onChange={(e) => set("name", e)}
          className={cn(inputClass(!!errors.name), "ym-disable-keys")}
        />
      </Field>

      <Field fieldId={`${formId}-contact`} label={international ? "E-mail родителя" : "Телефон или e-mail"} required error={errors.contact}>
        <input
          type={international ? "email" : "text"}
          id={`${formId}-contact`}
          placeholder={international ? "mail@example.com" : "+7 900 000-00-00 или mail@example.com"}
          autoComplete={international ? "email" : "tel"}
          value={fields.contact}
          onChange={(e) => set("contact", e)}
          className={cn(inputClass(!!errors.contact), "ym-disable-keys")}
        />
      </Field>

      <Field fieldId={`${formId}-track`} label="Какой трек интересует?" error={errors.track}>
        <select
          id={`${formId}-track`}
          value={fields.track}
          onChange={(e) => set("track", e)}
          className={inputClass(!!errors.track)}
        >
          {TRACKS.map((t) => (
            <option key={t.value} value={t.value}>{international && t.value === "" ? "Помогите подобрать курс" : t.label}</option>
          ))}
        </select>
      </Field>

      <Field fieldId={`${formId}-message`} label="Комментарий (необязательно)" error={errors.message}>
        <textarea
          id={`${formId}-message`}
          placeholder={international ? "Страна, город или часовой пояс, местное время, класс ребёнка, опыт, телефон с кодом страны (по желанию)..." : "Возраст ребёнка, опыт, вопросы..."}
          rows={international ? 5 : 3}
          value={fields.message}
          onChange={(e) => set("message", e)}
          className={cn(inputClass(!!errors.message), "resize-none", "ym-disable-keys")}
        />
      </Field>

      {/* Consent */}
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative mt-0.5 shrink-0">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => { ensureStart(); setConsent(e.target.checked); if (errors.consent) setErrors((err) => ({ ...err, consent: "" })); }}
              className="sr-only"
            />
            <div className={cn(
              "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors",
              consent
                ? "bg-[var(--color-brand)] border-[var(--color-brand)]"
                : errors.consent
                  ? "border-red-400"
                  : "border-[var(--color-border)] group-hover:border-[var(--color-brand)]"
            )}>
              {consent && <CheckCircle size={14} weight="fill" className="text-white" />}
            </div>
          </div>
          <span className="text-xs text-[var(--color-text-muted)] leading-relaxed">
            Согласен(а) на обработку персональных данных в соответствии с{" "}
            <a href="/legal/privacy" className="text-[var(--color-brand)] hover:underline" target="_blank">
              Политикой конфиденциальности
            </a>{" "}
            (152-ФЗ)
          </span>
        </label>
        {errors.consent && (
          <p className="flex items-center gap-1.5 text-xs text-red-500 ml-8">
            <Warning size={12} weight="fill" />
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-500">
          <Warning size={16} weight="fill" className="shrink-0 mt-0.5" />
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className={buttonClass("primary", "lg", "w-full group")}
      >
        {status === "loading" ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Отправляем...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {fields.track === "roblox" ? "Записаться на урок Roblox" : "Записаться на пробный урок"}
            <ArrowRight size={20} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </button>

      <p className="text-center text-xs text-[var(--color-text-muted)]">
        {international ? "Свяжемся с вами и согласуем доступное время." : "Ответим в течение часа. Без спама."}
      </p>
    </form>
  );
}
