"use client";

import { ArrowUpRight, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { email } from "@/lib/portfolio";
import { CopyButton } from "./CopyButton";

const fields = [
  { name: "name", label: "Your name", max: 120, autoComplete: "name", missing: "Enter your name." },
  { name: "email", label: "Your email", max: 254, autoComplete: "email", missing: "Enter your email address." },
  { name: "subject", label: "Subject", max: 200, autoComplete: undefined, missing: "Enter a subject." },
  { name: "message", label: "Your message", max: 5000, autoComplete: undefined, missing: "Enter a message." },
] as const;
type Field = typeof fields[number];
type FieldName = Field["name"];
type Errors = Partial<Record<FieldName, string>>;
type Control = HTMLInputElement | HTMLTextAreaElement;

function validate(field: Field, control: Control) {
  if (!control.value.trim()) return field.missing;
  if (control.validity.typeMismatch) return "Enter a valid email address.";
  return undefined;
}

export function PortfolioContact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "draft">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const requestPending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  function validateField(field: Field, control: Control) {
    setErrors((current) => ({ ...current, [field.name]: validate(field, control) }));
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestPending.current) return;
    const form = event.currentTarget;
    const nextErrors: Errors = {};
    let firstInvalid: Control | undefined;
    for (const field of fields) {
      const control = form.elements.namedItem(field.name) as Control;
      const error = validate(field, control);
      if (!error) continue;
      nextErrors[field.name] = error;
      firstInvalid ??= control;
    }
    setErrors(nextErrors);
    if (firstInvalid) {
      setStatus("idle");
      firstInvalid.focus();
      return;
    }

    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
    if (values._honey) return;
    requestPending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          _subject: `[Portfolio] ${values.subject}`,
          _replyto: values.email,
          _template: "table",
          _captcha: "false",
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("success" in result)
        || (result.success !== true && result.success !== "true")) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      requestPending.current = false;
    }
  }

  return (
    <section className="section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap">
        <div className="section-index mono"><span>INDEX / 06</span><span>Contact &amp; collaboration</span></div>
        <div className="grid contact-layout">
          <div className="editorial-copy">
            <h2 id="contact-title">Have something<br />worth building?<br /><em>Let&apos;s talk.</em></h2>
            <p>Opportunities, interesting projects, open-source collaborations or just a good technical conversation.</p>
            <div className="contact-alternatives">
              <a className="button secondary" href={`mailto:${email}`} onClick={(event) => {
                const data = formRef.current && new FormData(formRef.current);
                if (data) {
                  const subject = encodeURIComponent(String(data.get("subject") ?? ""));
                  const body = encodeURIComponent(String(data.get("message") ?? ""));
                  event.currentTarget.href = `mailto:${email}?subject=${subject}&body=${body}`;
                }
                if (!requestPending.current) setStatus("draft");
              }}>Open email app <ArrowUpRight size={17} aria-hidden="true" /></a>
              <CopyButton text={email} label="Copy email address" success="Email copied." failure="Couldn’t copy. You can select the address below." />
              <p className="contact-address mono">{email}</p>
            </div>
          </div>
          <form className="contact-form" action={`https://formsubmit.co/${email}`} method="post" onSubmit={sendMessage}
            ref={(form) => {
              formRef.current = form;
              if (form) form.noValidate = true;
            }}>
            <fieldset disabled={status === "sending"}>
              <legend>Tell me what you&apos;re working on.</legend>
              <div className="form-grid">
                {fields.map((field) => {
                  const id = `contact-${field.name}`;
                  const props = {
                    id,
                    name: field.name,
                    maxLength: field.max,
                    required: true,
                    "aria-invalid": !!errors[field.name],
                    "aria-describedby": errors[field.name] ? `${id}-error` : undefined,
                    onBlur: (event: React.FocusEvent<Control>) => validateField(field, event.currentTarget),
                    onChange: (event: React.ChangeEvent<Control>) => {
                      if (errors[field.name]) validateField(field, event.currentTarget);
                      if (status === "sent" || status === "draft") setStatus("idle");
                    },
                  };
                  return (
                    <div className={field.name === "name" || field.name === "email" ? "" : "full"} key={field.name}>
                      <label htmlFor={id}>{field.label}</label>
                      {field.name === "message"
                        ? <textarea {...props} rows={5} />
                        : <input {...props} type={field.name === "email" ? "email" : "text"} autoComplete={field.autoComplete} />}
                      <p className="field-error" id={`${id}-error`} aria-live="polite">{errors[field.name]}</p>
                    </div>
                  );
                })}
                <div hidden><label>Leave this field empty <input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
              </div>
              <button className="button primary" type="submit">
                {status === "sending" ? "Sending…" : status === "error" ? "Try again" : "Send message"} <Send size={17} aria-hidden="true" />
              </button>
            </fieldset>
            <p className="form-status" role="status">
              {status === "sending" && "Sending your message…"}
              {status === "sent" && "Message sent."}
              {status === "error" && "Something went wrong. Try again or use your email app."}
              {status === "draft" && "Your email app can open a draft. Send it there to complete your message."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
