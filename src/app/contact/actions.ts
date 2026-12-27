"use server";

import {
  type ContactErrors,
  type ContactValues,
  emptyContact,
  readContact,
  validateContact,
} from "@/lib/contact-form";
import { siteConfig } from "@/lib/site";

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
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  const delivered = await deliver(values);
  return delivered
    ? { status: "sent", values: emptyContact, errors: {} }
    : { status: "failed", values, errors: {} };
}

/** Emails the enquiry to the team through Resend (https://resend.com). */
async function deliver(values: ContactValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  if (!apiKey || !from) {
    console.error(
      "Contact form: RESEND_API_KEY and CONTACT_FROM_EMAIL must be set. The message was not sent.",
    );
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
