"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import {
  CONTACT_EMAIL,
  CONTACT_FORM_ENDPOINT,
  WEB3FORMS_ACCESS_KEY,
} from "@/data/site";
import { mainPackages, maintenancePlans } from "@/data/pricing";

export const serviceOptions = [
  "Poslovni sajtovi",
  "Online prodavnice",
  "Web aplikacije",
  "Održavanje",
  "Nisam siguran/na",
];

const intentOptions = [
  "Da, definitivno",
  "Verovatno da",
  "Samo bih da pogledam",
  "Nisam siguran/na",
];

const channelOptions = ["Mejl", "Viber"] as const;

type Fields = {
  company: string;
  email: string;
  service: string;
  pkg: string;
  description: string;
  timeline: string;
  budget: string;
  intent: string;
  channel: string;
  phone: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = {
  company: "",
  email: "",
  service: "",
  pkg: "",
  description: "",
  timeline: "",
  budget: "",
  intent: "",
  channel: "Mejl",
  phone: "",
};

/** Paketi iz cenovnika koji odgovaraju izabranoj usluzi. */
function packageOptionsFor(service: string): string[] {
  if (!service) return [];
  if (service === "Održavanje") return maintenancePlans.map((p) => p.name);
  // za online prodavnice i aplikacije nema paketa u cenovniku
  if (service === "Web aplikacije" || service === "Online prodavnice") return [];
  return mainPackages.map((p) => p.name);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s/-]{6,20}$/;

function validateStep1(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.company.trim()) errors.company = "Unesite naziv firme.";
  if (!fields.email.trim()) {
    errors.email = "Unesite e-mail adresu.";
  } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Unesite ispravnu e-mail adresu, npr. ime@firma.rs.";
  }
  if (fields.phone.trim() && !PHONE_PATTERN.test(fields.phone.trim()))
    errors.phone = "Unesite ispravan broj telefona, npr. +381 60 123 4567.";
  if (!serviceOptions.includes(fields.service))
    errors.service = "Izaberite vrstu usluge.";
  if (fields.description.trim().length < 10)
    errors.description = "Opišite projekat u bar nekoliko reči.";
  return errors;
}

