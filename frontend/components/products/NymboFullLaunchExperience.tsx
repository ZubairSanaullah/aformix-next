'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Users,
  ShieldCheck,
  Smartphone,
  ExternalLink,
  X,
  Maximize2,
  AlertCircle,
  Clock,
  Layers,
} from 'lucide-react';

interface NymboFullLaunchExperienceProps {
  onExitPreview: () => void;
}

export default function NymboFullLaunchExperience({
  onExitPreview,
}: NymboFullLaunchExperienceProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative w-full">
      {/* Development Preview Banner */}
      <aside
        className="nymbo-dev-banner"
        role="status"
        aria-label="Development preview indicator"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-bold text-amber-300">DEV PREVIEW ACTIVE:</span>
          <span className="hidden sm:inline text-white/80">
            Full Launch Experience (Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">Ctrl+Alt+N</kbd> to toggle)
          </span>
        </div>
        <button
          type="button"
          onClick={onExitPreview}
          className="px-3 py-1 rounded bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/40 text-xs font-mono font-bold transition-colors cursor-pointer"
        >
          Exit Preview
        </button>
      </aside>

      {/* Main Container */}
      <div className="pt-10 sm:pt-12">
        {/* Top Back Link */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 mb-8">
          <Link href="/products" className="product-back-link group">
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Products</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="relative max-w-6xl mx-auto px-6 md:px-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="nymbo-parent-endorsement">
                  An Aformix Product
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-bold bg-[#3C5B4E]/15 text-[#3C5B4E] dark:text-[#F7F3E8] border border-[#3C5B4E]/30 uppercase tracking-wider">
                  Android Experience
                </span>
              </div>

              {/* Product Brand Logo */}
              <div className="mb-6 sm:mb-8">
                <div
                  data-cursor-hidden="true"
                  data-product-logo="true"
                  className="product-logo relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/10 dark:ring-white/15 bg-gradient-to-br from-white/10 to-transparent cursor-default"
                >
                  <Image
                    src="/products/nymbo.png"
                    alt="NYMBO logo"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover rounded-3xl pointer-events-none"
                    priority
                  />
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-[1.08] text-[#171613] dark:text-[#F7F3E8]">
                Your household, in sync.
              </h1>

              <p className="text-base sm:text-xl font-medium leading-relaxed text-[#171613]/85 dark:text-[#F7F3E8]/85 mb-8 max-w-xl">
                NYMBO brings together recurring bills, renewals, important dates, shared tasks, and household coordination into one calm, dependable domestic record.
              </p>

              {/* Verified Feature Bullets */}
              <div className="space-y-3 mb-8">
                {[
                  'Recurring commitments & renewals visible well before due dates',
                  'Calm household coordination without noisy group chats',
                  'Structured domestic routines from pending to resolved',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#3C5B4E]/15 text-[#3C5B4E] dark:text-[#F7F3E8] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={13} />
                    </div>
                    <span className="text-sm font-medium text-[#171613]/90 dark:text-[#F7F3E8]/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Reserved Download Area (Non-functional design placeholder) */}
              <div className="p-5 rounded-2xl border-2 border-dashed border-[#B5654A]/40 bg-[#B5654A]/5 max-w-lg mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle size={16} className="text-[#B5654A]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#B5654A]">
                    Development Distribution Placeholder
                  </span>
                </div>
                <p className="text-xs text-[#171613]/70 dark:text-[#F7F3E8]/70 leading-relaxed mb-4">
                  The verified APK download action will be activated on public launch day (28 October 2026) upon final signed build approval.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-bold bg-[#171613]/10 dark:bg-white/10 text-[#171613]/40 dark:text-white/40 cursor-not-allowed border border-transparent"
                  >
                    <Smartphone size={14} />
                    <span>Download APK (Unreleased)</span>
                  </button>
                  <span className="text-[11px] font-mono text-[#171613]/60 dark:text-[#F7F3E8]/60">
                    Android 10+ · arm64-v8a
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/15 bg-[#171613] p-3">
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black/40">
                  <Image
                    src="/products/Elia-1.png"
                    alt="Elia — Everyday Household Harmony concept illustration"
                    fill
                    sizes="(max-width: 640px) 90vw, 380px"
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#3C5B4E] text-[#F7F3E8] font-bold">
                      Concept Artwork
                    </span>
                    <p className="text-xs font-bold text-white mt-1.5">
                      Elia — Everyday Household Harmony
                    </p>
                  </div>
                </div>

                <div className="mt-3 px-2 flex items-center justify-between text-xs text-white/70">
                  <span className="font-mono text-[11px]">Brand Concept Illustration</span>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-1 font-mono text-[#F7F3E8] hover:text-[#B5654A] transition-colors cursor-pointer text-[11px] font-bold"
                  >
                    <Maximize2 size={12} />
                    <span>Enlarge</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reserved Area for Genuine Android UI Screenshots */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 mb-20">
          <div className="p-8 sm:p-10 rounded-3xl border-2 border-dashed border-[#3C5B4E]/30 bg-[#3C5B4E]/5 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#3C5B4E]/15 text-[#3C5B4E] dark:text-[#F7F3E8] mb-4">
              <Layers size={22} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black mb-2 text-[#171613] dark:text-[#F7F3E8]">
              Reserved Area: Genuine Android Application Screenshots
            </h2>
            <p className="text-sm text-[#171613]/70 dark:text-[#F7F3E8]/70 max-w-xl mx-auto leading-relaxed mb-6">
              In accordance with project safety standards, authentic Android app UI screens will be integrated here upon mobile release sign-off. Concept art is never presented as app screenshots.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold px-3 py-1.5 rounded-full bg-[#171613]/10 dark:bg-white/10 text-[#171613]/70 dark:text-[#F7F3E8]/70">
              <Clock size={13} />
              <span>Asset hand-off scheduled before public release (28 Oct 2026)</span>
            </div>
          </div>
        </section>

        {/* Detailed Verified Capabilities */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 mb-20" aria-labelledby="verified-capabilities-heading">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#B5654A] mb-2 block">
              Core Architecture
            </span>
            <h2 id="verified-capabilities-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-[#171613] dark:text-[#F7F3E8]">
              Verified Product Capabilities
            </h2>
            <p className="text-sm sm:text-base text-[#171613]/75 dark:text-[#F7F3E8]/75 mt-3 leading-relaxed">
              Every feature is built around the authentic commitments that keep a household functioning smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="nymbo-card flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#4A2E4F]/10 text-[#4A2E4F] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                  Recurring Commitments & Renewals
                </h3>
                <p className="text-sm text-[#171613]/75 dark:text-[#F7F3E8]/75 leading-relaxed">
                  Keep recurring bills, utility cycles, insurance renewals, and subscription agreements organized with proactive domestic visibility.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 text-[11px] font-mono text-[#3C5B4E] dark:text-[#F7F3E8]/70 font-bold uppercase">
                Proactive Accountability
              </div>
            </div>

            <div className="nymbo-card flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                  <Users size={22} />
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                  Household Coordination
                </h3>
                <p className="text-sm text-[#171613]/75 dark:text-[#F7F3E8]/75 leading-relaxed">
                  Shared clarity across household members on who is handling what, eliminating reminder fatigue and fragmented domestic group chats.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 text-[11px] font-mono text-[#3C5B4E] dark:text-[#F7F3E8]/70 font-bold uppercase">
                Calm Shared Clarity
              </div>
            </div>

            <div className="nymbo-card flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#B5654A]/10 text-[#B5654A] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                  <Calendar size={22} />
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                  Important Dates & Routines
                </h3>
                <p className="text-sm text-[#171613]/75 dark:text-[#F7F3E8]/75 leading-relaxed">
                  Scheduled tracking for home maintenance visits, renewal milestones, and recurring domestic routines from pending to completed.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 text-[11px] font-mono text-[#3C5B4E] dark:text-[#F7F3E8]/70 font-bold uppercase">
                Structured Milestones
              </div>
            </div>
          </div>
        </section>

        {/* Release Specifications & Support Section */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 mb-20">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#171613] text-[#F7F3E8] border border-white/15">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B5654A] font-bold mb-3">
                  <ShieldCheck size={16} />
                  <span>Release Information & Specifications</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mb-4">
                  Android Build 1.0.0-beta
                </h3>
                <ul className="space-y-2.5 text-sm text-[#F7F3E8]/80 font-mono">
                  <li>• Platform: Android 10.0+ (API Level 29+)</li>
                  <li>• Architecture: arm64-v8a</li>
                  <li>• Private Beta: Monday, 26 October 2026</li>
                  <li>• Public Release: Wednesday, 28 October 2026</li>
                  <li>• Distribution: Approved APK & Google Play (planned)</li>
                </ul>
              </div>

              <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/15 pt-6 md:pt-0 md:pl-8">
                <div>
                  <h4 className="text-base font-bold mb-2">Legal & Support Coverage</h4>
                  <p className="text-xs text-[#F7F3E8]/70 leading-relaxed mb-4">
                    Product documentation, privacy standards, and engineering contact:
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-mono font-bold">
                    <Link href="/privacy-policy" className="text-[#F7F3E8] hover:text-[#B5654A] underline flex items-center gap-1">
                      <span>Privacy Policy</span>
                      <ExternalLink size={11} />
                    </Link>
                    <Link href="/terms-of-service" className="text-[#F7F3E8] hover:text-[#B5654A] underline flex items-center gap-1">
                      <span>Terms of Service</span>
                      <ExternalLink size={11} />
                    </Link>
                    <a href="mailto:hello@aformix.com" className="text-[#F7F3E8] hover:text-[#B5654A] underline flex items-center gap-1">
                      <span>Support: hello@aformix.com</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 text-xs text-[#F7F3E8]/50 font-mono">
                  Engineered and published by Aformix. All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full max-h-[92vh] flex flex-col items-center bg-[#171613] border border-white/20 rounded-3xl p-4 sm:p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B5654A] font-bold">
                NYMBO · Concept Artwork
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black/40">
              <Image
                src="/products/Elia-1.png"
                alt="Elia — NYMBO Concept Artwork"
                fill
                sizes="(max-width: 640px) 90vw, 480px"
                className="object-cover"
                priority
              />
            </div>
            <p className="text-xs font-bold text-white mt-3 text-center">
              Elia — Everyday Household Harmony
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
