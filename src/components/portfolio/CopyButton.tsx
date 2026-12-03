"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ text, label, success, failure }: {
  text: string;
  label: string;
  success: string;
  failure: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    setStatus("idle");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="copy-control">
      <button className="button secondary" type="button" onClick={copy}>
        {label}{status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
      <p className="copy-status" role="status">{status === "copied" ? success : status === "error" ? failure : ""}</p>
    </div>
  );
}
