export const serviceOptions = (services: { name: string }[]) => [
  ...services.map((service) => service.name),
  "Not sure yet",
];

export type ContactValues = {
  name: string;
  email: string;
  service: string;
  message: string;
  website: string;
  budget: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  service: "",
  message: "",
  website: "",
  budget: "",
};

export const contactLimits: Record<keyof ContactValues, number> = {
  name: 100,
  email: 254,
  service: 60,
  message: 5000,
  website: 300,
  budget: 100,
};

const keys = Object.keys(emptyContact) as (keyof ContactValues)[];

export function readContact(formData: FormData): ContactValues {
  const values = { ...emptyContact };
  for (const key of keys) {
    const raw = formData.get(key);
    if (typeof raw === "string") values[key] = raw.trim();
  }
  return values;
}

/** What the "free audit" forms pass along: /contact?website=…&service=… */
export function contactFromParams(
  params: URLSearchParams,
  services: string[],
): ContactValues {
  const website = (params.get("website") ?? "")
    .trim()
    .slice(0, contactLimits.website);
  const service = params.get("service") ?? "";
  const isApp = /(apps\.apple|play\.google)\.com/i.test(website);
  return {
    ...emptyContact,
    website,
    service: services.includes(service) ? service : "",
    message: website
      ? `I’d like a free audit of my ${isApp ? "app" : "website"}.`
      : "",
  };
}

/** Runs in the browser for instant feedback and again on the server. */
export function validateContact(
  values: ContactValues,
  services: string[],
): ContactErrors {
  const errors: ContactErrors = {};
  for (const key of keys) {
    if (values[key].length > contactLimits[key]) {
      errors[key] = `Please keep this under ${contactLimits[key]} characters.`;
    }
  }
  if (!values.name) errors.name = "Please tell us your name.";
  if (!values.email) {
    errors.email = "Please enter your work email.";
  } else if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email)) {
    errors.email = "That email doesn’t look right. Try name@company.com.";
  }
  if (!values.service) {
    errors.service = "Please choose a service, or “Not sure yet”.";
  } else if (!services.includes(values.service)) {
    errors.service = "Please choose one of the listed services.";
  }
  return errors;
}
