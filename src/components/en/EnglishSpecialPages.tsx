import Link from "next/link";
import { ArrowRight, Clock, Code, EnvelopeSimple, GlobeHemisphereWest, Laptop, Users } from "@phosphor-icons/react/dist/ssr";
import { TrialForm } from "@/components/forms/TrialForm";
import { getPortalSettings } from "@/lib/portal";
import { buttonClass } from "@/components/ui/Button";

const copy = "text-[var(--color-text-secondary)] leading-relaxed";
const card = "min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-8 shadow-[var(--shadow-card)]";

function Breadcrumb({label}: {label: string}) {
  return <nav className="text-sm mb-7 text-[var(--color-text-muted)] flex flex-wrap gap-2" aria-label="Breadcrumb"><Link className="hover:underline" href="/en">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>;
}

export async function TrialPage() {
  const settings = await getPortalSettings();
  const email = settings.contact_email || "director@academy-wincode.com";
  return <main className="py-12 md:py-20" id="main-content">
    <div className="container max-w-6xl">
      <Breadcrumb label="Free introductory lesson" />
      <div className="grid gap-8 lg:gap-x-12 lg:gap-y-4 lg:grid-cols-[1.05fr_.95fr] items-start">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-muted)] text-sm font-bold text-[var(--color-brand)] px-4 py-2 mb-5"><Clock size={18} aria-hidden="true" /> 45 minutes · Free · Live online</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">Your child’s first lesson is on us.</h1>
          <p className={`text-lg ${copy}`}>Try programming in a real lesson with a mentor. No previous experience is required and there is no obligation to continue after the trial.</p>
        </div>
        <section id="trial-form" className={`${card} lg:col-start-2 lg:row-start-1 lg:row-span-2 scroll-mt-24`} aria-labelledby="form-heading">
          <h2 id="form-heading" className="text-2xl font-extrabold mb-3">Request a free lesson</h2>
          <p className={`text-sm mb-6 ${copy}`}>For parents and guardians of students from Grade 3. Please include your country or time zone, preferred local time and language. Do not share sensitive information about your child.</p>
          <TrialForm international locale="en" />
        </section>
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <ol className="space-y-5 mb-8">
            {[
              [EnvelopeSimple, "Tell us about your child", "Use a parent's email and tell us the country or time zone, local availability, preferred teaching language and current grade or coding experience."],
              [Users, "We arrange the lesson", "We will contact you by email to agree on a suitable mentor, level and available time. No automatic class booking or payment takes place when you submit."],
              [Code, "Try programming", "Your child completes a practical task and learns how the mentor explains and supports them. Together we review the next steps."],
              [Laptop, "Decide whether to continue", "For the lesson, use a computer or laptop with internet access. If you wish to continue, we will confirm the curriculum, timetable, fees and available payment methods for your country."],
            ].map(([Icon, title, detail], i) => {
              const ItemIcon = Icon as typeof Laptop;
              return <li key={String(title)} className="flex items-start gap-4"><div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--color-bg-muted)] flex items-center justify-center text-[var(--color-brand)]"><ItemIcon size={22} weight="duotone" aria-hidden="true" /></div><div><h2 className="font-extrabold mb-1 text-base">{i+1}. {String(title)}</h2><p className={`text-sm ${copy}`}>{String(detail)}</p></div></li>;
            })}
          </ol>
          <div className="rounded-2xl bg-[var(--color-bg-subtle)] border border-[var(--color-border)] p-5">
            <h2 className="font-bold mb-2">Outside Russia?</h2>
            <p className={`text-sm ${copy}`}>An email address is the safest way for us to contact you. If you prefer a phone call, include your international phone number with country code in the optional comments; we retain it as written. Do not include payment details, passwords or sensitive information about your child.</p>
          </div>
          <p className={`text-sm mt-4 ${copy}`}>Have a question? Email <a href={`mailto:${email}`} className="text-[var(--color-brand)] break-all underline underline-offset-2">{email}</a>.</p>
        </div>
      </div>
    </div>
  </main>;
}

