"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Номын QR-ийн (токентой) холбоосыг хуулна */
export default function ShareButton({ url, label = "Хуулах" }: { url: string; title?: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // http (secure бус) орчинд clipboard API байхгүй — хуучин аргаар хуулна
      const ta = Object.assign(document.createElement("textarea"), { value: url });
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    }
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
    >
      {copied ? <Check size={15} className="text-green-600" /> : <Copy size={15} />}
      {copied ? "Хуулагдлаа" : label}
    </button>
  );
}
