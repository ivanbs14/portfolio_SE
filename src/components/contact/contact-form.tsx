"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { FiChevronDown, FiLoader, FiMail, FiSend } from "react-icons/fi";
import { verifyContactCaptcha } from "@/lib/contact-captcha";
import { contactLimits, validateContactForm, type ContactField } from "@/lib/contact-form";
import type { Locale } from "@/lib/locales";
import { sendContactMessage } from "@/lib/web3forms";
import type { ContactFormMessages } from "@/messages/contact";

type ContactFormProps = ContactFormMessages & { locale: Locale };
type SubmitState = "idle" | "sending" | "success" | "error" | "localHostError";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

const fieldClassName =
  "w-full rounded-2xl border border-white/10 bg-[#191e23] px-4 py-3 " +
  "text-white placeholder:text-white/55 transition-colors " +
  "focus:border-[#a3f66e] focus:outline-none focus:ring-1 focus:ring-[#a3f66e]";

export function ContactForm({
  locale,
  subjects,
  labels: text,
  errors,
  captcha,
}: ContactFormProps) {
  const formId = useId();
  const captchaContainer = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  const [state, setState] = useState<SubmitState>("idle");
  const [invalid, setInvalid] = useState<ContactField[]>([]);
  const sending = state === "sending";

  function fieldProps(field: ContactField) {
    const hasError = invalid.includes(field);
    return {
      id: `${formId}-${field}`,
      name: field,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? `${formId}-${field}-error` : undefined,
      onChange: () => {
        if (hasError) setInvalid((fields) => fields.filter((item) => item !== field));
        if (state === "success") setState("idle");
      },
    };
  }

  function fieldError(field: ContactField) {
    return invalid.includes(field) && (
      <span id={`${formId}-${field}-error`} className="mt-1.5 block text-sm text-red-300">
        {errors[field]}
      </span>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const { values, invalid: invalidFields } = validateContactForm(data, subjects);
    setInvalid(invalidFields);
    setState("idle");

    if (invalidFields.length > 0) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }

    const container = captchaContainer.current;
    if (!accessKey || data.has("botcheck") || !container) {
      setState("error");
      return;
    }

    if (["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) {
      setState("localHostError");
      return;
    }

    submitting.current = true;
    setState("sending");

    try {
      const token = await verifyContactCaptcha(container, locale);
      if (!form.isConnected) return;
      if (!token || !(await sendContactMessage(values, accessKey, token))) {
        setState("error");
        return;
      }

      form.reset();
      setState("success");
    } catch {
      setState("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      aria-labelledby={`${formId}-heading`}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-col rounded-[28px] border border-white/10
        bg-linear-to-br from-[#1a1e22] to-[#101316] p-5 sm:p-7"
    >
      <h2 id={`${formId}-heading`} className="mb-6 flex items-center gap-3 text-xl font-semibold text-white sm:text-2xl">
        <FiMail
          aria-hidden="true"
          className="size-7 shrink-0 text-[#a3f66e]"
        />
        {text.title}
      </h2>

      <fieldset disabled={sending} className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr]">
        <div>
          <label className="sr-only" htmlFor={`${formId}-name`}>{text.name}</label>
          <input
            {...fieldProps("name")}
            className={fieldClassName}
            autoComplete="name"
            placeholder={text.name}
            maxLength={contactLimits.name.max}
            required
          />
          {fieldError("name")}
        </div>

        <div>
          <label className="sr-only" htmlFor={`${formId}-email`}>{text.email}</label>
          <input
            {...fieldProps("email")}
            className={fieldClassName}
            type="email"
            autoComplete="email"
            placeholder={text.email}
            required
          />
          {fieldError("email")}
        </div>

        <div className="sm:col-span-2">
          <label className="sr-only" htmlFor={`${formId}-subject`}>{text.subject}</label>

          <div className="relative">
            <select
              {...fieldProps("subject")}
              className={`${fieldClassName} appearance-none pr-11 scheme-dark
                invalid:text-white/55`}
              defaultValue=""
              required
            >
              <option value="" disabled>
                {text.subject}
              </option>

              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>

            <FiChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4
                size-5 -translate-y-1/2 text-white/75"
            />
          </div>
          {fieldError("subject")}
        </div>

        <div className="sm:col-span-2 sm:flex sm:flex-col">
          <label className="sr-only" htmlFor={`${formId}-message`}>{text.message}</label>
          <textarea
            {...fieldProps("message")}
            className={`${fieldClassName} block resize-y sm:flex-1`}
            placeholder={`${text.message}…`}
            rows={4}
            maxLength={contactLimits.message.max}
            required
          />
          {fieldError("message")}
        </div>
      </fieldset>

      <input type="checkbox" name="botcheck" tabIndex={-1} hidden autoComplete="off" />
      <div ref={captchaContainer} />

      <button
        type="submit"
        disabled={sending}
        className="mt-6 flex w-full cursor-pointer items-center justify-center
          gap-3 rounded-2xl bg-[#a3f66e] px-4 py-3.5 text-lg font-semibold
          text-[#11170f] transition-colors hover:bg-[#b8ff8b]
          focus-visible:outline-2 focus-visible:outline-offset-4
          focus-visible:outline-[#a3f66e] disabled:cursor-wait"
      >
        {sending ? (
          <FiLoader aria-hidden="true" className="size-5 motion-safe:animate-spin" />
        ) : (
          <FiSend aria-hidden="true" className="size-5" />
        )}
        {sending ? text.sending : text.submit}
      </button>

      <div role="status" aria-live="polite" aria-atomic="true">
        {sending && <span className="sr-only">{text.sending}</span>}
        {state === "success" && <p className="mt-2 text-center text-sm text-[#a3f66e]">{text.success}</p>}
        {(state === "error" || state === "localHostError") && (
          <p className="mt-2 text-center text-sm text-red-300">{text[state]}</p>
        )}
      </div>

      {accessKey && (
        <div className="mt-3 text-center text-xs leading-relaxed text-white/55">
          <p>{captcha.notice}</p>
          <div className="flex flex-wrap justify-center gap-x-2 sm:gap-x-4">
            <a className="whitespace-nowrap py-1 underline underline-offset-2" href="https://www.hcaptcha.com/privacy">
              {captcha.privacy}
            </a>
            <a className="whitespace-nowrap py-1 underline underline-offset-2" href="https://www.hcaptcha.com/terms">
              {captcha.terms}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