export async function ContactPage() {
  const settings = await getPortalSettings();
  const email = settings.contact_email || "director@academy-wincode.com";
  return <main className="py-12 md:py-20" id="main-content">
    <div className="container max-w-5xl">
      <Breadcrumb label="Contact" />
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Let’s talk about learning.</h1>
      <p className={`text-lg ${copy} max-w-2xl mb-9`}>Have questions about English-language lessons, course levels, time zones or school partnerships? We are happy to discuss the right next step.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className={card}><EnvelopeSimple weight="duotone" size={30} className="text-[var(--color-brand)] mb-3" aria-hidden="true"/><h2 className="text-xl font-extrabold mb-3">Email our academy</h2><a href={`mailto:${email}`} className="text-[var(--color-brand)] font-bold break-all underline underline-offset-4">{email}</a><p className={`text-sm ${copy} mt-3`}>Include your country, preferred language and question. For security, please do not share payment details or a child’s private information.</p></section>
        <section className={card}><GlobeHemisphereWest weight="duotone" size={30} className="text-[var(--color-brand)] mb-3" aria-hidden="true"/><h2 className="text-xl font-extrabold mb-3">International lessons</h2><p className={`text-sm ${copy} mb-4`}>We are based in Irkutsk, Russia. Online lessons are arranged according to mentor availability and your family’s local time zone.</p><Link className={buttonClass("primary", "md", "max-w-full text-center px-4")} href="/en/trial">Request a free lesson <ArrowRight size={16} aria-hidden="true" /></Link></section>
        <section className={card}><Users weight="duotone" size={30} className="text-[var(--color-brand)] mb-3" aria-hidden="true"/><h2 className="text-xl font-extrabold mb-3">Schools and organisations</h2><p className={`text-sm ${copy}`}>Interested in an introductory online workshop or a coding programme for your community? Email us to discuss options. We do not need lists of children or their contact details to begin a partnership discussion.</p></section>
        <section className={card}><Code weight="duotone" size={30} className="text-[var(--color-brand)] mb-3" aria-hidden="true"/><h2 className="text-xl font-extrabold mb-3">Choose a suitable course</h2><p className={`text-sm ${copy} mb-4`}>Our programme starts at Grade 3 and develops children’s understanding through connected stages.</p><Link href="/en/courses" className="font-bold text-[var(--color-brand)] underline underline-offset-4">Explore programmes →</Link></section>
      </div>
    </div>
  </main>;
}

export function PrivacyPage() {
  return <main className="py-12 md:py-20" id="main-content">
    <div className="container max-w-3xl">
      <Breadcrumb label="Privacy information" />
      <h1 className="text-4xl font-extrabold mb-4">Privacy information for international families</h1>
      <p className={`${copy} mb-8`}>This English-language explanation describes the trial inquiry form and optional analytics on the international site. It is not a replacement for the academy’s <Link href="/legal/privacy" hrefLang="ru" className="text-[var(--color-brand)] underline underline-offset-2">full Russian-language privacy policy</Link>, which applies to the academy’s processing of personal data under Russian Federal Law No. 152-FZ. Please read it or contact us if you need clarification.</p>
      <div className="space-y-6">
        {[
          ["Who should use the inquiry form?", "Parents and guardians. Children should not submit their own contact details. Tell us only what we need to arrange a lesson: a parent or guardian name and email address, preferred course and any optional information such as country, time zone and age or grade range. You may include an international telephone number if you want us to call."],
          ["Why we process your inquiry", "The form sends your request to our academy's lead-management system so that our staff can respond, assess course suitability, and arrange a suitable trial. A trial request is not a payment, contract to continue or marketing subscription."],
          ["What not to include", "Do not enter payment details, account passwords, a child's full name, school address, exact birth date, identity documents or other sensitive information in the form."],
          ["Optional analytics and storage", "The English site uses browser storage for preferences such as light or dark theme, optional analytics choice, and campaign source during the current session. If analytics is configured, you can separately allow or decline it. Declining does not affect the inquiry form. The international site does not load optional analytics before your choice or use session recording or advertising pixels."],
          ["Where we operate", "TirSkix Academy is based in Irkutsk, Russia. Your inquiry is sent to our academy's systems and handled by staff so we can respond. Contact us for questions about processing, access, correction, deletion or withdrawing your consent."],
        ].map(([heading, detail]) => <section key={heading}><h2 className="text-xl font-extrabold mb-2">{heading}</h2><p className={copy}>{detail}</p></section>)}
        <section><h2 className="text-xl font-extrabold mb-2">Contact for privacy requests</h2><p className={copy}>Email <a className="text-[var(--color-brand)] underline break-all" href="mailto:hello@tirskix-academy.com">hello@tirskix-academy.com</a>. <Link href="/legal/privacy" hrefLang="ru" className="text-[var(--color-brand)] underline">Full privacy policy (Russian)</Link>.</p></section>
      </div>
      <div className="border-t border-[var(--color-border)] mt-9 pt-6"><Link href="/en/trial" className={buttonClass("outline", "md")}>Return to the trial page</Link></div>
    </div>
  </main>;
}
