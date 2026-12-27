"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  type FormEvent,
  type ReactNode,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { type ContactState, sendContact } from "@/app/contact/actions";
import { ArrowRight, CheckIcon } from "@/components/landing/icons";
import {
  type ContactErrors,
  type ContactValues,
  contactFromParams,
  contactLimits,
  emptyContact,
  readContact,
  serviceOptions,
  validateContact,
} from "@/lib/contact-form";
import { siteConfig } from "@/lib/site";

/** Picks up what the visitor already typed in a "free audit" form. */
export function PrefilledContactForm() {
  const params = useSearchParams();
  return (
    <ContactForm key={params.toString()} initial={contactFromParams(params)} />
  );
}

export function ContactForm({
  initial = emptyContact,
}: {
  initial?: ContactValues;
}) {
  const [round, setRound] = useState(0);
  // A new key starts a fresh form after a message has been sent.
  return (
    <FormCard
      key={round}
      initial={round === 0 ? initial : emptyContact}
      onReset={() => setRound((n) => n + 1)}
    />
  );
}

function FormCard({
  initial,
  onReset,
}: {
  initial: ContactValues;
  onReset: () => void;
}) {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContact,
    { status: "idle", values: initial, errors: {} },
  );
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  const [extras, setExtras] = useState(initial.website !== "");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const errors = clientErrors ?? state.errors;

  // Coming from an audit form: go straight to the first empty field.
  useEffect(() => {
    if (!initial.website) return;
    const field = formRef.current?.querySelector<HTMLElement>('[name="name"]');
    if (!field) return;
    field.focus({ preventScroll: true });
    // On phones the form starts below the fold.
    if (field.getBoundingClientRect().bottom > window.innerHeight * 0.7) {
      field.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [initial.website]);

  useEffect(() => {
    if (state.status === "sent" || state.status === "failed") {
      statusRef.current?.focus();
    }
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }
    const found = validateContact(readContact(new FormData(event.currentTarget)));
    const first = Object.keys(found)[0];
    if (!first) {
      setClientErrors(null);
      return;
    }
    event.preventDefault();
    setClientErrors(found);
    formRef.current
      ?.querySelector<HTMLElement>(
        `[name="${(["name", "email", "service"] as const).find((key) => found[key]) ?? first}"]`,
      )
      ?.focus();
  }

  function clearError(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as keyof ContactValues;
    if (errors[name]) setClientErrors({ ...errors, [name]: undefined });
  }

  function field(name: keyof ContactValues) {
    return {
      id: `contact-${name}`,
      name,
      maxLength: contactLimits[name],
      defaultValue: state.values[name],
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  if (state.status === "sent") {
    return (
      <div className="cf cf-sent" ref={statusRef} tabIndex={-1} role="status">
        <span className="cf-sent-icon">
          <CheckIcon width={22} height={22} />
        </span>
        <h2>Message sent</h2>
        <p>
          Thanks for reaching out. A senior strategist will reply within one
          working day.
        </p>
        <button type="button" className="cf-again" onClick={onReset}>
          Send another message
        </button>
      </div>
    );
  }

  const { maxLength: _unused, ...serviceField } = field("service");
  void _unused;

  return (
    <form
      ref={formRef}
      className="cf"
      action={action}
      onSubmit={handleSubmit}
      onInput={clearError}
      noValidate
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title">Send us a message</h2>

      <div className="cf-row">
        <Field name="name" label="Your name" error={errors.name}>
          <input
            {...field("name")}
            type="text"
            autoComplete="name"
            placeholder="Sam Taylor"
            required
          />
        </Field>
        <Field name="email" label="Work email" error={errors.email}>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            placeholder="sam@yourproduct.com"
            required
          />
        </Field>
      </div>

      <Field
        name="service"
        label="What do you need help with?"
        error={errors.service}
      >
        {/* React resets a select to its first render, so remount it instead. */}
        <select key={state.values.service} {...serviceField} required>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>

      <Field
        name="message"
        label="Anything else?"
        hint="(optional)"
        error={errors.message}
      >
        <textarea
          {...field("message")}
          placeholder="Tell us about your product and goals…"
        />
      </Field>

      <button
        type="button"
        className="cf-extras-btn"
        aria-expanded={extras}
        aria-controls="contact-extras"
        onClick={() => setExtras((open) => !open)}
      >
        <Image
          src="/images/icons/plus.svg"
          alt=""
          width={18}
          height={18}
          unoptimized
        />
        <span>
          <b>Add your website and budget</b> · optional, helps us prepare
        </span>
      </button>
      <div id="contact-extras" className="cf-row" hidden={!extras}>
        <Field name="website" label="Website" error={errors.website}>
          <input
            {...field("website")}
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourproduct.com"
          />
        </Field>
        <Field name="budget" label="Monthly budget" error={errors.budget}>
          <input
            {...field("budget")}
            type="text"
            placeholder="Any currency"
          />
        </Field>
      </div>

      <div className="cf-trap" aria-hidden="true">
        <label htmlFor="contact-fax">Leave this empty</label>
        <input
          id="contact-fax"
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.status === "failed" && !pending && (
        <div className="cf-failed" ref={statusRef} tabIndex={-1} role="alert">
          Your message was not sent. Please try again, or email us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </div>
      )}

      <button type="submit" className="cf-submit" aria-disabled={pending}>
        {pending ? (
          "Sending…"
        ) : (
          <>
            Send message <ArrowRight width={18} height={18} />
          </>
        )}
      </button>
      <p className="cf-note">
        Takes about a minute. We reply within one working day and never share
        your details.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: keyof ContactValues;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="cf-field">
      <label htmlFor={`contact-${name}`}>
        {label} {hint && <span>{hint}</span>}
      </label>
      {children}
      {error && (
        <p className="cf-error" id={`contact-${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
