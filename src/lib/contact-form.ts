export const contactLimits = {
  name: { min: 2, max: 100 },
  message: { min: 10, max: 3000 },
} as const;

export type ContactValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactField = keyof ContactValues;

const emailAddress = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export function validateContactForm(data: FormData, subjects: readonly string[]) {
  function read(field: ContactField) {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  }

  const values: ContactValues = {
    name: read("name"),
    email: read("email"),
    subject: read("subject"),
    message: read("message"),
  };
  const invalid: ContactField[] = [];

  if (values.name.length < contactLimits.name.min || values.name.length > contactLimits.name.max) {
    invalid.push("name");
  }
  if (values.email.length > 254 || !emailAddress.test(values.email)) {
    invalid.push("email");
  }
  if (!subjects.includes(values.subject)) {
    invalid.push("subject");
  }
  if (values.message.length < contactLimits.message.min || values.message.length > contactLimits.message.max) {
    invalid.push("message");
  }

  return { values, invalid };
}
