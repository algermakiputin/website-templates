"use client";

import { useState, useId } from "react";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const uid = useId();
  const emailId = `email-${uid}`;
  const errorId = `error-${uid}`;

  const validate = (value: string): string => {
    if (!value.trim()) return "Email address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Please enter a valid email address.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setFormState("loading");

    // Simulate async — no real backend
    await new Promise((r) => setTimeout(r, 800));
    setFormState("success");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#121212] py-16 md:py-20"
    >
      <div className="max-w-[600px] mx-auto px-4 text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E43D3D] mb-3">
          Stay in the loop
        </p>
        <h2
          id="newsletter-heading"
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3"
        >
          The NORTH / LOOM edit, in your inbox
        </h2>
        <p className="text-[#9E9E9E] text-sm mb-8 leading-relaxed">
          New arrivals, journal stories, and seasonal edits — delivered
          occasionally, never too often.
        </p>

        {formState === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center gap-3"
          >
            <CheckCircle size={36} className="text-[#E43D3D]" />
            <p className="text-white font-semibold">Demo signup complete.</p>
            <p className="text-[#9E9E9E] text-sm max-w-sm">
              Connect an email provider (Mailchimp, Klaviyo, etc.) to collect
              real subscribers in production.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
              <div className="flex-1">
                <label htmlFor={emailId} className="sr-only">
                  Email address
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(validate(e.target.value));
                  }}
                  placeholder="your@email.com"
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={error ? "true" : "false"}
                  className={`w-full px-4 py-3.5 bg-[#1E1E1E] text-white text-sm placeholder-[#555] outline-none sm:rounded-l-sm border ${
                    error
                      ? "border-[#E43D3D]"
                      : "border-[#3C3C3C] focus:border-[#E43D3D]"
                  } transition-colors duration-150`}
                  disabled={formState === "loading"}
                />
              </div>
              <button
                type="submit"
                disabled={formState === "loading"}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E43D3D] text-white text-sm font-semibold tracking-wide hover:bg-[#CC3030] disabled:opacity-60 transition-colors duration-150 sm:rounded-r-sm rounded-sm sm:rounded-l-none"
              >
                {formState === "loading" ? (
                  "Signing up…"
                ) : (
                  <>
                    Subscribe
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>

            {error && (
              <p
                id={errorId}
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs text-[#E43D3D] justify-center"
              >
                <AlertCircle size={12} />
                {error}
              </p>
            )}
            <p className="mt-3 text-xs text-[#555]">
              No spam. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
