import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Leaf,
  FileDown,
  Info,
} from 'lucide-react';
import { SITE_META, VERTICALS, PORTFOLIO_ITEMS, type VerticalSlug } from '../data/siteData';
import ContactSection from '../components/ContactSection';
import BrochureModal from '../components/BrochureModal';

gsap.registerPlugin(ScrollTrigger);

interface VerticalPageProps {
  slug: VerticalSlug;
}

export default function VerticalPage({ slug }: VerticalPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const vertical = VERTICALS.find((v) => v.id === slug) ?? VERTICALS[0];
  const relatedProjects = PORTFOLIO_ITEMS.filter((p) => p.verticalSlug === vertical.id);
  const otherVerticals = VERTICALS.filter((v) => v.id !== vertical.id);

  const carouselSlides = Array.from(
    new Map(
      [
        ...relatedProjects.map((p) => ({
          src: p.image,
          alt: p.imageAlt,
          label: p.title,
          status: p.statusLabel,
          location: p.locationLabel,
        })),
        {
          src: vertical.image,
          alt: vertical.imageAlt,
          label: vertical.shortTitle,
          status: `Division ${vertical.number}`,
          location: 'Nashik · Maharashtra',
        },
        {
          src: '/images/brand-intro.jpg',
          alt: 'Malvi Group architectural elevation',
          label: 'Architectural Craft',
          status: 'Completed & Ongoing',
          location: 'Nashik · Maharashtra',
        },
        {
          src: '/images/approach-lounge.jpg',
          alt: 'Malvi Group interior lounge',
          label: 'Interior Living',
          status: 'Turnkey Spaces',
          location: 'Nashik · Maharashtra',
        },
      ].map((item) => [item.src, item])
    ).values()
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);

  const safeSlide = carouselSlides.length > 0 ? activeSlide % carouselSlides.length : 0;

  useEffect(() => {
    setActiveSlide(0);
  }, [slug]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isCarouselHovered || carouselSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isCarouselHovered, carouselSlides.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero entrance: left copy slides from left, right image reveals from right
      gsap.from('.v-hero-left > *', {
        x: -42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.v-hero-right', {
        x: 48,
        scale: 1.05,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Directional scroll reveals: from left
      gsap.utils.toArray<HTMLElement>('.v-reveal-left').forEach((el) => {
        gsap.fromTo(
          el,
          { x: -48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Directional scroll reveals: from right
      gsap.utils.toArray<HTMLElement>('.v-reveal-right').forEach((el) => {
        gsap.fromTo(
          el,
          { x: 48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Subtle vertical fade-up for general blocks
      gsap.utils.toArray<HTMLElement>('.v-reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Staggered card & list groups
      gsap.utils.toArray<HTMLElement>('.v-stagger-group').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('.v-stagger-item');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug]);

  return (
    <div ref={pageRef} className="bg-ivory text-forest pt-20 overflow-x-hidden">
      {/* 1. Split Architectural Hero (matching uploaded reference) */}
      <section className="border-b border-sand bg-ivory">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[620px]">
          {/* Left Warm Ivory Copy Column */}
          <div className="v-hero-left lg:col-span-5 px-6 md:px-12 py-14 md:py-20 flex flex-col justify-center">
            <h1 className="font-serif text-[48px] sm:text-[58px] lg:text-[66px] text-forest leading-[1.04]">
              {vertical.title}
            </h1>

            <p className="font-serif text-[26px] sm:text-[30px] text-champagne mt-5 leading-snug">
              {vertical.tagline}
            </p>

            <p className="font-sans text-[18px] md:text-[19px] text-forest/85 mt-5 leading-relaxed max-w-md">
              {vertical.heroDescription}
            </p>

            <div className="mt-9">
              <a
                href="#vertical-editorial-showcase"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[18px] font-medium shadow-sm"
              >
                <span>{vertical.ctaLabel}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Full-Bleed Architectural Image */}
          <div className="v-hero-right lg:col-span-7 relative min-h-[340px] lg:min-h-full overflow-hidden">
            <img
              src={vertical.image}
              alt={vertical.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Editorial Showcase with Image Carousel + Brown Expertise Panel */}
      <section
        id="vertical-editorial-showcase"
        className="border-b border-sand bg-ivory pt-14 pb-16 md:pt-20 md:pb-24"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Top Editorial Masthead */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-sand">
            <div className="v-reveal-left lg:col-span-8">
              <h2 className="font-serif text-[46px] sm:text-[60px] lg:text-[72px] text-forest uppercase leading-[0.96] tracking-tight">
                {vertical.title}
              </h2>
            </div>

            <div className="v-reveal-right lg:col-span-4">
              <div className="w-10 h-[1px] bg-champagne mb-3" />
              <p className="font-sans text-[13.5px] uppercase tracking-[0.12em] text-olive-deep leading-relaxed">
                {vertical.heroDescription}
              </p>
            </div>
          </div>

          {/* Seamless Split Showcase: Left Image Carousel + Right Warm Brown Expertise Panel */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-md border border-sand overflow-hidden">
            {/* Left Image Carousel (no multiple business buttons) */}
            <div
              className="v-reveal-left lg:col-span-8 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[580px] overflow-hidden bg-[#2E1F15] group"
              onMouseEnter={() => setIsCarouselHovered(true)}
              onMouseLeave={() => setIsCarouselHovered(false)}
            >
              {/* Sliding Track */}
              <div
                className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${safeSlide * 100}%)` }}
              >
                {carouselSlides.map((slide, sIdx) => (
                  <div key={`${slide.src}-${sIdx}`} className="w-full h-full shrink-0 relative">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Subtle Bottom Gradient Scrim */}
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#241811]/85 via-[#241811]/20 to-[#241811]/25"
                aria-hidden="true"
              />

              {/* Top-Left Division Label + Active Slide Status Pill */}
              <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex flex-wrap items-center gap-3 z-10">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-[1px] bg-ivory/80" />
                  <span className="font-sans text-[12px] uppercase tracking-[0.2em] text-ivory/95 font-medium">
                    Division {vertical.number}
                  </span>
                </div>
                {carouselSlides[safeSlide]?.status && (
                  <span className="px-3.5 py-1 rounded-full bg-ivory/95 text-forest text-[11.5px] font-semibold uppercase tracking-[0.1em] shadow-sm">
                    {carouselSlides[safeSlide].status}
                  </span>
                )}
              </div>

              {/* Top-Right Carousel Arrows */}
              {carouselSlides.length > 1 && (
                <div className="absolute top-6 right-6 sm:top-8 sm:right-8 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length
                      )
                    }
                    className="w-10 h-10 rounded-full bg-ivory/15 hover:bg-ivory text-ivory hover:text-forest backdrop-blur-sm border border-ivory/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveSlide((prev) => (prev + 1) % carouselSlides.length)
                    }
                    className="w-10 h-10 rounded-full bg-ivory/15 hover:bg-ivory text-ivory hover:text-forest backdrop-blur-sm border border-ivory/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Bottom Overlay: Brand + Title + Slide Dots & Counter */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-sans text-[12px] uppercase tracking-[0.2em] text-ivory/80 mb-1.5">
                    {SITE_META.brandName} · {carouselSlides[safeSlide]?.location}
                  </p>
                  <h3 className="font-serif text-[32px] sm:text-[42px] text-ivory uppercase leading-none">
                    {carouselSlides[safeSlide]?.label ?? vertical.shortTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-4">
                  {/* Carousel Dots */}
                  {carouselSlides.length > 1 && (
                    <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
                      {carouselSlides.map((slide, idx) => (
                        <button
                          key={slide.src + idx}
                          type="button"
                          role="tab"
                          aria-selected={idx === safeSlide}
                          aria-label={`Slide ${idx + 1}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === safeSlide
                              ? 'w-7 bg-ivory'
                              : 'w-2 bg-ivory/45 hover:bg-ivory/75'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  <span className="font-serif text-[26px] text-ivory/90 leading-none">
                    0{safeSlide + 1}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Warm Walnut Brown Expertise Panel */}
            <div className="v-reveal-right lg:col-span-4 bg-forest text-ivory p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 text-[11.5px] uppercase tracking-[0.2em] text-ivory/75">
                  <span>Our Expertise</span>
                  <span className="font-serif text-[14px]">/ {vertical.number}</span>
                </div>

                <h3 className="font-serif text-[34px] sm:text-[38px] text-ivory uppercase leading-[1.04] mt-6">
                  {vertical.shortTitle}
                </h3>

                <p className="font-sans text-[12.5px] uppercase tracking-[0.14em] text-ivory/80 mt-3 leading-relaxed">
                  {vertical.tagline}
                </p>

                <div className="border-t border-ivory/20 my-7" />

                <p className="font-sans text-[11.5px] uppercase tracking-[0.18em] text-ivory/70 mb-4">
                  What We Focus On
                </p>

                <div className="divide-y divide-ivory/15 border-b border-ivory/15">
                  {vertical.highlights.slice(0, 3).map((item, idx) => (
                    <div key={item} className="py-4 flex items-baseline gap-4">
                      <span className="font-serif text-[14px] text-ivory/65 shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="font-sans text-[15px] text-ivory/95 leading-snug">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#division-contact"
                  className="w-full inline-flex items-center justify-between px-6 py-4 border border-ivory/40 text-ivory hover:bg-ivory hover:text-forest transition-colors text-[12.5px] font-semibold uppercase tracking-[0.16em]"
                >
                  <span>Enquire About This Division</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Introduction & Highlights */}
      <section className="py-20 md:py-28 bg-ivory-soft border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="v-reveal-left lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ivory border border-sand text-[15px] font-medium text-forest mb-5">
              <Leaf className="w-4 h-4 text-olive" />
              <span>Division {vertical.number} · Overview</span>
            </div>

            <h2 className="font-serif text-[42px] sm:text-[50px] text-forest leading-[1.08]">
              {vertical.introHeading}
            </h2>
            <div className="w-16 h-[1px] bg-champagne my-6" />

            <div className="space-y-5">
              {vertical.introBody.map((para, i) => (
                <p key={i} className="font-sans text-[19px] text-forest/85 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {vertical.scopeExclusionNote && (
              <div className="mt-7 p-5 rounded-2xl bg-ivory border border-sand flex items-start gap-3 text-[16px] text-forest/90">
                <Info className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <span>{vertical.scopeExclusionNote}</span>
              </div>
            )}

            {vertical.id === 'builders-developers' && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium cursor-pointer"
                >
                  <FileDown className="w-5 h-5" />
                  <span>Request Project Brochures (PDF)</span>
                </button>
              </div>
            )}
          </div>

          <div className="v-reveal-right lg:col-span-5 rounded-3xl border border-sand bg-ivory p-8 sm:p-10 shadow-sm">
            <p className="font-sans text-[14px] uppercase tracking-[0.18em] text-champagne font-semibold mb-2">
              Core Pillars · Est. {SITE_META.establishedYear}
            </p>
            <h3 className="font-serif text-[32px] text-forest mb-6">Key Focus Areas</h3>
            <ul className="v-stagger-group space-y-4">
              {vertical.highlights.map((item) => (
                <li key={item} className="v-stagger-item flex items-start gap-3.5 text-[18px] text-forest/90">
                  <span className="w-6 h-6 rounded-full bg-forest text-ivory flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-sand flex items-start gap-3 text-[16px] text-olive-deep">
              <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
              <span>
                Registered Office: {SITE_META.registeredAddress}. Operating in Nashik &amp;
                Chhatrapati Sambhaji Nagar · Launching soon in Pune.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Capabilities (Exact Flush-Left S-Curved Video + 2x2 Cards) */}
      <section className="relative py-10 md:py-14 bg-[#F4F0E8] border-b border-sand overflow-hidden">
        {/* Subtle Background Sweeping Warm Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M840,0 C740,220 790,460 1120,640 L1440,640 L1440,0 Z"
            fill="#FAF7F2"
            opacity="0.65"
          />
          <path
            d="M1240,640 C1280,540 1360,490 1440,480 L1440,640 Z"
            fill="#E8DFCE"
            opacity="0.45"
          />
        </svg>

        <div className="relative z-10 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Flush-Edge Architectural Video Stage with S-Curve Cutout (no overlay buttons) */}
          <div className="v-reveal-left lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden bg-[#241811] rounded-r-[32px] lg:rounded-r-none">
            <video
              src="/video/Architectural_real_estate_develo…_4bf47ad7.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover absolute inset-0"
            />

            {/* Soft Translucent Shadow Wave + Crisp Ivory S-Curve on Right Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 600"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-0 right-0 h-full w-36 pointer-events-none"
            >
              {/* Soft sand/sage translucent shadow curve behind top-right */}
              <path
                d="M180,0 L180,600 L20,600 C125,520 145,250 110,85 C95,28 70,8 40,0 Z"
                fill="#DDD5C3"
                opacity="0.72"
              />
              {/* Crisp Warm Ivory S-curve cutout matching the reference */}
              <path
                d="M180,0 L180,600 L0,600 C115,585 135,380 112,215 C92,75 65,12 0,0 Z"
                fill="#F4F0E8"
              />
            </svg>
          </div>

          {/* Right Editorial Heading + 2x2 Capabilities Cards */}
          <div className="lg:col-span-6 px-6 md:px-10 lg:pl-2 lg:pr-12">
            <div className="v-reveal-right grid grid-cols-1 sm:grid-cols-12 gap-4 items-end mb-8">
              <div className="sm:col-span-7">
                <p className="font-sans text-[12.5px] uppercase tracking-[0.24em] text-olive-deep font-medium mb-1.5">
                  Services &amp; Capabilities
                </p>
                <h2 className="font-serif text-[40px] sm:text-[48px] text-forest leading-[1.04]">
                  What We Deliver
                </h2>
              </div>
              <div className="sm:col-span-5 sm:border-l sm:border-champagne/60 sm:pl-4">
                <p className="font-sans text-[15px] sm:text-[16px] text-olive-deep leading-relaxed">
                  Structured execution and thoughtful design tailored for {vertical.title}.
                </p>
              </div>
            </div>

            <div className="v-stagger-group grid grid-cols-1 sm:grid-cols-2 gap-5">
              {vertical.capabilities.slice(0, 4).map((cap, idx) => (
                <div
                  key={cap.title}
                  className="v-stagger-item group p-6 sm:p-7 rounded-2xl border border-[#E6DEC9] bg-[#FAF7F2]/95 shadow-[0_10px_28px_-14px_rgba(77,54,36,0.14)] hover:border-champagne hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-serif text-[15px] text-[#9A8570]">
                      0{idx + 1}
                    </span>
                    <span className="w-6 h-[1px] bg-[#DED2BE] group-hover:w-10 group-hover:bg-champagne transition-all duration-300" />
                  </div>

                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 mt-1 rounded-full border border-forest/45 text-forest group-hover:bg-forest group-hover:text-ivory group-hover:border-forest transition-colors flex items-center justify-center shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[23px] sm:text-[25px] text-forest leading-snug mb-1.5">
                        {cap.title}
                      </h3>
                      <p className="font-sans text-[14.5px] sm:text-[15px] text-olive-deep leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

          {/* Client & Contracting Projects Grid (for Contracting & Construction) */}
          {vertical.clientProjects && vertical.clientProjects.length > 0 && (
            <div className="mt-16 pt-12 border-t border-sand">
              <div className="v-reveal-left">
                <p className="font-sans text-[15px] uppercase tracking-[0.18em] text-champagne font-semibold mb-2">
                  Executed &amp; Ongoing Works
                </p>
                <h3 className="font-serif text-[34px] sm:text-[40px] text-forest mb-8">
                  Notable Contracting Projects &amp; Clients
                </h3>
              </div>
              <div className="v-stagger-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {vertical.clientProjects.map((cp) => (
                  <div
                    key={cp.name}
                    className="v-stagger-item p-6 rounded-2xl bg-ivory-soft border border-sand flex flex-col justify-between"
                  >
                    <p className="font-serif text-[26px] text-forest leading-snug">{cp.name}</p>
                    <p className="font-sans text-[15px] text-champagne font-semibold uppercase tracking-wider mt-2">
                      {cp.type}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Portfolio / Selected Work Showcase (Compact Featured + Stacked Placement) */}
      <section className="py-12 md:py-16 bg-ivory-soft border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div className="v-reveal-left">
              <p className="font-sans text-[11.5px] uppercase tracking-[0.22em] text-olive-deep font-semibold mb-1.5">
                Selected Work
              </p>
              <h2 className="font-serif text-[32px] sm:text-[40px] text-forest leading-[1.06]">
                Spaces shaped with <span className="italic font-normal">purpose.</span>
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="v-reveal-right inline-flex items-center gap-2 pb-1 border-b border-forest/35 text-[12.5px] uppercase tracking-[0.16em] font-semibold text-forest hover:text-champagne hover:border-champagne transition-colors self-start sm:self-auto"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {relatedProjects.length > 0 && (() => {
            const featuredProject = relatedProjects[0];
            const stackedProjects = relatedProjects.slice(1, 3);
            const extraProjects = relatedProjects.slice(3);

            return (
              <div className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  {/* Left Featured Project Card */}
                  <Link
                    to={`/portfolio/${featuredProject.id}`}
                    className={`v-reveal-left group relative rounded-2xl overflow-hidden border border-sand block min-h-[300px] lg:h-[400px] shadow-sm hover:shadow-lg transition-all duration-500 ${
                      stackedProjects.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                    }`}
                  >
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.imageAlt}
                      className="motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(36,27,20,0.05) 25%, rgba(36,27,20,0.48) 62%, rgba(24,17,12,0.9) 100%)',
                      }}
                    >
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-ivory/95 text-forest text-[10.5px] font-semibold uppercase tracking-[0.14em] shadow-xs">
                          Featured Project
                        </span>
                      </div>

                      <div>
                        <p className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-ivory/85 mb-1">
                          <MapPin className="w-3 h-3 text-champagne shrink-0" />
                          <span>{featuredProject.locationLabel}</span>
                        </p>
                        <h3 className="font-serif text-[26px] sm:text-[32px] text-ivory leading-[1.06]">
                          {featuredProject.title}
                        </h3>
                        <p className="font-sans text-[13.5px] text-ivory/85 mt-1.5 max-w-lg line-clamp-2">
                          {featuredProject.summary}
                        </p>

                        <div className="mt-3.5 pt-3 border-t border-ivory/25 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-ivory/90 font-medium">
                          <span>{featuredProject.statusLabel}</span>
                          <span className="inline-flex items-center gap-1.5 group-hover:text-champagne transition-colors">
                            <span>Discover Project</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Right Stacked 2 Cards */}
                  {stackedProjects.length > 0 && (
                    <div className="v-reveal-right lg:col-span-5 grid grid-rows-2 gap-4 lg:h-[400px]">
                      {stackedProjects.map((project, sIdx) => (
                        <Link
                          key={project.id}
                          to={`/portfolio/${project.id}`}
                          className="group relative rounded-2xl overflow-hidden border border-sand block min-h-[188px] h-full shadow-sm hover:shadow-lg transition-all duration-500"
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            className="motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(36,27,20,0.08) 22%, rgba(36,27,20,0.5) 60%, rgba(24,17,12,0.9) 100%)',
                            }}
                          >
                            <div>
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#241811]/45 backdrop-blur-sm border border-ivory/30 text-ivory text-[10px] font-semibold uppercase tracking-[0.14em]">
                                0{sIdx + 2} / Selected Work
                              </span>
                            </div>

                            <div className="flex items-end justify-between gap-3">
                              <div className="min-w-0">
                                <p className="inline-flex items-center gap-1 font-sans text-[10.5px] uppercase tracking-[0.14em] text-ivory/80 mb-0.5">
                                  <MapPin className="w-3 h-3 text-champagne shrink-0" />
                                  <span className="truncate">{project.locationLabel}</span>
                                </p>
                                <h3 className="font-serif text-[21px] sm:text-[23px] text-ivory leading-tight">
                                  {project.title}
                                </h3>
                                <p className="font-sans text-[12.5px] text-ivory/80 mt-0.5 line-clamp-1">
                                  {project.summary}
                                </p>
                              </div>

                              <span
                                aria-hidden="true"
                                className="w-8 h-8 rounded-full shrink-0 border border-ivory/60 bg-[#241811]/35 text-ivory group-hover:bg-ivory group-hover:text-forest transition-colors flex items-center justify-center"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Extra Projects Row (4th+ items if present) */}
                {extraProjects.length > 0 && (
                  <div className="v-stagger-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {extraProjects.map((project, eIdx) => (
                      <Link
                        key={project.id}
                        to={`/portfolio/${project.id}`}
                        className="v-stagger-item group relative rounded-2xl overflow-hidden border border-sand block aspect-[16/9] shadow-sm hover:shadow-lg transition-all duration-500"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          className="motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(36,27,20,0.08) 22%, rgba(36,27,20,0.5) 60%, rgba(24,17,12,0.9) 100%)',
                          }}
                        >
                          <div>
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#241811]/45 backdrop-blur-sm border border-ivory/30 text-ivory text-[10px] font-semibold uppercase tracking-[0.14em]">
                              0{eIdx + 4} / Selected Work
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-3">
                            <div className="min-w-0">
                              <p className="inline-flex items-center gap-1 font-sans text-[10.5px] uppercase tracking-[0.14em] text-ivory/80 mb-0.5">
                                <MapPin className="w-3 h-3 text-champagne shrink-0" />
                                <span className="truncate">{project.locationLabel}</span>
                              </p>
                              <h3 className="font-serif text-[21px] sm:text-[23px] text-ivory leading-tight">
                                {project.title}
                              </h3>
                              <p className="font-sans text-[12.5px] text-ivory/80 mt-0.5 line-clamp-1">
                                {project.summary}
                              </p>
                            </div>
                            <span
                              aria-hidden="true"
                              className="w-8 h-8 rounded-full shrink-0 border border-ivory/60 bg-[#241811]/35 text-ivory group-hover:bg-ivory group-hover:text-forest transition-colors flex items-center justify-center"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* The Malavi Group Network (Warm Walnut Brown Section) */}
      <section className="py-16 md:py-24 bg-forest text-ivory">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <div className="v-reveal-left lg:col-span-7">
              <p className="font-sans text-[11.5px] uppercase tracking-[0.22em] text-ivory/75 font-semibold mb-2.5">
                The {SITE_META.brandName} Network
              </p>
              <h2 className="font-serif text-[36px] sm:text-[46px] text-ivory leading-[1.06]">
                More ways we create{' '}
                <span className="italic font-normal text-[#E9D7A5]">lasting value.</span>
              </h2>
            </div>

            <div className="v-reveal-right lg:col-span-5 lg:pl-8">
              <p className="font-sans text-[15px] text-ivory/80 leading-relaxed max-w-md">
                Discover the different divisions that come together to shape the {SITE_META.brandName}{' '}
                experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherVerticals.map((other, oIdx) => (
              <Link
                key={other.id}
                to={`/${other.id}`}
                className={`${oIdx % 2 === 0 ? 'v-reveal-left' : 'v-reveal-right'} group rounded-2xl bg-ivory-soft text-forest hover:shadow-xl transition-all duration-300 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch shadow-md`}
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[210px] overflow-hidden">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-sans text-[11.5px] uppercase tracking-[0.18em] font-semibold text-champagne">
                      {other.number} — Division
                    </p>
                    <h3 className="font-serif text-[26px] sm:text-[28px] text-forest mt-1.5 leading-tight">
                      {other.title}
                    </h3>
                    <p className="font-sans text-[14px] text-olive-deep mt-2 leading-relaxed">
                      {other.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-sand flex items-center justify-between gap-2 text-[12px] uppercase tracking-[0.16em] font-semibold text-forest group-hover:text-champagne transition-colors">
                    <span>Explore Division</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-5 border-t border-ivory/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12.5px] text-ivory/75">
            <span>One Group. Multiple Areas of Expertise.</span>
            <span className="uppercase tracking-[0.18em] font-semibold">
              {SITE_META.brandName}
            </span>
          </div>
        </div>
      </section>

      {/* Division Enquiry */}
      <div id="division-contact">
        <ContactSection defaultInterest={vertical.title} />
      </div>

      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        allowProjectSwitch
      />
    </div>
  );
}
