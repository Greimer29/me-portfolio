"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setStatus("idle"), 2600);
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex min-h-[50px] items-center rounded-full border-2 border-night px-6 py-3 font-extrabold text-night transition hover:-translate-y-0.5 hover:bg-night hover:text-gold"
      >
        {status === "copied" ? "Correo copiado" : "Copiar correo"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? "Correo copiado al portapapeles"
          : status === "error"
            ? "No se pudo copiar el correo"
            : ""}
      </span>
    </span>
  );
}