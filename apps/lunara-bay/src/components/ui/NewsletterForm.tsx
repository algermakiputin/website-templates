"use client";

import { useState, useId } from "react";
import { ArrowRight } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailId = useId();
  const errorId = useId();

  function validate(value: string) {
    if (!value.trim()) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
    return "";
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate(email);
    if (err) { setError(err); return; }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-start gap-3 bg-[#28C978]/15 border border-[#28C978]/30 rounded-xl px-4 py-4">
        <ArrowRight size={18} className="text-[#28C978] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="text-white font-semibold text-sm">You&apos;re on the list.</p>
          <p className="text-white/60 text-xs mt-0.5">
            This is a UI demo — connect an email provider to deliver real newsletters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 w-full">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={emailId} className="text-white/80 text-sm font-medium">
          Email address
        </label>
        <div className="flex gap-2">
          <input
            id={emailId}
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="you@example.com"
            aria-describedby={error ? errorId : undefined}
            aria-invalid={!!error}
            className="flex-1 bg-white/15 border border-white/25 focus:border-[#28C978] focus:ring-1 focus:ring-[#28C978] rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 text-sm outline-none transition-all duration-150"
            required
          />
          <button
            type="submit"
            className="bg-[#28C978] hover:bg-[#1fa862] text-[#17212B] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors duration-200 whitespace-nowrap"
          >
            Subscribe
          </button>
        </div>
        {error && (
          <p id={errorId} role="alert" className="text-red-400 text-xs">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
