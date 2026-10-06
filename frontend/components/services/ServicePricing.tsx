'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import type { ServicePricingPlan } from "@/types/service";
import Divider from "@/components/Divider";
import {
  convertAndFormatPriceString,
  getSelectedCurrency,
  setSelectedCurrency,
  CURRENCIES,
} from "@/utils/currency";

interface ServicePricingProps {
  pricingPlans?: ServicePricingPlan[];
}

const ServicePricing: React.FC<ServicePricingProps> = ({ pricingPlans }) => {
  const [currency, setCurrencyState] = useState<string>(getSelectedCurrency());

  useEffect(() => {
    setSelectedCurrency(currency);
  }, [currency]);

  if (!pricingPlans || pricingPlans.length === 0) return null;

  return (
    <section id="pricing" className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="pricing-heading">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl opacity-70 -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-3xl opacity-50 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-8 lg:px-24">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Pricing Packages
          </span>
          <h2 className="heading-2 mb-6" id="pricing-heading">
            Flexible solutions for <br />
            <span className="text-primary">every scale</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Choose the right plan to get the features and support you need.
          </p>

          <div className="mt-8 inline-flex items-center">
            <label className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mr-3">
              Currency:
            </label>
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrencyState(e.target.value)}
                className="appearance-none bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-2 pr-8 rounded-xl text-[var(--color-text)] focus:outline-none focus:border-primary/50 transition-colors cursor-pointer text-sm font-semibold"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--color-text-muted)]">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {pricingPlans.map((plan) => (
            <article
              key={plan.title}
              className={`relative flex flex-col rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
                plan.featured
                  ? "border-[#009FA8] shadow-xl hover:shadow-2xl"
                  : "border-[var(--color-border)] hover:border-[#009FA8]/50 hover:shadow-lg"
              }`}
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-[#009FA8] text-[#11134D] text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-sm whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-black tracking-wider text-[var(--color-text)] uppercase mb-3 mt-1">
                {plan.title}
              </h3>

              <div>
                <p className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--color-text)]">
                  {convertAndFormatPriceString(plan.price, currency)}
                </p>
                <p className="mt-3 text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed min-h-[48px]">
                  {plan.description}
                </p>
              </div>

              <div className="border-t border-[var(--color-border)] my-6" />

              <ul className="space-y-3.5 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <span className="text-sm text-[var(--color-text)] leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.link || `/pricing/${plan.id}`}
                className={
                  plan.featured
                    ? "btn-pricing-rebuild"
                    : "btn-service-secondary w-full text-center"
                }
              >
                <span>{plan.cta}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default ServicePricing;
