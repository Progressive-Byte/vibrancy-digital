"use client";

import { useFormFields } from "@payloadcms/ui";

/** Opens an email to the person who sent the message. */
export function ReplyButton() {
  const email = useFormFields(([fields]) => fields.email?.value) as string;
  const service = useFormFields(([fields]) => fields.service?.value) as string;
  if (!email) return null;
  const subject = `Your message to Vibrancy Digital${service ? `: ${service}` : ""}`;
  return (
    <a
      className="vd-reply"
      href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}`}
    >
      Reply by email
    </a>
  );
}
