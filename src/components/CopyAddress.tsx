"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { ui } from "@/content";

export function CopyAddress({ address }: { address: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <button type="button" className="button ghost" onClick={() => navigator.clipboard?.writeText(address).then(() => setDone(true), () => {})}>
      {done ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{done ? ui.copied : ui.copy}</span>
    </button>
  );
}
