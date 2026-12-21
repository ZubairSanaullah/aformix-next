'use client';

import React, { useState, type FormEvent } from 'react';
import { Mail, CheckCircle, ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState('');

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Something went wrong. Please try again.');
      }
      setIsSubmitted(true);
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="reveal section-padding relative w-full overflow-hidden" aria-labelledby="newsletter-heading">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Signature Folio Navy Plate Card */}
        <div className="relative rounded-3xl p-8 sm:p-14 lg:p-16 overflow-hidden shadow-2xl bg-[#11134D] border border-[#11134D]/30 text-[#F4F1EA]">
          {/* Architectural Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none bg-[size:28px_28px] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
            aria-hidden="true"
          />

          {/* Ambient Subtle Teal Glow */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#009FA8]/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center max-w-2xl mx-auto">
            {/* Mail Icon Badge */}
            <div className="w-14 h-14 rounded-2xl bg-[#009FA8]/15 border border-[#009FA8]/30 flex items-center justify-center text-[#009FA8] mx-auto mb-6 shadow-sm">
              <Mail size={26} />
            </div>

            {/* Eyebrow */}
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#009FA8] mb-3 inline-block">
              EDITORIAL DISPATCH
            </span>

            {/* Heading */}
            <h2
              id="newsletter-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F1EA] mb-4 font-outfit"
            >
              Get Engineering &amp; Product Insights
            </h2>

            {/* Subline */}
            <p className="text-[#A5A8C7] text-base sm:text-lg leading-relaxed mb-8">
              Straightforward perspectives on architecture, software systems, and product engineering.
              Delivered periodically, zero noise.
            </p>

            {/* Form */}
            <form onSubmit={handleSubscribe} className="max-w-lg mx-auto mb-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="flex-1 bg-[#0B0C38] border border-white/20 text-[#F4F1EA] placeholder-[#A5A8C7]/60 rounded-xl px-5 py-4 text-sm sm:text-base focus:border-[#009FA8] focus:ring-1 focus:ring-[#009FA8] outline-none transition-all shadow-inner"
                />
                <button
                  type="submit"
                  disabled={isLoading || isSubmitted}
                  aria-live="polite"
                  className={`inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase transition-all whitespace-nowrap cursor-pointer shadow-md ${
                    isSubmitted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C]'
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle size={18} />
                      <span>Check your inbox</span>
                    </>
                  ) : isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#11134D] border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-300 mt-3">{error}</p>
              )}
              <p className="text-xs text-[#A5A8C7]/75 mt-3">
                We value your time and attention. Unsubscribe with a single click anytime.
              </p>
            </form>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 text-left">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="text-2xl mb-2" aria-hidden="true">📐</div>
                <div className="font-bold text-sm text-[#F4F1EA] mb-1">Architectural Blueprints</div>
                <div className="text-xs text-[#A5A8C7] leading-relaxed">
                  Real patterns and codebase designs from active systems and production builds.
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="text-2xl mb-2" aria-hidden="true">⚡</div>
                <div className="font-bold text-sm text-[#F4F1EA] mb-1">No Fluff or Spam</div>
                <div className="text-xs text-[#A5A8C7] leading-relaxed">
                  High-signal writeups on SaaS, engineering tradeoffs, and lessons learned.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
