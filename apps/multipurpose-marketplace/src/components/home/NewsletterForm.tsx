"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="bg-white border border-[#E5E5E2] rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3">
        <Mail size={16} className="text-[#EF233C]" />
        <h3 className="text-sm font-bold text-[#1A1A1A]">Get the newsletter</h3>
      </div>
      <p className="text-xs text-[#686868] mb-3">
        New arrivals, exclusive deals, and helpful guides for your home.
      </p>
      {submitted ? (
        <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-md p-3">
          <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-800 font-medium leading-relaxed">
            Demo signup complete. Connect an email provider to collect real subscribers.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="newsletter-email" className="block text-xs font-semibold text-[#1A1A1A] mb-1">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-describedby={error ? "newsletter-error" : undefined}
            aria-invalid={!!error}
            className="w-full border border-[#E5E5E2] rounded-md px-3 py-2 text-sm text-[#1A1A1A] placeholder:text-[#686868] focus:outline-none focus:border-[#EF233C] focus:ring-1 focus:ring-[#EF233C] mb-1.5"
          />
          {error && (
            <p id="newsletter-error" role="alert" className="text-xs text-[#EF233C] mb-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-[#EF233C] text-white text-xs font-bold py-2.5 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-1"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
