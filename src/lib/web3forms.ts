import type { ContactValues } from "./contact-form";

export async function sendContactMessage(
  { name, email, subject, message }: ContactValues,
  accessKey: string,
  captchaToken: string,
) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      replyto: email,
      subject,
      message,
      from_name: "Ivan Barbosa Portfolio",
      botcheck: false,
      "h-captcha-response": captchaToken,
    }),
    redirect: "error",
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) return false;

  const result: unknown = await response.json();
  return typeof result === "object" && result !== null &&
    "success" in result && result.success === true;
}
