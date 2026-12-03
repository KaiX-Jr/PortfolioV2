"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function QuoteSection({ onPlayClick }: { onPlayClick: () => void }) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const requestPending = useRef(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState(PORTFOLIO_COPY.contact.inquiryTypes[0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "draft">("idle");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const validateField = (field: string, value: string): string => {
    const trimmed = value.trim();
    if (field === "name") return trimmed ? "" : "Enter your name.";
    if (field === "email") {
      if (!trimmed) return "Enter your email address.";
      return EMAIL_RE.test(trimmed) ? "" : "Enter a valid email address.";
    }
    if (field === "subject") return trimmed ? "" : "Enter a subject.";
    if (field === "message") return trimmed ? "" : "Enter a message.";
    return "";
  };

  const handleBlur = (field: string, value: string) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (requestPending.current) return;
    onPlayClick();

    const nextErrors: Record<string, string> = {
      name: validateField("name", name),
      email: validateField("email", email),
      subject: validateField("subject", subject),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    const firstBad = (["name", "email", "subject", "message"] as const).find((k) => nextErrors[k]);
    if (firstBad) {
      setStatus("idle");
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    if (honey.trim()) return;

    requestPending.current = true;
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PORTFOLIO_BRAND.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          inquiryType,
          subject: subject.trim(),
          message: message.trim(),
          _subject: `[Portfolio] ${subject.trim()}`,
          _replyto: email.trim(),
          _template: "table",
          _captcha: "false",
        }),
        signal: AbortSignal.timeout(15000),
      });

      const result: unknown = await response.json();
      if (
        !response.ok ||
        !result ||
        typeof result !== "object" ||
        !("success" in result) ||
        (result.success !== true && result.success !== "true")
      ) {
        setStatus("error");
        return;
      }

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      requestPending.current = false;
    }
  };

  const handleCopyEmail = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(PORTFOLIO_BRAND.email);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error");
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_BRAND.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(message.trim())}`;

  return (
    <section className="sec quote" id="contact" aria-labelledby="contact-title">
      <div className="container quote-grid">
        <div className="quote-copy">
          <span className="chip inv" data-reveal="">
            {PORTFOLIO_COPY.contact.eyebrow}
          </span>
          <h2 id="contact-title" className="mis" data-reveal="">
            {PORTFOLIO_COPY.contact.headingBefore} <em>{PORTFOLIO_COPY.contact.headingAccent}</em>
          </h2>
          <p className="lede" data-reveal="">
            {PORTFOLIO_COPY.contact.sub}
          </p>

          <ul className="perks" id="perks" data-reveal="">
            {PORTFOLIO_COPY.contact.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>

          <div className="estimate contact-box" data-reveal="">
            <span className="lbl">Direct channel</span>
            <p className="contact-mail">{PORTFOLIO_BRAND.email}</p>
            <div className="contact-box-actions">
              <a
                className="btn small"
                href={mailtoHref}
                onClick={() => {
                  onPlayClick();
                  if (!requestPending.current) setStatus("draft");
                }}
              >
                <span>Open email app</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <button type="button" className="btn small" onClick={handleCopyEmail}>
                <span>{copyState === "copied" ? "Email copied." : "Copy email address"}</span>
                {copyState === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              </button>
            </div>
            {copyState === "error" && (
              <p className="est-note" role="status">
                Couldn&apos;t copy. You can select {PORTFOLIO_BRAND.email} above.
              </p>
            )}
          </div>
        </div>

        <form
          ref={formRef}
          className="qform"
          id="contactForm"
          action={`https://formsubmit.co/${PORTFOLIO_BRAND.email}`}
          method="post"
          noValidate
          data-reveal=""
          aria-label="Tell me what you're working on"
          onSubmit={handleSubmit}
        >
          <div className={`field${errors.name ? " bad" : ""}`}>
            <label htmlFor="cName">Your name</label>
            <input
              id="cName"
              name="name"
              autoComplete="name"
              maxLength={120}
              required
              value={name}
              aria-invalid={errors.name ? "true" : "false"}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                if (status === "sent" || status === "draft") setStatus("idle");
              }}
              onBlur={() => handleBlur("name", name)}
            />
            <span className="err" data-err="name" role="alert">
              {errors.name || ""}
            </span>
          </div>

          <div className={`field${errors.email ? " bad" : ""}`}>
            <label htmlFor="cEmail">Your email</label>
            <input
              id="cEmail"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              required
              value={email}
              aria-invalid={errors.email ? "true" : "false"}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                if (status === "sent" || status === "draft") setStatus("idle");
              }}
              onBlur={() => handleBlur("email", email)}
            />
            <span className="err" data-err="email" role="alert">
              {errors.email || ""}
            </span>
          </div>

          <div className="field">
            <label htmlFor="cType">
              Inquiry type <i>(optional)</i>
            </label>
            <select
              id="cType"
              name="inquiryType"
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
            >
              {PORTFOLIO_COPY.contact.inquiryTypes.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className={`field${errors.subject ? " bad" : ""}`}>
            <label htmlFor="cSubject">Subject</label>
            <input
              id="cSubject"
              name="subject"
              maxLength={200}
              required
              value={subject}
              aria-invalid={errors.subject ? "true" : "false"}
              onChange={(e) => {
                setSubject(e.target.value);
                if (errors.subject) setErrors((p) => ({ ...p, subject: "" }));
                if (status === "sent" || status === "draft") setStatus("idle");
              }}
              onBlur={() => handleBlur("subject", subject)}
            />
            <span className="err" data-err="subject" role="alert">
              {errors.subject || ""}
            </span>
          </div>

          <div className={`field wide${errors.message ? " bad" : ""}`}>
            <label htmlFor="cMessage">Your message</label>
            <textarea
              id="cMessage"
              name="message"
              rows={4}
              maxLength={5000}
              required
              placeholder="Tell me what you're working on"
              value={message}
              aria-invalid={errors.message ? "true" : "false"}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((p) => ({ ...p, message: "" }));
                if (status === "sent" || status === "draft") setStatus("idle");
              }}
              onBlur={() => handleBlur("message", message)}
            />
            <span className="err" data-err="message" role="alert">
              {errors.message || ""}
            </span>
          </div>

          <div hidden>
            <label>
              Leave this field empty
              <input
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
              />
            </label>
          </div>

          <button className="btn solid wide" type="submit" disabled={status === "sending"}>
            <span>
              {status === "sending" ? "Sending…" : status === "error" ? "Try again" : "Send message"}
            </span>
            <Send size={16} aria-hidden="true" />
          </button>

          <p
            className={`form-ok${status === "error" ? " form-err-box" : ""}`}
            id="contactStatus"
            role="status"
            hidden={status === "idle"}
          >
            {status === "sending" && "Sending your message…"}
            {status === "sent" && "Message sent."}
            {status === "error" && "Something went wrong. Try again or use your email app."}
            {status === "draft" && "Your email app can open a draft. Send it there to complete your message."}
          </p>
        </form>
      </div>
    </section>
  );
}
