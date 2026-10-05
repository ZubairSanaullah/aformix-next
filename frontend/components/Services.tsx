'use client';

import React, { useRef, useState } from "react";
import Link from "next/link";
import { services } from "../constants";
import { homepageServiceSlugs, getServicePath } from "../constants/serviceNav";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Divider from "./Divider";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { engagementPaths } from "@/constants/pricingData";
import AnalyticsLink from "@/components/analytics/AnalyticsLink";

interface ServicesProps {
  ids?: number[];
  slugs?: string[];
  eyebrow?: string;
  heading?: string;
  subline?: string;
  showEngagementPaths?: boolean;
  headingLevel?: "h1" | "h2";
}

const Services: React.FC<ServicesProps> = ({
  ids,
  slugs,
  eyebrow = "Our Services",
  heading = "World-Class Solutions",
  subline = "From custom architectures to enterprise-scale systems, we deliver technology that empowers your business to scale effortlessly.",
  showEngagementPaths = false,
  headingLevel = "h2",
}) => {
  const HeadingTag = headingLevel;
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const draggedRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Only apply JS drag for mouse; let touch devices use native scrolling
    if (event.pointerType !== "mouse" || !sliderRef.current) return;
    isPointerDownRef.current = true;
    isDraggingRef.current = false;
    draggedRef.current = false;
    startXRef.current = event.clientX;
    startYRef.current = event.clientY;
    scrollLeftRef.current = sliderRef.current.scrollLeft;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !isPointerDownRef.current || !sliderRef.current) return;
    const deltaX = event.clientX - startXRef.current;
    const deltaY = event.clientY - startYRef.current;

    // Require an 8px movement threshold before engaging drag mode
    if (!isDraggingRef.current) {
      if (Math.hypot(deltaX, deltaY) > 8) {
        isDraggingRef.current = true;
        draggedRef.current = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture is not supported
        }
      }
    }

    if (isDraggingRef.current) {
      event.preventDefault();
      sliderRef.current.scrollLeft = scrollLeftRef.current - deltaX;
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (isDraggingRef.current) {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore
      }
    }
    isPointerDownRef.current = false;
    isDraggingRef.current = false;
    setIsDragging(false);

    // Keep draggedRef true briefly to suppress the trailing click event on drag release
    if (draggedRef.current) {
      setTimeout(() => {
        draggedRef.current = false;
      }, 80);
    }
  };

  const serviceImages: Record<number, string> = {
    1: '/img/services/1.png',
    2: '/img/services/2.png',
    3: '/img/services/3.jpg',
    4: '/img/services/4.png',
    5: '/img/services/5.png',
    6: '/img/services/6.png',
    7: '/img/services/7.png',
    8: '/img/services/8.png',

  };

  const displayedServices = ids
    ? services.filter((service) => ids.includes(service.id))
    : slugs
    ? services.filter((service) => slugs.includes(homepageServiceSlugs[service.id]))
    : services;

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const distance = sliderRef.current.clientWidth * 0.85;
    sliderRef.current.scrollBy({ left: direction === "left" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <section id="services" className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="services-heading">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[120px] -z-10"
      ></div>

      <div className="max-w-7xl mx-auto relative z-10 px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block">{eyebrow}</span>
          <HeadingTag
            id="services-heading"
            className="heading-2 mb-6"
          >
            {heading}
          </HeadingTag>
          <p className="text-[var(--color-text-muted)] text-lg max-w-2xl leading-relaxed">
            {subline}
          </p>
          <div className="flex items-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => scrollSlider("left")}
              className="slider-nav-btn"
              aria-label="Scroll services left"
            >
              <ArrowLeft
                aria-hidden="true"
                size={18}
              />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("right")}
              className="slider-nav-btn"
              aria-label="Scroll services right"
            >
              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="services-slider-wrapper">
          <div
            tabIndex={0}
            ref={sliderRef}
            role="region"
            aria-label="Aformix services carousel"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                scrollSlider("left");
              }

              if (event.key === "ArrowRight") {
                event.preventDefault();
                scrollSlider("right");
              }
            }}
            className={`services-slider-container ${isDragging ? "dragging" : ""}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {displayedServices.map((service) => {
              const slug = homepageServiceSlugs[service.id];
              return (
                <Link
                  key={service.id}
                  href={slug ? getServicePath(slug) : "/services"}
                  onClick={(e) => {
                    if (draggedRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                      return;
                    }
                    trackEvent("service_cta_click", {
                      service: service.title,
                      service_slug: slug,
                      location: "services",
                    });
                  }}
                  className="service-card min-w-[260px] w-[85vw] sm:min-w-[380px] max-w-[380px] h-[440px] sm:h-[520px] flex-shrink-0 group block cursor-pointer"
                  draggable={false}
                  onDragStart={(event) => event.preventDefault()}
                >
                  <div className="service-card-image-wrapper">
                    <Image
                      width={800}
                      height={1000}
                      src={serviceImages[service.id]}
                      alt={`${service.title} service illustration`}
                      className="service-card-image"
                      draggable={false}
                      onDragStart={(event) => event.preventDefault()}
                    />
                  </div>

                  <div className="service-card-bottom">
                    <span>{service.title}</span>
                  </div>

                  <div className="service-card-description-panel">
                    <p>{service.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {showEngagementPaths && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {engagementPaths.map((path) => (
              <AnalyticsLink
                key={path.id}
                href={path.href}
                eventName="cta_click"
                eventParams={{
                  button: path.cta,
                  location: "services_page",
                }}
                trackCta
                ctaName={path.cta}
                ctaLocation="services_page"
                className="btn-services-path"
              >
                <span>{path.cta}</span>
              </AnalyticsLink>
            ))}
          </div>
        )}
      </div>
      <Divider />
    </section>
  );
};

export default Services;
