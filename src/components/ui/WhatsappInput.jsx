import { useState } from "react";
import { getWhatsappError, normalizeWhatsappNumber, sanitizeWhatsappInput } from "../../lib/phone";
import { cn } from "../../lib/utils";
import { Input } from "./Input";

export function WhatsappInput({ value, onChange, showError = false }) {
  const [touched, setTouched] = useState(false);
  const error = (touched && value) || showError ? getWhatsappError(value) : "";

  function handleChange(event) {
    const input = event.target;
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    const next = sanitizeWhatsappInput(raw);

    onChange(next);

    // Pertahankan posisi kursor walau karakter dibuang (mis. mengetik tanda "-" di tengah nomor).
    if (next !== raw) {
      const nextCaret = sanitizeWhatsappInput(raw.slice(0, caret)).length;
      requestAnimationFrame(() => input.setSelectionRange(nextCaret, nextCaret));
    }
  }

  return (
    <div className="space-y-1">
      <Input
        type="tel"
        inputMode="numeric"
        autoComplete="off"
        aria-label="Nomor WhatsApp"
        aria-invalid={Boolean(error)}
        placeholder="Nomor WhatsApp, contoh 089955554444"
        className={cn(error && "border-rose-400 focus:border-rose-500 focus:ring-rose-100")}
        value={value}
        onChange={handleChange}
        onBlur={() => {
          setTouched(true);
          if (value) onChange(normalizeWhatsappNumber(value));
        }}
      />
      {error && (
        <p role="alert" className="text-xs text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
