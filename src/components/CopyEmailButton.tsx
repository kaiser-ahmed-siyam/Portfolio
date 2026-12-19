"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

const email = "kaiser.ahmed@example.com";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return <button className="button button-secondary" type="button" onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy email"}</button>;
}
