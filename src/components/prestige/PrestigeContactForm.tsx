import { useState, type FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { getCopy, type Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeContactFormProps {
  locale: Locale;
}

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  consent: boolean;
  website: string; // honeypot: hidden from people, filled only by bots
}

type ContactErrors = Partial<Record<"name" | "email" | "message" | "consent", string>>;
type SubmitStatus = "idle" | "sending" | "success" | "mailto" | "error";

const whatsappNumber = SITE_CONFIG.contactPhone.replace(/\D/g, "");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_VALUES: ContactValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  consent: false,
  website: "",
};

const inputClass =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-lux-gold focus:outline-none focus:ring-2 focus:ring-lux-gold/30 aria-[invalid=true]:border-red-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-stone-500";

const labelClass = "mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300";

export function PrestigeContactForm({ locale }: PrestigeContactFormProps) {
  const copy = getCopy(locale).ui.contact;
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const setField = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!values.name.trim()) next.name = copy.required;
    if (!values.email.trim()) next.email = copy.required;
    else if (!EMAIL_RE.test(values.email.trim())) next.email = copy.invalidEmail;
    if (!values.message.trim()) next.message = copy.required;
    if (!values.consent) next.consent = copy.consentRequired;
    return next;
  };

  const sendViaEndpoint = async (endpoint: string) => {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        company: values.company.trim(),
        message: values.message.trim(),
        locale,
      }),
    });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  };

  const openMailClient = () => {
    const labels = copy.mailLabels;
    const body = [
      `${labels.name}: ${values.name.trim()}`,
      `${labels.email}: ${values.email.trim()}`,
      values.phone.trim() && `${labels.phone}: ${values.phone.trim()}`,
      values.company.trim() && `${labels.company}: ${values.company.trim()}`,
      "",
      `${labels.message}:`,
      values.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    const href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      copy.mailSubject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    // Bots fill the hidden honeypot field; pretend success and drop the submission.
    if (values.website) {
      setStatus("success");
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const endpoint = SITE_CONFIG.contactFormEndpoint;
      if (endpoint) {
        await sendViaEndpoint(endpoint);
        setStatus("success");
        setValues(EMPTY_VALUES);
      } else {
        openMailClient();
        setStatus("mailto");
      }
    } catch {
      setStatus("error");
    }
  };

  const fieldError = (key: keyof ContactErrors) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        {errors[key]}
      </p>
    ) : null;

  const describedBy = (key: keyof ContactErrors) => (errors[key] ? `contact-${key}-error` : undefined);

  return (
    <section
      id="contact"
      className="scroll-mt-20 overflow-x-clip bg-white px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0E0E11]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="wipe-start" className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">{copy.subtitle}</p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <ScrollReveal variant="slide-start" className="lg:col-span-4">
            <aside className="h-full rounded-3xl border border-stone-200 bg-stone-50/60 p-7 text-start dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="mb-5 text-lg font-bold text-stone-900 dark:text-white">{copy.infoTitle}</h3>
              <ul className="space-y-4 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex items-center gap-3 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lux-gold/15 text-lux-gold-deep dark:text-lux-gold">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span dir="ltr">{SITE_CONFIG.contactEmail}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.contactPhone}`}
                    className="inline-flex items-center gap-3 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lux-gold/15 text-lux-gold-deep dark:text-lux-gold">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-lux-gold-deep dark:hover:text-lux-gold"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lux-gold/15 text-lux-gold-deep dark:text-lux-gold">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      {copy.whatsapp} <span dir="ltr">{SITE_CONFIG.contactPhone}</span>
                    </span>
                  </a>
                </li>
              </ul>
            </aside>
          </ScrollReveal>

          <ScrollReveal variant="slide-end" delayMs={100} className="lg:col-span-8">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-stone-200 bg-white p-7 text-start shadow-sm sm:p-9 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    {copy.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => setField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={describedBy("name")}
                    className={inputClass}
                  />
                  {fieldError("name")}
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    {copy.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => setField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={describedBy("email")}
                    className={inputClass}
                  />
                  {fieldError("email")}
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    {copy.phone}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className={labelClass}>
                    {copy.company}
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={(e) => setField("company", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className={labelClass}>
                    {copy.message}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => setField("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={describedBy("message")}
                    className={`${inputClass} resize-y`}
                  />
                  {fieldError("message")}
                </div>

                {/* Honeypot: hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => setField("website", e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="group flex cursor-pointer items-start gap-3 text-sm leading-6 text-stone-700 dark:text-stone-300">
                    <span className="relative mt-0.5 h-5 w-5 shrink-0">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        onChange={(e) => setField("consent", e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={describedBy("consent")}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="block h-5 w-5 rounded-md border border-stone-300 bg-white transition-all duration-200 group-hover:border-lux-gold peer-checked:border-lux-ink peer-checked:bg-lux-ink peer-focus-visible:ring-2 peer-focus-visible:ring-lux-gold/40 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white peer-aria-[invalid=true]:border-red-500 dark:border-white/20 dark:bg-white/5 dark:peer-checked:border-lux-gold dark:peer-checked:bg-lux-gold dark:peer-focus-visible:ring-offset-[#111115]"
                      />
                      <Check
                        aria-hidden="true"
                        strokeWidth={3}
                        className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 scale-50 text-white opacity-0 transition-all duration-200 peer-checked:scale-100 peer-checked:opacity-100 dark:text-lux-ink"
                      />
                    </span>
                    <span>{copy.consent}</span>
                  </label>
                  {fieldError("consent")}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-lux-ink px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-lux-gold-deep disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:self-start dark:bg-lux-gold dark:text-lux-ink dark:hover:bg-lux-gold-light"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{copy.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      <span>{copy.submit}</span>
                    </>
                  )}
                </button>

                <div role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
                  {status === "success" && (
                    <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {copy.success}
                    </p>
                  )}
                  {status === "mailto" && (
                    <p className="text-stone-600 dark:text-stone-400">{copy.mailto}</p>
                  )}
                  {status === "error" && (
                    <p className="flex items-center gap-2 text-red-600 dark:text-red-400">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      {copy.error}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
