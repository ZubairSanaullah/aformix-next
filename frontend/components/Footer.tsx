'use client';

import React from "react";
import Link from "next/link";
import { FaLinkedin, FaInstagram, FaFacebookF, FaDiscord, FaTiktok, FaXTwitter, FaEnvelope } from "react-icons/fa6";
import Image from "next/image";
import { trackPostHogEvent, POSTHOG_EVENTS } from "@/lib/analytics/events";
import { openCookieConsent } from "@/lib/consent";

const socialLinks = [
  { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/company/aformix/" },
  { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/aformixtech/" },
  { name: "Facebook", icon: FaFacebookF, href: "https://www.facebook.com/groups/1307102654425341/" },
  { name: "Discord", icon: FaDiscord, href: "https://discord.com/channels/1510971122164699237/1510971123288899607" },
  { name: "TikTok", icon: FaTiktok, href: "https://www.tiktok.com/@aformixtech" },
  { name: "X", icon: FaXTwitter, href: "https://x.com/Aformixtech" },
  { name: "Email", icon: FaEnvelope, href: "mailto:hello@aformix.com" },
];

const Footer: React.FC = () => {
  return (
    <footer className="reveal pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-16 border-t border-[var(--color-border)] relative overflow-hidden w-full flex justify-center" style={{ backgroundColor: "var(--color-bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-10 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {/* Column 1: Logo & Company Info */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col items-start text-left w-full lg:pr-8">
            <div className="flex items-center gap-3 mb-2 sm:mb-4">
              <Image src="/images/logo.png" alt="Aformix company logo" className="w-8 sm:w-10 object-contain hover:scale-105 transition-all duration-300" width={35} height={35} />
              <h2 className="text-2xl font-bold tracking-wide text-[var(--color-text)]" id="footer-heading">Aformix</h2>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="col-span-1 flex flex-col items-start text-left">
            <h3 className="text-[var(--color-text)] font-black uppercase tracking-widest text-xs mb-3 sm:mb-6 lg:mb-8">Products</h3>
            <ul className="space-y-2.5 sm:space-y-4 text-left">
              {[
                { label: "All Products", href: "/products" },
                { label: "Aforden", href: "/products/aforden" },
                { label: "NYMBO", href: "/products/nymbo" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="footer-link text-[var(--color-text-muted)] hover:text-primary font-bold transition-all block text-sm sm:text-base">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Work with us */}
          <div className="col-span-1 flex flex-col items-start text-left">
            <h3 className="text-[var(--color-text)] font-black uppercase tracking-widest text-xs mb-3 sm:mb-6 lg:mb-8">Work with us</h3>
            <ul className="space-y-2.5 sm:space-y-4 text-left">
              {[
                { label: "Build", href: "/contact?plan=build" },
                { label: "Rebuild", href: "/contact?plan=rebuild" },
                { label: "Scale", href: "/contact?plan=scale" },
                { label: "All services", href: "/services" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="footer-link text-[var(--color-text-muted)] hover:text-primary font-bold transition-all block text-sm sm:text-base">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col items-start text-left">
            <h3 className="text-[var(--color-text)] font-black uppercase tracking-widest text-xs mb-3 sm:mb-6 lg:mb-8">Company</h3>
            <ul className="grid grid-cols-2 sm:flex sm:flex-col gap-x-6 gap-y-2.5 sm:gap-y-0 sm:space-y-4 w-full">
              {[
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "/blog", prefetch: false },
                { label: "Practice builds", href: "/portfolio" },
                { label: "Resources", href: "/resources" },
                { label: "Contact", href: "/contact" },
                { label: "Book a Meeting", href: "https://calendly.com/aformixtech/30min", target: "_blank", rel: "noopener noreferrer", isCalendly: true },
              ].map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("http") ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link text-[var(--color-text-muted)] hover:text-primary font-bold transition-all block text-sm sm:text-base"
                      onClick={() => {
                        if (item.isCalendly) {
                          trackPostHogEvent(POSTHOG_EVENTS.CALENDLY_CLICKED, {
                            location: "footer",
                            page: "/",
                          });
                        }
                      }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      prefetch={item.prefetch}
                      className="footer-link text-[var(--color-text-muted)] hover:text-primary font-bold transition-all block text-sm sm:text-base"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 sm:pt-12 border-t border-[var(--color-border)] flex flex-col items-center justify-center gap-6 sm:gap-8 text-[var(--color-text-muted)] font-bold text-xs text-center">
          {/* Social media icons - positioned above copyright & legal links, centered */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 relative flex-wrap">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                aria-label={`Visit Aformix on ${link.name}`}
                href={link.href}
                className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-primary transition-all duration-300 relative group border border-[var(--color-border)] rounded-full"
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                onClick={() => {
                  if (link.href.startsWith("mailto:")) {
                    trackPostHogEvent(POSTHOG_EVENTS.EMAIL_CLICKED, {
                      location: "footer",
                    });
                  } else {
                    trackPostHogEvent(POSTHOG_EVENTS.SOCIAL_LINK_CLICKED, {
                      platform: link.name,
                      location: "footer",
                    });
                  }
                }}
              >
                <link.icon size={16} className="sm:size-5 group-hover:text-primary group-hover:scale-110 transition-all duration-300" aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Copyright & Legal links - centered in the middle with equal spacing */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 md:gap-8 text-center">
            <p className="text-xs sm:text-sm tracking-wide">&copy; {new Date().getFullYear()} AFORMIX ALL RIGHTS RESERVED.</p>
            <Link href="/privacy-policy" prefetch={false} className="hover:text-[var(--color-text)] transition-colors text-xs sm:text-sm tracking-wide">PRIVACY POLICY</Link>
            <Link href="/terms-of-service" prefetch={false} className="hover:text-[var(--color-text)] transition-colors text-xs sm:text-sm tracking-wide">TERMS OF SERVICE</Link>
            <Link href="/nymbo/terms" prefetch={false} className="hover:text-[var(--color-text)] transition-colors text-xs sm:text-sm tracking-wide">NYMBO TERMS</Link>
            <Link href="/nymbo/refund-policy" prefetch={false} className="hover:text-[var(--color-text)] transition-colors text-xs sm:text-sm tracking-wide">NYMBO REFUND POLICY</Link>
            <button
              type="button"
              onClick={openCookieConsent}
              className="hover:text-[var(--color-text)] transition-colors text-xs sm:text-sm tracking-wide uppercase cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit"
            >
              Cookie settings
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
