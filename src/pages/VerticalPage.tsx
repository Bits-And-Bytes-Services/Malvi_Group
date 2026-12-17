import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Leaf,
  FileDown,
  Info,
} from "lucide-react";
import {
  SITE_META,
  VERTICALS,
  PORTFOLIO_ITEMS,
  type VerticalSlug,
} from "../data/siteData";
import ContactSection from "../components/ContactSection";

gsap.registerPlugin(ScrollTrigger);

interface VerticalPageProps {
  slug: VerticalSlug;
}

export default function VerticalPage({ slug }: VerticalPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const vertical = VERTICALS.find((v) => v.id === slug) ?? VERTICALS[0];
  const relatedProjects = PORTFOLIO_ITEMS.filter(
    (p) => p.verticalSlug === vertical.id,
  );
  const otherVerticals = VERTICALS.filter((v) => v.id !== vertical.id);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero cinematic image reveal
      gsap.fromTo(
        ".v-hero-image",
        {
          scale: 1.12,
        },
        {
          scale: 1,
          duration: 1.8,
          ease: "power2.out",
        },
      );

      // Hero content stagger animation
      gsap.from(".v-hero-item", {
        x: -100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".v-hero-item",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.utils.toArray<HTMLElement>(".v-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          {
            x: -100,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug]);

  return (
    <div ref={pageRef} className="bg-ivory text-forest pt-20">
      {/* 1. Split Architectural Hero (matching uploaded reference) */}

      <section className="relative min-h-[calc(100svh-80px)] bg-[#F4F0E8] overflow-hidden">
        {/* Background Architectural Image */}
        <div className="absolute inset-0">
          <img
            src={vertical.image}
            alt={vertical.imageAlt}
            className="w-full h-full object-cover object-center"
          />

          {/* Soft Overlay - Only for Text Readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(244,240,232,0.80) 0%, rgba(244,240,232,0.75) 25%, rgba(244,240,232,0.45) 40%, rgba(244,240,232,0.15) 55%, transparent 75%)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 min-h-[calc(100svh-80px)] flex items-center px-6 sm:px-10 lg:px-16 xl:px-20 py-16 sm:py-20">
          <div className="v-hero-stagger w-full max-w-[760px]">
            {/* Title */}
            <h1 className="v-reveal font-serif font-medium text-[clamp(3rem,6.5vw,6rem)] text-[#4D3624] leading-[1.05] tracking-[-0.035em]">
              {vertical.title}
            </h1>

            {/* Tagline */}
            <p className="v-reveal font-serif italic text-[clamp(1.7rem,3.2vw,2.8rem)] text-[#B9A078] mt-6 leading-[1.2] max-w-[720px]">
              {vertical.tagline}
            </p>

            {/* Description */}
            <p className="v-reveal font-sans text-base sm:text-lg lg:text-xl text-[#4D3624] mt-8 leading-[1.8] max-w-[680px]">
              {vertical.heroDescription}
            </p>

            {/* Original CTA Button */}
            <div className="v-reveal mt-10">
              <a
                href="#vertical-editorial-showcase"
                className="group inline-flex items-center gap-5 rounded-full bg-[#7A5638] text-[#FAF7F2] px-8 py-5 font-medium hover:bg-[#946B49] transition-all duration-300 shadow-md"
              >
                <span>{vertical.ctaLabel}</span>

                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Modern Architectural Magazine Showcase */}
      <section
        id="vertical-editorial-showcase"
        className="v-reveal bg-ivory py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* EDITORIAL HEADER */}
          <div className="mb-10 flex flex-col justify-between gap-8 border-b border-forest/20 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="mb-5 block font-sans text-[10px] uppercase tracking-[0.25em] text-champagne">
                Malavi Group / Our Verticals / {vertical.number}
              </span>

              <h2 className="v-reveal font-serif text-[42px] uppercase leading-[0.95] tracking-[-0.035em] text-forest sm:text-[58px] lg:text-[76px]">
                {vertical.title}
              </h2>
            </div>

            <div className="max-w-[330px] lg:pb-2">
              <div className="mb-4 h-px w-12 bg-champagne" />
              <p className="font-sans text-[12px] uppercase leading-[1.8] tracking-[0.09em] text-olive-deep">
                {vertical.heroDescription}
              </p>
            </div>
          </div>

          {/* MAIN FEATURE */}
          <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
            {/* LARGE IMAGE AREA */}
            <div className="relative min-h-[420px] overflow-hidden bg-forest/10 sm:min-h-[500px] lg:col-span-8 lg:min-h-[600px]">
              <img
                src={vertical.image}
                alt={vertical.imageAlt}
                className="motion-blur-media absolute inset-0 h-full w-full object-cover"
              />

              {/* IMAGE LABEL */}
              <div className="absolute left-5 top-5 z-10 flex items-center gap-3 sm:left-8 sm:top-8">
                <span className="h-px w-8 bg-white/80" />
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white">
                  Division {vertical.number}
                </span>
              </div>

              {/* BOTTOM IMAGE CAPTION */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-24 sm:px-8 sm:pb-8">
                <div className="flex flex-col gap-5">
                  {/* IMAGE TITLE */}
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.2em] text-white/75">
                        Malavi Group
                      </p>

                      <h3 className="font-serif text-[30px] uppercase leading-none text-white sm:text-[42px]">
                        {vertical.shortTitle}
                      </h3>
                    </div>

                    <span className="hidden font-serif text-[42px] text-white/80 sm:block">
                      {vertical.number}
                    </span>
                  </div>

                  {/* THREE NAVIGATION BUTTONS */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-white/30 pt-4 sm:gap-3">
                    <Link
                      to="/builders-developers"
                      className="group inline-flex items-center justify-between gap-3 border border-white/60 bg-[#FAF7F2] px-4 py-3 text-[#4D3624] transition-all duration-300 hover:border-[#B9A078] hover:bg-[#7A5638] hover:text-[#FAF7F2] sm:min-w-[155px]"
                    >
                      <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.13em] sm:text-[10px]">
                        Developments
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>

                    <Link
                      to="/construction-contracts"
                      className="group inline-flex items-center justify-between gap-3 border border-white/60 bg-[#FAF7F2] px-4 py-3 text-[#4D3624] transition-all duration-300 hover:border-[#B9A078] hover:bg-[#7A5638] hover:text-[#FAF7F2] sm:min-w-[155px]"
                    >
                      <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.13em] sm:text-[10px]">
                        Contractor
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>

                    <Link
                      to="/hospitality-stays"
                      className="group inline-flex items-center justify-between gap-3 border border-white/60 bg-[#FAF7F2] px-4 py-3 text-[#4D3624] transition-all duration-300 hover:border-[#B9A078] hover:bg-[#7A5638] hover:text-[#FAF7F2] sm:min-w-[155px]"
                    >
                      <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.13em] sm:text-[10px]">
                        CASA NXT
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* GREEN INFORMATION PANEL */}
            <div className="flex flex-col justify-between bg-[#7A5638] p-6 text-ivory sm:p-9 lg:col-span-4 lg:p-10">
              <div>
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-sand/70">
                    Our Expertise
                  </span>
                  <span className="font-serif text-[18px] text-champagne">
                    / {vertical.number}
                  </span>
                </div>

                <h3 className="w-full max-w-full font-serif text-[clamp(28px,2.1vw,40px)] uppercase leading-[1.08] tracking-[-0.02em] break-words">
                  {vertical.shortTitle}
                </h3>

                <p className="mt-4 font-sans text-[11px] font-semibold uppercase leading-[1.8] tracking-[0.14em] text-champagne">
                  {vertical.tagline}
                </p>

                <div className="my-9 h-px w-full bg-ivory/20" />

                <p className="mb-6 font-sans text-[10px] uppercase tracking-[0.2em] text-sand/70">
                  What We Focus On
                </p>

                <div className="space-y-5">
                  {vertical.highlights.slice(0, 3).map((item, idx) => (
                    <div
                      key={item}
                      className="flex gap-4 border-b border-ivory/15 pb-4 last:border-0"
                    >
                      <span className="pt-0.5 font-serif text-[16px] text-champagne">
                        0{idx + 1}
                      </span>

                      <p className="font-sans text-[13px] leading-[1.6] text-ivory/90">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#division-contact"
                className="group mt-10 flex items-center justify-between border border-ivory/30 px-5 py-4 transition-all duration-300 hover:border-champagne hover:bg-champagne"
              >
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory group-hover:text-forest">
                  Enquire About This Division
                </span>

                <ArrowRight className="h-5 w-5 text-ivory transition-transform duration-300 group-hover:translate-x-1 group-hover:text-forest" />
              </a>
            </div>
          </div>

          {/* BOTTOM GALLERY + NAVIGATION */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-b border-forest/20 pb-8 lg:grid-cols-12 lg:items-end">
            {/* THREE IMAGE PREVIEWS */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-7">
              <div className="arch-image-wrap aspect-[4/3] overflow-hidden">
                <img
                  src="/images/brand-intro.jpg"
                  alt="Architectural facade reference"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="arch-image-wrap aspect-[4/3] overflow-hidden">
                <img
                  src="/images/approach-lounge.jpg"
                  alt="Interior lounge reference"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="arch-image-wrap aspect-[4/3] overflow-hidden">
                <img
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* VERTICAL NAVIGATION */}
            <div className="lg:col-span-5">
              <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.2em] text-olive-deep">
                Explore Our Verticals
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-forest/20 pt-4">
                {VERTICALS.map((v, i) => (
                  <span key={v.id} className="flex items-center gap-4">
                    <Link
                      to={`/${v.id}`}
                      className={`font-serif text-[15px] uppercase transition-colors ${
                        v.id === vertical.id
                          ? "text-forest underline decoration-champagne underline-offset-4"
                          : "text-olive-deep hover:text-forest"
                      }`}
                    >
                      {v.shortTitle}
                    </Link>

                    {i < VERTICALS.length - 1 && (
                      <span className="text-champagne">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* FOOTER LABEL */}
          <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-olive-deep">
              Malavi Group · Division {vertical.number}
            </span>

            <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-olive-deep">
              People · Places · Possibilities
            </span>
          </div>
        </div>
      </section>

      {/* 3. Division Introduction & Highlights */}
      <section className="v-reveal bg-ivory-soft border-b border-sand py-14 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
          {/* Section Header */}
          <div className="flex items-center gap-3 mb-9">
            <span className="w-8 h-[1px] bg-champagne" />
            <p className="font-sans text-[12px] sm:text-[13px] uppercase tracking-[0.18em] font-semibold text-olive-deep">
              Division {vertical.number} · Overview
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[30px] sm:text-[34px] md:text-[38px] lg:text-[40px] leading-[1.15] tracking-tight text-forest max-w-[650px]">
                {vertical.introHeading}
              </h2>

              <div className="w-12 h-[2px] bg-champagne mt-5 mb-6" />

              <div className="max-w-[680px] space-y-4">
                {vertical.introBody.map((para, i) => (
                  <p
                    key={i}
                    className="font-sans text-[15px] sm:text-[16px] md:text-[17px] text-forest/80 leading-[1.85]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Scope Note */}
              {vertical.scopeExclusionNote && (
                <div className="mt-6 flex items-start gap-3 border-l-2 border-champagne bg-ivory px-4 py-4">
                  <Info className="w-[18px] h-[18px] text-champagne shrink-0 mt-0.5" />
                  <p className="font-sans text-[14px] sm:text-[15px] text-forest/80 leading-relaxed">
                    {vertical.scopeExclusionNote}
                  </p>
                </div>
              )}

              {/* Brochure CTA */}
              {vertical.id === "builders-developers" && (
                <div className="mt-7">
                  <a
                    href="#division-contact"
                    className="inline-flex items-center gap-3 px-5 py-3 bg-forest text-ivory text-[14px] sm:text-[15px] font-medium hover:bg-forest-light transition-colors duration-300"
                  >
                    <FileDown className="w-[17px] h-[17px]" />
                    <span>Request Project Brochures (PDF)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Right Information Panel */}
            <div className="lg:col-span-5">
              <div className="bg-forest text-ivory p-6 sm:p-8 md:p-9">
                {/* Panel Heading */}
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-ivory/20">
                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-champagne font-semibold mb-2">
                      Our Foundation
                    </p>
                    <h3 className="font-serif text-[25px] sm:text-[28px] leading-tight">
                      Key Focus Areas
                    </h3>
                  </div>

                  <span className="font-serif text-[34px] sm:text-[38px] text-ivory/25">
                    {vertical.number}
                  </span>
                </div>

                {/* Highlights */}
                <div className="divide-y divide-ivory/15">
                  {vertical.highlights.map((item, index) => (
                    <div key={item} className="flex items-start gap-4 py-4">
                      <span className="font-sans text-[12px] text-champagne tracking-wider pt-1">
                        0{index + 1}
                      </span>

                      <div className="flex-1 flex items-start justify-between gap-3">
                        <p className="font-sans text-[15px] sm:text-[16px] text-ivory/90 leading-relaxed">
                          {item}
                        </p>
                        <Check className="w-[17px] h-[17px] text-champagne shrink-0 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Establishment */}
                <div className="mt-3 pt-5 border-t border-ivory/20">
                  <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-champagne mb-1">
                    Established
                  </p>
                  <p className="font-serif text-[25px] text-ivory">
                    {SITE_META.establishedYear}
                  </p>
                </div>
              </div>

              {/* Registered Office */}
              <div className="mt-4 border border-sand bg-ivory p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-champagne shrink-0 mt-1" />

                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] font-semibold text-olive-deep mb-2">
                      Registered Office
                    </p>

                    <p className="font-sans text-[14px] sm:text-[15px] text-forest/85 leading-relaxed">
                      {SITE_META.registeredAddress}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-sand">
                  <p className="font-sans text-[13px] text-olive-deep leading-relaxed">
                    Operating in Nashik &amp; Chhatrapati Sambhaji Nagar ·
                    Launching soon in Pune.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Division Label */}
          <div className="mt-10 pt-5 border-t border-sand flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-olive-deep">
              Malavi Group · Division {vertical.number}
            </p>

            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep">
              Thoughtful Planning · Quality Execution
            </p>
          </div>
        </div>
      </section>

      {/* 4. Services & Capabilities */}
      <section className="v-reveal bg-[#7A5638] text-[#FAF7F2] border-b border-[#B9A078]/30 py-10 md:py-14 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9 md:mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-px bg-[#B9A078]" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B9A078] font-semibold">
                  What We Do · Our Expertise
                </span>
              </div>

              <h2 className="font-serif text-[32px] sm:text-[38px] md:text-[44px] leading-[1.12] tracking-tight">
                Built on expertise.
                <span className="block text-[#B9A078] italic">
                  Driven by purpose.
                </span>
              </h2>
            </div>

            <div className="max-w-sm lg:pb-1">
              <p className="text-[13px] md:text-[14px] leading-[1.8] text-[#FAF7F2]/70">
                A considered approach to every stage of{" "}
                <span className="text-[#FAF7F2] font-medium">
                  {vertical.title}
                </span>
                . Combining knowledge, precision and a commitment to quality.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {vertical.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="group relative min-h-[210px] md:min-h-[230px] flex flex-col justify-between overflow-hidden border border-[#FAF7F2]/15 bg-[#694A32] p-6 sm:p-7 md:p-8 transition-all duration-500 hover:bg-[#5B402C] hover:border-[#B9A078]/60"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[11px] tracking-[0.2em] text-[#B9A078]">
                    EXPERTISE / {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B9A078]/40 text-[#B9A078] transition-all duration-500 group-hover:bg-[#B9A078] group-hover:text-[#4D3624]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative z-10 mt-10">
                  <h3 className="max-w-md font-serif text-[23px] sm:text-[26px] md:text-[29px] leading-[1.15] text-[#FAF7F2] transition-colors duration-300 group-hover:text-[#D5BE96]">
                    {cap.title}
                  </h3>

                  <p className="mt-3 max-w-md font-sans text-[12px] sm:text-[13px] leading-[1.8] text-[#FAF7F2]/65">
                    {cap.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B9A078] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>

          {/* Client Projects */}
          {vertical.clientProjects && vertical.clientProjects.length > 0 && (
            <div className="mt-10 md:mt-14 bg-[#4D3624] border border-[#FAF7F2]/10 p-5 sm:p-7 md:p-9">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-7 h-px bg-[#B9A078]" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#B9A078] font-semibold">
                      Our Track Record
                    </span>
                  </div>

                  <h3 className="font-serif text-[27px] sm:text-[32px] md:text-[36px] leading-tight">
                    Notable Projects{" "}
                    <span className="italic text-[#B9A078]">&amp; Clients</span>
                  </h3>
                </div>

                <p className="font-sans text-[12px] leading-[1.8] text-[#FAF7F2]/60 max-w-sm">
                  A selection of executed and ongoing works that reflect our
                  commitment to dependable delivery.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-[#FAF7F2]/15">
                {vertical.clientProjects.map((cp, idx) => (
                  <div
                    key={cp.name}
                    className={`py-5 md:py-6 ${
                      idx % 3 !== 0 ? "lg:pl-6" : ""
                    } ${
                      idx % 3 === 1 || idx % 3 === 2
                        ? "lg:border-l lg:border-[#FAF7F2]/15"
                        : ""
                    } border-b border-[#FAF7F2]/15`}
                  >
                    <span className="font-sans text-[10px] tracking-[0.18em] text-[#B9A078]">
                      PROJECT {String(idx + 1).padStart(2, "0")}
                    </span>

                    <h4 className="font-serif text-[20px] sm:text-[22px] mt-3 leading-snug text-[#FAF7F2]">
                      {cp.name}
                    </h4>

                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#FAF7F2]/50 mt-2">
                      {cp.type}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-7 md:mt-9 pt-5 border-t border-[#FAF7F2]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#FAF7F2]/50">
              Malavi Group · Expertise &amp; Execution
            </p>

            <a
              href="#division-contact"
              className="group inline-flex items-center gap-3 text-[12px] font-semibold text-[#FAF7F2] hover:text-[#B9A078] transition-colors"
            >
              Discuss Your Requirements
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Luxury Architectural Portfolio Showcase */}
      <section
        id="related-portfolio"
        className="v-reveal bg-[#FAF7F2] border-b border-[#DED2BE] py-12 md:py-16"
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 lg:px-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-10">
            <div>
              <span className="text-[10px] md:text-xs tracking-[0.24em] uppercase text-[#8A6F58] font-medium">
                Selected Work
              </span>

              <h2 className="mt-3 text-[27px] sm:text-3xl md:text-[38px] leading-[1.12] tracking-[-0.04em] text-[#4D3624] font-serif max-w-xl">
                Spaces shaped with
                <span className="italic"> purpose.</span>
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#4D3624] border-b border-[#4D3624]/40 pb-2 w-fit"
            >
              Explore Portfolio
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Editorial Project Layout */}
          {relatedProjects?.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
              {/* Featured Project */}
              <Link
                to={`/portfolio/${relatedProjects[0].id}`}
                className="group relative lg:col-span-7 min-h-[390px] md:min-h-[490px] overflow-hidden bg-[#4D3624]"
              >
                <img
                  src={relatedProjects[0].image}
                  alt={relatedProjects[0].imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#4D3624]/90 via-[#4D3624]/15 to-transparent" />

                <div className="absolute top-5 left-5 md:top-7 md:left-7">
                  <span className="inline-flex px-3 py-2 bg-[#FAF7F2]/95 text-[#4D3624] text-[9px] tracking-[0.17em] uppercase font-semibold">
                    Featured Project
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                  <div className="flex items-center gap-2 text-[#B9A078] text-[10px] tracking-[0.16em] uppercase mb-3">
                    <MapPin size={12} />
                    {relatedProjects[0].locationLabel}
                  </div>

                  <h3 className="text-[25px] md:text-[34px] leading-tight text-white font-serif tracking-[-0.02em] max-w-lg">
                    {relatedProjects[0].title}
                  </h3>

                  <p className="text-white/75 text-xs md:text-sm leading-relaxed mt-3 max-w-lg line-clamp-2">
                    {relatedProjects[0].summary}
                  </p>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/25">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-white/75">
                      {relatedProjects[0].statusLabel}
                    </span>

                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white font-semibold">
                      Discover Project
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Supporting Projects */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {relatedProjects.slice(1, 3).map((project, index) => (
                  <Link
                    key={project.id}
                    to={`/portfolio/${project.id}`}
                    className="group relative flex-1 min-h-[185px] md:min-h-[225px] overflow-hidden bg-[#4D3624]"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#4D3624]/90 via-[#4D3624]/20 to-transparent" />

                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] tracking-[0.16em] uppercase text-white/90 border border-white/40 px-3 py-2 backdrop-blur-sm">
                        0{index + 2} / Selected Work
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                      <div className="flex items-center gap-2 text-[#B9A078] text-[9px] uppercase tracking-[0.14em] mb-2">
                        <MapPin size={11} />
                        {project.locationLabel}
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <h3 className="text-[21px] md:text-[25px] leading-tight font-serif text-white">
                            {project.title}
                          </h3>

                          <p className="text-[11px] text-white/70 mt-2 line-clamp-2 max-w-sm">
                            {project.summary}
                          </p>
                        </div>

                        <span className="shrink-0 w-9 h-9 rounded-full border border-white/50 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#FAF7F2] group-hover:text-[#4D3624] group-hover:border-[#FAF7F2]">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Link */}
          <div className="flex justify-center mt-8 md:mt-10">
            <Link
              to="/portfolio"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#4D3624]"
            >
              View All Projects
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Explore Other Malavi Group Divisions */}
      <section className="v-reveal bg-[#7a5638] py-12 md:py-16 border-b border-[#DCD6C9]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 lg:px-12">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7 md:mb-9">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5B28C] font-medium">
                The Malavi Group Network
              </span>

              <h2 className="font-serif text-[27px] sm:text-[30px] md:text-[36px] leading-tight tracking-[-0.03em] text-[#F5F2E9] mt-3 max-w-xl">
                More ways we create
                <span className="italic text-[#C5B28C]"> lasting value.</span>
              </h2>
            </div>

            <p className="text-[12px] leading-relaxed text-[#F5F2E9]/65 max-w-xs">
              Discover the different divisions that come together to shape the
              Malavi Group experience.
            </p>
          </div>

          {/* Compact Premium Division Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {otherVerticals.map((other) => (
              <Link
                key={other.id}
                to={`/${other.id}`}
                className="group flex items-stretch bg-[#F5F2E9] border border-[#D8D0C0] hover:border-[#C5B28C] transition-all duration-300 min-h-[145px] md:min-h-[165px]"
              >
                {/* Card Image */}
                <div className="relative w-[34%] min-w-[110px] overflow-hidden bg-[#DCD6C9]">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="flex-1 min-w-0 p-4 md:p-5 flex flex-col justify-between">
                  <div>
                    {/* Division Number */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] tracking-[0.16em] text-[#9B835B] font-semibold">
                        {other.number}
                      </span>

                      <span className="w-5 h-px bg-[#C5B28C]" />

                      <span className="text-[9px] uppercase tracking-[0.14em] text-[#817967]">
                        Division
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-[19px] md:text-[22px] leading-tight text-[#263F32] group-hover:text-[#8B7650] transition-colors duration-300">
                      {other.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[11px] md:text-xs leading-relaxed text-[#263F32]/65 mt-2 line-clamp-2">
                      {other.tagline}
                    </p>
                  </div>

                  {/* Explore Link */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#DCD6C9]">
                    <span className="text-[9px] uppercase tracking-[0.15em] font-semibold text-[#263F32]">
                      Explore Division
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="text-[#8B7650] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Brand Note */}
          <div className="flex items-center justify-between gap-4 mt-7 md:mt-9 pt-5 border-t border-white/15">
            <p className="text-[10px] md:text-[11px] tracking-[0.08em] text-white/55">
              One Group. Multiple Areas of Expertise.
            </p>

            <span className="text-[10px] tracking-[0.16em] uppercase text-[#C5B28C]">
              Malavi Group
            </span>
          </div>
        </div>
      </section>

      {/* Division Enquiry */}
      <div id="division-contact">
        <ContactSection defaultInterest={vertical.title} />
      </div>
    </div>
  );
}
