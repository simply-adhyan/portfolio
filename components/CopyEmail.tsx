"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
export default function CopyEmail({ email }: { email: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button className="btn" onClick={async () => { try { await navigator.clipboard.writeText(email); } catch {} setOk(true); setTimeout(() => setOk(false), 1500); }}>
      {ok ? <Check size={16} /> : <Copy size={16} />}<span className="font-mono text-sm" aria-live="polite">{ok ? "Copied" : email}</span>
    </button>
  );
}
