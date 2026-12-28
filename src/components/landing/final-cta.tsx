import type { ReactNode } from "react";
import { getCopy } from "@/lib/cms";
import { CtaPanel } from "./cta-panel";

/** The "free audit" panel at the end of a page. */
export async function FinalCta({
  placeholder,
  error,
  ...props
}: {
  label: string;
  title: string;
  highlight: string;
  body: string;
  button: string;
  note: string;
  /** Other wording for the address field, with a wider form. */
  placeholder?: string;
  error?: string;
  /** Preselects this service in the contact form. */
  service?: string;
  /** Rendered under the panel. */
  children?: ReactNode;
}) {
  const { cta, faces } = await getCopy("shared");
  return (
    <CtaPanel
      {...props}
      fine={cta.fine}
      faces={faces.items}
      fieldLabel={placeholder ?? cta.fieldLabel}
      placeholder={placeholder ?? cta.placeholder}
      error={error ?? cta.error}
      wide={placeholder !== undefined}
    />
  );
}
