import assert from "node:assert/strict";
import { test } from "node:test";
import { validateContactForm } from "../src/lib/contact-form.ts";
import { sendContactMessage } from "../src/lib/web3forms.ts";

const values = {
  name: "Ana Silva",
  email: "ana+portfolio@example.com",
  subject: "Parceria",
  message: "Gostaria de conversar sobre um projeto.",
};

function formData(fields) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

test("trims contact values and accepts the existing subject and boundary lengths", () => {
  const padded = Object.fromEntries(Object.entries(values).map(([field, value]) => [field, ` ${value} `]));
  assert.deepEqual(validateContactForm(formData(padded), [values.subject]), { values, invalid: [] });

  for (const [nameLength, messageLength] of [[2, 10], [100, 3000]]) {
    const data = formData({ ...values, name: "a".repeat(nameLength), message: "a".repeat(messageLength) });
    assert.deepEqual(validateContactForm(data, [values.subject]).invalid, []);
  }
});

test("flags blank and invalid fields, including subjects outside the available options", () => {
  assert.deepEqual(validateContactForm(new FormData(), [values.subject]).invalid, ["name", "email", "subject", "message"]);

  const data = formData({ name: "a".repeat(101), email: "bad email@domain.com", subject: "Unknown", message: "a".repeat(3001) });
  assert.deepEqual(validateContactForm(data, [values.subject]).invalid, ["name", "email", "subject", "message"]);

  data.set("name", " A ");
  data.set("message", " short ");
  data.set("email", "ana@example");
  data.set("subject", values.subject);
  assert.deepEqual(validateContactForm(data, [values.subject]).invalid, ["name", "email", "message"]);
});

test("sets the email headers and sends only the five body fields in order", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true }));

  assert.equal(await sendContactMessage({ ...values, to: "ignored@example.com" }, "mock-key", "mock-token"), true);
  assert.equal(fetch.mock.callCount(), 1);
  const [url, request] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.web3forms.com/submit");
  assert.equal(request.method, "POST");
  assert.equal(request.redirect, "error");
  assert.deepEqual(Object.entries(JSON.parse(request.body)), [
    ["access_key", "mock-key"],
    ["from_name", "Ivan Barbosa | Portfólio"],
    ["subject", "[Portfólio] Parceria - Ana Silva"],
    ["replyto", values.email],
    ["botcheck", false],
    ["h-captcha-response", "mock-token"],
    ["Nome", values.name],
    ["E-mail", values.email],
    ["Assunto", values.subject],
    ["Mensagem", values.message],
    ["Origem", "Portfólio profissional"],
  ]);

  await sendContactMessage({ ...values, name: "Ana\r\nSilva", subject: "Partnership" }, "mock-key", "mock-token");
  const [, englishRequest] = fetch.mock.calls[1].arguments;
  const englishPayload = JSON.parse(englishRequest.body);
  assert.equal(englishPayload.subject, "[Portfólio] Partnership - Ana Silva");
  assert.equal(englishPayload.Assunto, "Partnership");
});

test("requires confirmed API success and handles rate limits, outages and network errors", async (t) => {
  const send = () => sendContactMessage(values, "mock-key", "mock-token");
  const fetch = t.mock.method(globalThis, "fetch");
  for (const response of [
    Response.json({ success: false }),
    Response.json(null),
    Response.json({ success: "true" }),
    Response.json({ success: false }, { status: 429 }),
    new Response("Unavailable", { status: 503 }),
  ]) {
    fetch.mock.mockImplementationOnce(async () => response);
    assert.equal(await send(), false);
  }

  fetch.mock.mockImplementationOnce(async () => new Response("Invalid response"));
  await assert.rejects(send(), SyntaxError);
  fetch.mock.mockImplementationOnce(async () => { throw new TypeError("Failed to fetch"); });
  await assert.rejects(send(), TypeError);
});
