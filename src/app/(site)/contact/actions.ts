"use server";

import {
  type ContactErrors,
  type ContactValues,
  emptyContact,
  readContact,
  serviceOptions,
  validateContact,
} from "@/lib/contact-form";
import { cmsConfigured, getCms, getSite } from "@/lib/cms";

export type ContactState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values: ContactValues;
  errors: ContactErrors;
};

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: people never see this field, so only bots fill it in.
  if (formData.get("company_fax")) {
    return { status: "sent", values: emptyContact, errors: {} };
  }

  const values = readContact(formData);
  const { services } = await getSite();
  const errors = validateContact(values, serviceOptions(services));
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  // One of the two is enough: the team sees the message either way.
  const [saved, emailed] = await Promise.all([save(values), deliver(values)]);
  return saved || emailed
    ? { status: "sent", values: emptyContact, errors: {} }
    : { status: "failed", values, errors: {} };
}

/** Keeps the enquiry for the dashboard's inbox. */
async function save(values: ContactValues): Promise<boolean> {
  if (!cmsConfigured()) return false;
  try {
    const cms = await getCms();
    await cms.create({
      collection: "leads",
      data: { ...values, status: "new" },
    });
    return true;
  } catch (error) {
    console.error("Contact form: could not save the message.", error);
    return false;
  }
}

/** Emails the enquiry to the team through Resend (https://resend.com). */
async function deliver(values: ContactValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    if (!cmsConfigured()) {
      console.error(
        "Contact form: set up the database or Resend (see .env.example). The message was lost.",
      );
    }
    return false;
  }

  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Needs help with: ${values.service}`,
    `Website: ${values.website || "-"}`,
    `Budget: ${values.budget || "-"}`,
    "",
    values.message || "(no message)",
  ].join("\n");

  try {
    const to = process.env.CONTACT_TO_EMAIL || (await getSite()).contact.email;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: values.email,
        subject: `New enquiry: ${values.name.replace(/\s+/g, " ")} (${values.service})`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Contact form: Resend answered ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return false;
  }
}
