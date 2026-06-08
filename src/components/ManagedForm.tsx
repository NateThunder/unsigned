"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { encodeForm } from "@/lib/forms";
import styles from "./site.module.css";

type FormKind =
  | "artist-application"
  | "access-enquiry"
  | "partnership-enquiry"
  | "contact"
  | "newsletter";

const messages: Record<FormKind, string> = {
  "artist-application":
    "Your application has been received. We will contact artists when there is a suitable next step.",
  "access-enquiry":
    "Thanks. We have received your ACCESS Programme enquiry and will be in touch.",
  "partnership-enquiry":
    "Thanks. Your partnership enquiry is now with the Unsigned Pathway team.",
  contact: "Thanks. Your message has been sent.",
  newsletter: "You are on the list. Watch your inbox for future opportunities and sessions.",
};

export function ManagedForm({
  kind,
  defaultPathway = "",
}: {
  kind: FormKind;
  defaultPathway?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = event.currentTarget;
    const data = new FormData(form);
    const values: Record<string, FormDataEntryValue> = {};
    data.forEach((value, key) => {
      values[key] = value;
    });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(values),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className={styles.formSuccess} role="status" tabIndex={-1}>
        <span>Received</span>
        <h2>Thank you.</h2>
        <p>{messages[kind]}</p>
      </div>
    );
  }

  const compact = kind === "newsletter";

  return (
    <form
      className={`${styles.form} ${compact ? styles.compactForm : ""}`}
      name={kind}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value={kind} />
      <p className={styles.honeypot}>
        <label>
          Do not fill this out: <input name="bot-field" />
        </label>
      </p>

      {kind === "artist-application" && (
        <>
          <FormField label="Your name" name="contact-name" required />
          <FormField label="Artist or group name" name="artist-name" required />
          <FormField label="Email address" name="email" type="email" required />
          <SelectField
            label="Age bracket"
            name="age-bracket"
            options={["16-17", "18-24", "25-34", "35+"]}
          />
          <FormField label="Town or city" name="location" required />
          <SelectField
            label="Artist format"
            name="artist-format"
            options={["Solo artist", "Duo", "Band or group", "DJ", "Producer", "Collective"]}
          />
          <FormField label="Genre or sound" name="genre" required />
          <TextAreaField
            label="Tell us about yourself and your music"
            name="introduction"
            hint="Plain language is welcome. Around 100-200 words is enough."
          />
          <TextAreaField
            label="What would you like to develop next?"
            name="goals"
          />
          <FormField
            label="Music or performance links"
            name="media-links"
            hint="Add one or more Spotify, SoundCloud, YouTube, Drive or public social links."
            required
          />
          <SelectField
            label="Pathway interest"
            name="pathway-interest"
            defaultValue={defaultPathway}
            options={["sessions", "hub", "festival", "mentoring", "not-sure"]}
            labels={{
              sessions: "UP: Sessions",
              hub: "UP: Hub",
              festival: "UP: Festival",
              mentoring: "UP: Mentoring",
              "not-sure": "I am not sure yet",
            }}
          />
          <Consent />
        </>
      )}

      {kind === "access-enquiry" && (
        <>
          <FormField label="Your name" name="contact-name" required />
          <FormField label="Work email" name="email" type="email" required />
          <FormField label="School or organisation" name="organisation" required />
          <FormField label="Location" name="location" required />
          <FormField label="Approximate group size" name="group-size" />
          <TextAreaField
            label="What would you like the programme to achieve?"
            name="objectives"
          />
          <FormField label="Preferred timeframe" name="timeframe" />
          <Consent />
        </>
      )}

      {kind === "partnership-enquiry" && (
        <>
          <FormField label="Your name" name="contact-name" required />
          <FormField label="Work email" name="email" type="email" required />
          <FormField label="Organisation" name="organisation" required />
          <SelectField
            label="Partnership type"
            name="partner-type"
            options={["School or youth setting", "Venue or festival", "Community organisation", "Funder or sponsor", "Music industry", "Other"]}
          />
          <FormField label="Location" name="location" required />
          <FormField label="Proposed timeframe" name="timeframe" />
          <TextAreaField
            label="How would you like to work together?"
            name="message"
          />
          <Consent />
        </>
      )}

      {kind === "contact" && (
        <>
          <FormField label="Your name" name="contact-name" required />
          <FormField label="Email address" name="email" type="email" required />
          <SelectField
            label="Reason for contacting us"
            name="enquiry-type"
            options={["Artist opportunity", "ACCESS Programme", "Partnership", "Press or media", "General question"]}
          />
          <TextAreaField label="Message" name="message" />
          <Consent />
        </>
      )}

      {kind === "newsletter" && (
        <>
          <FormField
            label="Email address"
            name="email"
            type="email"
            placeholder="Email address"
            required
          />
          <label className={styles.inlineConsent}>
            <input type="checkbox" name="marketing-consent" value="yes" required />
            <span>
              I want email updates and understand I can unsubscribe at any time.
            </span>
          </label>
        </>
      )}

      {state === "error" && (
        <p className={styles.formError} role="alert">
          Something went wrong. Please try again or email{" "}
          <a href="mailto:hello@unsignedpathway.com">hello@unsignedpathway.com</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"}>
        {state === "sending"
          ? "Sending..."
          : compact
            ? "Sign up"
            : kind === "artist-application"
              ? "Send application"
              : "Send enquiry"}
      </button>
    </form>
  );
}

function FormField({
  label,
  name,
  type = "text",
  hint,
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  hint?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  return (
    <label className={styles.field}>
      <span>{label}{required ? " *" : ""}</span>
      {hint && <small id={hintId}>{hint}</small>}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        aria-describedby={hintId}
      />
    </label>
  );
}

function TextAreaField({
  label,
  name,
  hint,
}: {
  label: string;
  name: string;
  hint?: string;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  return (
    <label className={`${styles.field} ${styles.fullField}`}>
      <span>{label} *</span>
      {hint && <small id={hintId}>{hint}</small>}
      <textarea name={name} rows={5} required aria-describedby={hintId} />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  labels = {},
  defaultValue = "",
}: {
  label: string;
  name: string;
  options: string[];
  labels?: Record<string, string>;
  defaultValue?: string;
}) {
  return (
    <label className={styles.field}>
      <span>{label} *</span>
      <select name={name} required defaultValue={defaultValue}>
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {labels[option] || option}
          </option>
        ))}
      </select>
    </label>
  );
}

function Consent() {
  return (
    <label className={`${styles.inlineConsent} ${styles.fullField}`}>
      <input type="checkbox" name="privacy-consent" value="yes" required />
      <span>
        I have read the <Link href="/privacy">privacy notice</Link> and agree
        that Unsigned Pathway may use this information to respond to my
        submission. *
      </span>
    </label>
  );
}
