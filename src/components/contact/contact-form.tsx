"use client";

import { useId, type FormEvent } from "react";
import { FiChevronDown, FiMail, FiSend } from "react-icons/fi";

const defaultLabels = {
  title: "Envie uma mensagem",
  name: "Seu nome",
  email: "Seu e-mail",
  subject: "Assunto",
  message: "Sua mensagem",
  submit: "Enviar mensagem",
  hint: "Abre seu aplicativo de e-mail.",
};

type ContactFormProps = {
  recipient: string;
  subjects: readonly string[];
  labels?: Partial<typeof defaultLabels>;
};

const fieldClassName =
  "w-full rounded-2xl border border-white/10 bg-[#191e23] px-4 py-3 " +
  "text-white placeholder:text-white/55 transition-colors " +
  "focus:border-[#a3f66e] focus:outline-none focus:ring-1 focus:ring-[#a3f66e]";

export function ContactForm({
  recipient,
  subjects,
  labels,
}: ContactFormProps) {
  const text = { ...defaultLabels, ...labels };
  const headingId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `${text.name}: ${name}`,
      `${text.email}: ${email}`,
      "",
      message,
    ].join("\r\n");

    window.location.href =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      aria-labelledby={headingId}
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-col rounded-[28px] border border-white/10
        bg-linear-to-br from-[#1a1e22] to-[#101316] p-5 sm:p-7"
    >
      <h2 id={headingId} className="mb-6 flex items-center gap-3 text-xl font-semibold text-white sm:text-2xl">
        <FiMail
          aria-hidden="true"
          className="size-7 shrink-0 text-[#a3f66e]"
        />
        {text.title}
      </h2>

      <div className="grid flex-1 gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr]">
        <label>
          <span className="sr-only">{text.name}</span>
          <input
            className={fieldClassName}
            name="name"
            autoComplete="name"
            placeholder={text.name}
            maxLength={100}
            required
          />
        </label>

        <label>
          <span className="sr-only">{text.email}</span>
          <input
            className={fieldClassName}
            type="email"
            name="email"
            autoComplete="email"
            placeholder={text.email}
            required
          />
        </label>

        <label className="relative sm:col-span-2">
          <span className="sr-only">{text.subject}</span>

          <select
            className={`${fieldClassName} appearance-none pr-11 scheme-dark
              invalid:text-white/55`}
            name="subject"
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
        </label>

        <label className="sm:col-span-2">
          <span className="sr-only">{text.message}</span>
          <textarea
            className={`${fieldClassName} block resize-y sm:h-full`}
            name="message"
            placeholder={`${text.message}…`}
            rows={4}
            required
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 flex w-full cursor-pointer items-center justify-center
          gap-3 rounded-2xl bg-[#a3f66e] px-4 py-3.5 text-lg font-semibold
          text-[#11170f] transition-colors hover:bg-[#b8ff8b]
          focus-visible:outline-2 focus-visible:outline-offset-4
          focus-visible:outline-[#a3f66e]"
      >
        <FiSend aria-hidden="true" className="size-5" />
        {text.submit}
      </button>

      <p className="mt-2 text-center text-xs text-white/55">{text.hint}</p>
    </form>
  );
}