function validateStep2(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.channel === "Viber") {
    if (!fields.phone.trim()) {
      errors.phone = "Unesite broj telefona za Viber.";
    } else if (!PHONE_PATTERN.test(fields.phone.trim())) {
      errors.phone = "Unesite ispravan broj telefona, npr. +381 60 123 4567.";
    }
  }
  return errors;
}

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 w-full rounded-2xl border border-white/15 bg-background px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent-light";
const errorInputClass = "border-red-400";

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [sentChannel, setSentChannel] = useState("Mejl");
  // skriveno polje protiv spam botova (Web3Forms ga odbacuje ako je popunjeno)
  const [botcheck, setBotcheck] = useState(false);

  const update = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const focusFirstError = (found: Errors) => {
    const firstKey = Object.keys(found)[0];
    if (firstKey) document.getElementById(`contact-${firstKey}`)?.focus();
  };

  const goToStep2 = () => {
    const found = validateStep1(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }
    setStep(2);
    requestAnimationFrame(() =>
      document.getElementById("contact-timeline")?.focus(),
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step === 1) {
      goToStep2();
      return;
    }

    const step1Errors = validateStep1(fields);
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      setStep(1);
      requestAnimationFrame(() => focusFirstError(step1Errors));
      return;
    }
    const step2Errors = validateStep2(fields);
    setErrors(step2Errors);
    if (Object.keys(step2Errors).length > 0) {
      focusFirstError(step2Errors);
      return;
    }

    setStatus("sending");
    setServerMessage("");
    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Novi upit: ${fields.service} – ${fields.company.trim()}`,
          from_name: "dbrl-digital.com",
          // Web3Forms odbacuje upit kao spam ako polje uopšte postoji
          // (i "false" se računa kao popunjeno), zato ga šaljemo samo ako ga je bot čekirao.
          ...(botcheck ? { botcheck: true } : {}),
          "Naziv firme": fields.company.trim(),
          email: fields.email.trim(),
          "Vrsta usluge": fields.service,
          Paket: fields.pkg || "—",
          "Opis projekta": fields.description.trim(),
          "Okvirni rok": fields.timeline.trim() || "—",
          "Okvirni budžet": fields.budget.trim() || "—",
          Namera: fields.intent || "—",
          "Ponudu poslati na": fields.channel,
          Telefon: fields.phone.trim() || "—",
        }),
      });

      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = await response.json();
      } catch {
        // odgovor nije JSON
      }

      // Uspeh tek kada servis potvrdi prijem upita.
      if (response.ok && data?.success === true) {
        setSentChannel(fields.channel);
        setStatus("success");
        setFields(emptyFields);
        window.dataLayer?.push({
          event: "generate_lead",
          service: fields.service,
          intent: fields.intent || "nije navedeno",
          channel: fields.channel,
        });
        return;
      }

      setServerMessage(
        typeof data?.message === "string" && !data.message.includes("access")
          ? data.message
          : "",
      );
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-white/10 bg-surface p-8 text-center"
      >
        <p className="font-heading text-2xl font-bold">
          Hvala, vaš upit je poslat.
        </p>
        <p className="mt-2 text-white/60">
          {sentChannel === "Viber"
            ? "Javićemo vam se na Viber sa predlogom i ponudom."
            : "Javićemo vam se na mejl koji ste ostavili."}
        </p>
      </div>
    );
  }

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="mt-2 text-sm text-red-400">
        {errors[key]}
      </p>
    ) : null;

  const aria = (key: keyof Fields) => ({
    id: `contact-${key}`,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  });

  const required = <span className="text-accent-light">*</span>;
  const optional = <span className="text-white/40">(opciono)</span>;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-surface p-6 text-left sm:p-8"
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
      />
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-light">
          Korak {step} od 2
        </p>
        <div className="flex gap-2" aria-hidden>
          <span className="h-1.5 w-10 rounded-full bg-accent-light" />
          <span
            className={clsx(
              "h-1.5 w-10 rounded-full transition-colors",
              step === 2 ? "bg-accent-light" : "bg-white/15",
            )}
          />
        </div>
      </div>

      {step === 1 && (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className="text-sm font-medium">
              Naziv firme {required}
            </label>
            <input
              {...aria("company")}
              name="company"
              type="text"
              autoComplete="organization"
              required
              value={fields.company}
              onChange={(e) => update("company", e.target.value)}
              className={clsx(inputClass, errors.company && errorInputClass)}
            />
            {fieldError("company")}
          </div>

          <div>
            <label htmlFor="contact-email" className="text-sm font-medium">
              E-mail {required}
            </label>
            <input
              {...aria("email")}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={fields.email}
              onChange={(e) => update("email", e.target.value)}
              className={clsx(inputClass, errors.email && errorInputClass)}
            />
            {fieldError("email")}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-phone" className="text-sm font-medium">
              Broj telefona {optional}
            </label>
            <input
              {...aria("phone")}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+381 60 123 4567"
              value={fields.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={clsx(inputClass, errors.phone && errorInputClass)}
            />
            {fieldError("phone")}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-service" className="text-sm font-medium">
              Vrsta usluge {required}
            </label>
            <select
              {...aria("service")}
              name="service"
              required
              value={fields.service}
              onChange={(e) => {
                update("service", e.target.value);
                update("pkg", "");
              }}
              className={clsx(inputClass, errors.service && errorInputClass)}
            >
              <option value="" disabled>
                Izaberite uslugu
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldError("service")}
          </div>

          {packageOptionsFor(fields.service).length > 0 && (
            <div className="sm:col-span-2">
              <label htmlFor="contact-pkg" className="text-sm font-medium">
                Paket koji vas zanima {optional}
              </label>
              <select
                id="contact-pkg"
                name="pkg"
                value={fields.pkg}
                onChange={(e) => update("pkg", e.target.value)}
                className={inputClass}
              >
                <option value="">Izaberite paket</option>
                {packageOptionsFor(fields.service).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
                <option value="Nisam siguran/na">Nisam siguran/na</option>
              </select>
            </div>
          )}

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-description"
              className="text-sm font-medium"
            >
              Ukratko opišite projekat {required}
            </label>
            <textarea
              {...aria("description")}
              name="description"
              rows={5}
              required
              value={fields.description}
              onChange={(e) => update("description", e.target.value)}
              className={clsx(
                inputClass,
                "resize-y",
                errors.description && errorInputClass,
              )}
            />
            {fieldError("description")}
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-black transition-colors duration-300 hover:bg-accent hover:text-background"
            >
              Dalje ↗︎
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-timeline" className="text-sm font-medium">
              Okvirni rok {optional}
            </label>
            <input
              id="contact-timeline"
              name="timeline"
              type="text"
              placeholder="npr. za 2 meseca"
              value={fields.timeline}
              onChange={(e) => update("timeline", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-budget" className="text-sm font-medium">
              Okvirni budžet {optional}
            </label>
            <input
              id="contact-budget"
              name="budget"
              type="text"
              value={fields.budget}
              onChange={(e) => update("budget", e.target.value)}
              className={inputClass}
            />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium">
              Da li biste krenuli u izradu ako vam se ponuda svidi? {optional}
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {intentOptions.map((option) => (
                <label
                  key={option}
                  className={clsx(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors",
                    fields.intent === option
                      ? "border-accent-light bg-accent/20"
                      : "border-white/15 hover:border-white/30",
                  )}
                >
                  <input
                    type="radio"
                    name="intent"
                    value={option}
                    checked={fields.intent === option}
                    onChange={(e) => update("intent", e.target.value)}
                    className="accent-[var(--accent-light)]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium">
              Kako da vam pošaljemo ponudu?
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {channelOptions.map((option) => (
                <label
                  key={option}
                  className={clsx(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors",
                    fields.channel === option
                      ? "border-accent-light bg-accent/20"
                      : "border-white/15 hover:border-white/30",
                  )}
                >
                  <input
                    type="radio"
                    name="channel"
                    value={option}
                    checked={fields.channel === option}
                    onChange={(e) => update("channel", e.target.value)}
                    className="accent-[var(--accent-light)]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          {fields.channel === "Viber" && (
            <div className="sm:col-span-2">
              <label htmlFor="contact-phone" className="text-sm font-medium">
                Broj telefona za Viber {required}
              </label>
              <input
                {...aria("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+381 60 123 4567"
                value={fields.phone}
                onChange={(e) => update("phone", e.target.value)}
                className={clsx(inputClass, errors.phone && errorInputClass)}
              />
              {fieldError("phone")}
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm sm:col-span-2"
            >
              <p className="font-medium">Upit nije poslat. {serverMessage}</p>
              <p className="mt-1 text-white/60">
                Pokušajte ponovo ili nam pišite direktno na{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-white underline underline-offset-2 hover:text-accent-light"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:border-accent-light hover:text-accent-light"
            >
              ← Nazad
            </button>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-black transition-colors duration-300 hover:bg-accent hover:text-background disabled:opacity-60"
            >
              {status === "sending" ? "Slanje…" : "Pošaljite upit"}
            </button>
            <p className="w-full text-xs text-white/50">
              Slanjem upita potvrđujete da ste upoznati sa{" "}
              <a
                href="/politika-privatnosti/"
                target="_blank"
                className="underline underline-offset-2 hover:text-accent-light"
              >
                politikom privatnosti
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
