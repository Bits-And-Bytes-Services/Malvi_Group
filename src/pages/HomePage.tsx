import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Compass,
  PenTool,
  Hammer,
  KeyRound,
  Sparkles,
  Play,
  Leaf,
  LayoutGrid,
  Building2,
  HardHat,
  BedDouble,
} from 'lucide-react';
import {
  SITE_META,
  VERTICALS,
  PORTFOLIO_ITEMS,
  APPROACH_STEPS,
  CORE_VALUES,
  type PortfolioCategory,
} from '../data/siteData';
import LocationExplorer from '../components/LocationExplorer';
import ContactSection from '../components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_FILTERS: {
  label: PortfolioCategory;
  icon: typeof LayoutGrid;
}[] = [
  { label: 'All Projects', icon: LayoutGrid },
  { label: 'Developments', icon: Building2 },
  { label: 'Construction', icon: HardHat },
  { label: 'Hospitality', icon: BedDouble },
];

const APPROACH_ICONS = [Compass, PenTool, Hammer, KeyRound, Sparkles];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All Projects');
  const [activePortfolioIdx, setActivePortfolioIdx] = useState(0);
  const [isPortfolioHovered, setIsPortfolioHovered] = useState(false);
  const [hoveredVerticalId, setHoveredVerticalId] = useState<string | null>(null);
  const [activeApproachIdx, setActiveApproachIdx] = useState(0);
  const [isApproachHovered, setIsApproachHovered] = useState(false);

  const filteredPortfolio =
    activeFilter === 'All Projects'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const safePortfolioIdx =
    filteredPortfolio.length > 0 ? activePortfolioIdx % filteredPortfolio.length : 0;

  // Auto-scroll portfolio stack every 2 seconds (pauses on hover)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPortfolioHovered || filteredPortfolio.length <= 1) return;

    const timer = window.setInterval(() => {
      setActivePortfolioIdx((prev) => (prev + 1) % filteredPortfolio.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPortfolioHovered, filteredPortfolio.length]);

  // Sequential step animation for Our Approach (pauses on hover)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isApproachHovered) return;

    const timer = window.setInterval(() => {
      setActiveApproachIdx((prev) => (prev + 1) % APPROACH_STEPS.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [isApproachHovered]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero entrance
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power3.out',
      });

      // 2. Hero scroll parallax (crisp, zero blur/fade)
      gsap.to('.hero-bg-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-content-parallax', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 3. Editorial clip-path image reveals
      gsap.utils.toArray<HTMLElement>('.clip-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 0% 0%)', scale: 1.07, opacity: 0.65 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Section headings & text reveals (clearProps ensures nothing stays hidden)
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 5. Staggered Business Verticals
      gsap.fromTo(
        '.vertical-card',
        { y: 30, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#verticals',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 6. Portfolio stack reveal (target outer wrapper so individual card 3D transforms stay intact)
      gsap.fromTo(
        '.portfolio-stack-reveal',
        { y: 28, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#portfolio',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 7. Our Approach timeline draw + sequential step reveal
      gsap.from('.approach-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.0,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '#approach',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.fromTo(
        '.approach-step',
        { y: 22, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#approach',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // 8. Staggered Core Values cards
      gsap.fromTo(
        '.value-card',
        { y: 22, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#values',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="bg-ivory text-forest">
      {/* 1. CINEMATIC HERO */}
      <section className="hero-section relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-architecture.jpg"
            alt="Architectural visual reference of a modern curved limestone and glass building in morning sunlight"
            className="hero-bg-img w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(244,240,232,0.88) 0%, rgba(244,240,232,0.65) 36%, rgba(244,240,232,0) 60%)',
            }}
          />
        </div>

        <div className="hero-content-parallax relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-12 flex flex-col justify-between min-h-[68vh]">
          <div className="max-w-2xl my-auto">
            <p className="hero-stagger font-sans text-[16px] md:text-[17px] uppercase tracking-[0.22em] text-forest font-semibold mb-5">
              {SITE_META.eyebrow}
            </p>

            <h1 className="hero-stagger font-serif text-[52px] sm:text-[66px] lg:text-[80px] leading-[1.03] text-forest">
              Building Spaces.{' '}
              <span className="block italic text-champagne font-normal mt-1">
                Creating Experiences.
              </span>
            </h1>

            <p className="hero-stagger font-sans text-[19px] md:text-[21px] text-forest/90 mt-7 leading-relaxed max-w-xl">
              {SITE_META.heroDescription}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[18px] font-medium cursor-pointer shadow-sm"
              >
                <span>Explore Malavi Group</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#verticals')}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-ivory/95 text-forest border border-sand hover:bg-sand/50 transition-colors text-[18px] font-medium cursor-pointer"
              >
                <span>Discover Our Businesses</span>
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            className="hero-stagger mt-12 inline-flex items-center gap-3 text-[15px] uppercase tracking-[0.18em] font-semibold text-forest/85 hover:text-forest transition-colors cursor-pointer self-start"
          >
            <ArrowDown className="w-5 h-5 animate-bounce" />
            <span>Scroll to Discover</span>
          </button>
        </div>
      </section>

      {/* 2. OVERVIEW EDITORIAL BOX (Below Hero — matching reference layout) */}
      <section
        id="about"
        className="reveal-section py-16 md:py-24 bg-ivory border-y border-sand relative overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 120 V60 A50 50 0 0 1 110 60 V120' fill='none' stroke='%23DED2BE' stroke-width='1' opacity='0.45'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px',
        }}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 md:px-12">
          <div className="bg-white border-y border-champagne px-6 sm:px-12 lg:px-16 py-12 md:py-16 shadow-sm">
            {/* Top Split Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start justify-between">
              <div className="lg:col-span-6">
                <p className="font-sans text-[15px] uppercase tracking-[0.2em] text-champagne font-semibold mb-3">
                  Established {SITE_META.establishedYear} · Founder {SITE_META.founder}
                </p>
                <h2 className="font-serif text-[40px] sm:text-[48px] lg:text-[54px] text-forest font-semibold leading-[1.08]">
                  More Than Spaces.
                  <br />
                  A Vision Built Around{' '}
                  <span className="italic text-champagne font-normal">Possibilities.</span>
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pl-8">
                <p className="font-sans text-[18px] md:text-[19px] text-forest/85 leading-relaxed mb-7">
                  <strong className="text-forest font-semibold">Malavi Group</strong> brings
                  together real estate development, contracting execution, and{' '}
                  <strong className="text-forest font-semibold">CASA NXT</strong> villa stays
                  across Nashik, Chhatrapati Sambhaji Nagar, and soon Pune.
                </p>

                <Link to="/contact" className="common-bt">
                  <span className="common-bt-inner">
                    <span>Enquire Now</span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Bottom 4-Zone Editorial Grid */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Col 1: 2 Stacked Ivory Blocks */}
              <div className="lg:col-span-2 flex flex-row lg:flex-col gap-5">
                <div className="bg-ivory p-5 flex-1 flex flex-col justify-center">
                  <span className="font-serif text-[36px] font-semibold text-forest leading-none">
                    2000
                  </span>
                  <p className="font-sans text-[16px] font-semibold text-forest mt-2 leading-snug">
                    Year Established
                  </p>
                </div>

                <div className="bg-ivory p-5 flex-1 flex flex-col justify-center">
                  <span className="font-serif text-[36px] font-semibold text-forest leading-none">
                    01
                  </span>
                  <p className="font-sans text-[16px] font-semibold text-forest mt-2 leading-snug">
                    Developers &amp; Builders
                  </p>
                </div>
              </div>

              {/* Col 2: Portrait Architectural Card */}
              <div className="lg:col-span-3 relative overflow-hidden min-h-[280px] group">
                <img
                  src="/images/brand-intro.jpg"
                  alt="Visual reference of a contemporary limestone and glass building surrounded by mature green trees"
                  className="clip-reveal motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(38,63,50,0) 40%, rgba(38,63,50,0.86) 100%)',
                  }}
                >
                  <h3 className="font-serif text-[23px] text-ivory leading-tight">
                    Nashik · Chhatrapati Sambhaji Nagar
                  </h3>
                  <span className="font-sans text-[14px] text-champagne font-semibold mt-1 text-right">
                    Launching Soon in Pune
                  </span>
                </div>
              </div>

              {/* Col 3: 2 Stacked Ivory Blocks */}
              <div className="lg:col-span-2 flex flex-row lg:flex-col gap-5">
                <div className="bg-ivory p-5 flex-1 flex flex-col justify-center">
                  <span className="font-serif text-[36px] font-semibold text-forest leading-none">
                    02
                  </span>
                  <p className="font-sans text-[16px] font-semibold text-forest mt-2 leading-snug">
                    Contracting &amp; Civil Works
                  </p>
                </div>

                <div className="bg-ivory p-5 flex-1 flex flex-col justify-center">
                  <span className="font-serif text-[36px] font-semibold text-forest leading-none">
                    03
                  </span>
                  <p className="font-sans text-[16px] font-semibold text-forest mt-2 leading-snug">
                    CASA NXT · Home Stay
                  </p>
                </div>
              </div>

              {/* Col 4: Wide Experience Card with Gold Play Badge */}
              <div className="lg:col-span-5 relative overflow-hidden min-h-[280px] group">
                <button
                  type="button"
                  onClick={() => scrollToSection('#verticals')}
                  className="block w-full h-full relative text-left cursor-pointer"
                >
                  <img
                    src="/images/approach-lounge.jpg"
                    alt="Visual reference of a warm architectural indoor-outdoor timber terrace lounge"
                    className="clip-reveal motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(38,63,50,0.08) 0%, rgba(38,63,50,0.82) 100%)',
                    }}
                  >
                    <div className="mb-auto mt-auto w-14 h-14 rounded-full bg-champagne flex items-center justify-center text-ivory shadow-md transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-ivory ml-0.5" />
                    </div>
                    <h3 className="font-serif text-[26px] sm:text-[28px] text-ivory leading-snug max-w-sm">
                      Experience Malavi Group — Building Spaces That Matter
                    </h3>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR BUSINESS VERTICALS (Expand-on-Hover Editorial Layout) */}
      <section id="verticals" className="py-20 md:py-28 bg-ivory border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Editorial Masthead Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-sand mb-14">
            <div className="lg:col-span-7">
              <p className="font-sans text-[16px] uppercase tracking-[0.22em] text-champagne font-semibold mb-3">
                Our Business Verticals
              </p>
              <h2 className="font-serif text-[46px] sm:text-[58px] lg:text-[66px] text-forest uppercase leading-[0.98] tracking-tight">
                Spaces of
                <br />
                Distinction
              </h2>
            </div>

            <div className="lg:col-span-3">
              <div className="w-10 h-[1px] bg-forest/40 mb-4" />
              <p className="font-sans text-[16px] uppercase tracking-[0.12em] text-olive-deep leading-relaxed">
                Three integrated divisions shaped for modern living, building, and stays.
              </p>
            </div>

            <div className="lg:col-span-2 lg:border-l lg:border-sand lg:pl-6">
              <p className="font-sans text-[15px] uppercase tracking-[0.18em] text-forest font-semibold leading-loose">
                People
                <br />
                Places
                <br />
                Possibilities
              </p>
            </div>
          </div>

          {/* Expand-on-Hover Editorial Gallery (larsen66/image-gallery style) */}
          <div
            className="flex flex-col lg:flex-row gap-5 lg:h-[580px]"
            onMouseLeave={() => setHoveredVerticalId(null)}
          >
            {VERTICALS.map((vertical) => {
              const isExpanded = hoveredVerticalId === vertical.id;
              const isAnyHovered = hoveredVerticalId !== null;

              return (
                <article
                  key={vertical.id}
                  onMouseEnter={() => setHoveredVerticalId(vertical.id)}
                  onFocus={() => setHoveredVerticalId(vertical.id)}
                  onClick={() =>
                    setHoveredVerticalId(isExpanded ? null : vertical.id)
                  }
                  tabIndex={0}
                  className={`vertical-card group relative overflow-hidden border border-sand bg-ivory-soft shadow-sm transition-[flex] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col lg:flex-row ${
                    isExpanded
                      ? 'lg:flex-[3]'
                      : isAnyHovered
                      ? 'lg:flex-[0.8]'
                      : 'lg:flex-1'
                  }`}
                >
                  {/* Image Half (stays anchored on left so middle-card hover never jumps) */}
                  <div
                    className={`relative overflow-hidden shrink-0 transition-[width,height] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isExpanded
                        ? 'h-[250px] lg:h-full w-full lg:w-[42%]'
                        : 'h-[320px] lg:h-full w-full'
                    }`}
                  >
                    <img
                      src={vertical.image}
                      alt={vertical.imageAlt}
                      className="motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Resting State Overlay: Image + Number + Heading + Quick Enquire */}
                    <div
                      className={`absolute inset-0 flex flex-col justify-between p-5 sm:p-6 transition-opacity duration-400 ${
                        isExpanded ? 'lg:opacity-0 lg:pointer-events-none' : 'opacity-100'
                      }`}
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(24,43,32,0.45) 0%, rgba(38,63,50,0.06) 38%, rgba(24,43,32,0.92) 100%)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-[20px] font-semibold text-champagne drop-shadow-xs">
                          {vertical.number}
                        </span>
                        <Link
                          to={`/contact?vertical=${vertical.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className={`px-3.5 py-1.5 rounded-full bg-ivory/95 backdrop-blur-sm text-forest hover:bg-champagne hover:text-ivory transition-colors text-[11.5px] font-semibold uppercase tracking-[0.12em] shadow-xs ${
                            isAnyHovered && !isExpanded ? 'lg:hidden' : 'inline-flex'
                          }`}
                        >
                          Enquire
                        </Link>
                      </div>

                      <div>
                        <h3
                          className={`font-serif text-ivory uppercase leading-[1.08] transition-all duration-300 ${
                            isAnyHovered && !isExpanded
                              ? 'text-[22px] xl:text-[25px]'
                              : 'text-[28px] sm:text-[32px]'
                          }`}
                        >
                          {vertical.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Info Half (smoothly revealed on hover/tap) */}
                  <div
                    className={`flex flex-col justify-between bg-ivory-soft transition-[width,opacity,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
                      isExpanded
                        ? 'opacity-100 p-5 sm:p-7 lg:w-[58%]'
                        : 'max-h-0 lg:max-h-none lg:w-0 opacity-0 p-0 pointer-events-none'
                    }`}
                  >
                    <div className="min-w-[280px]">
                      <div className="flex items-center justify-between gap-4 mb-2.5">
                        <span className="font-serif text-[20px] font-semibold text-forest border-b-2 border-champagne pb-0.5">
                          Division {vertical.number}
                        </span>

                        <Link
                          to={`/${vertical.id}`}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={vertical.ctaLabel}
                          className="w-10 h-10 rounded-full bg-forest text-ivory hover:bg-champagne transition-colors flex items-center justify-center shrink-0"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <h3 className="font-serif text-[28px] sm:text-[34px] text-forest uppercase leading-[1.04]">
                        {vertical.title}
                      </h3>

                      <p className="font-sans text-[13px] uppercase tracking-[0.13em] text-champagne font-semibold mt-1.5">
                        {vertical.tagline}
                      </p>

                      {/* 3-Column Spec / Capability Strip */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-sand border-y border-sand my-3.5 py-2.5">
                        {vertical.highlights.slice(0, 3).map((item, hIdx) => (
                          <div
                            key={item}
                            className="py-1.5 sm:py-0 sm:px-3 first:sm:pl-0 last:sm:pr-0"
                          >
                            <span className="font-sans text-[11.5px] uppercase tracking-[0.12em] text-olive-deep block mb-0.5">
                              Focus 0{hIdx + 1}
                            </span>
                            <p className="font-sans text-[14px] font-semibold text-forest leading-snug">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>

                      <p className="font-sans text-[15.5px] text-forest/85 leading-relaxed">
                        {vertical.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-sand/70 flex flex-wrap sm:flex-nowrap items-center gap-2.5 min-w-[280px]">
                      <Link
                        to={`/${vertical.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-forest text-ivory hover:bg-forest-light transition-colors text-[12.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap"
                      >
                        <span>{vertical.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        to={`/contact?vertical=${vertical.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-champagne bg-ivory text-forest hover:bg-champagne hover:text-ivory transition-colors text-[12.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap"
                      >
                        <span>Enquire Now</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO (Split Editorial + 3D Stacked Perspective Cards) */}
      <section
        id="portfolio"
        className="reveal-section relative py-24 md:py-32 bg-ivory border-b border-sand overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sand/55 text-[15px] font-medium text-forest mb-5">
                <Leaf className="w-4 h-4 text-forest" />
                <span>Our Portfolio</span>
              </div>

              <h2 className="font-serif text-[50px] sm:text-[62px] lg:text-[70px] text-forest leading-[1.02]">
                Featured
                <br />
                Portfolio
              </h2>

              <p className="font-sans text-[19px] text-forest/85 mt-6 leading-relaxed max-w-md">
                A glimpse into our work — crafted with vision and purpose.
              </p>

              <p className="font-sans text-[15px] text-olive-deep mt-2">
                Nashik &amp; Chhatrapati Sambhaji Nagar · Launching soon in Pune
              </p>

              {/* Subtle Divider */}
              <div className="w-20 h-[1px] bg-sage my-7" />

              {/* Category Filter Pills */}
              <div
                className="flex flex-wrap items-center gap-2 mb-8"
                role="tablist"
                aria-label="Filter portfolio"
              >
                {PORTFOLIO_FILTERS.map(({ label, icon: Icon }) => {
                  const isActive = activeFilter === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveFilter(label);
                        setActivePortfolioIdx(0);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[15px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-forest text-ivory'
                          : 'bg-ivory-soft text-forest border border-sand hover:bg-sand/40'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-forest/45 text-forest hover:bg-forest hover:text-ivory transition-colors text-[17px] font-medium"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Right 3D Cascading Stacked Cards (auto-scrolls every 2s with smooth 3D glide) */}
            <div
              className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[450px] sm:min-h-[530px] lg:min-h-[570px]"
              onMouseEnter={() => setIsPortfolioHovered(true)}
              onMouseLeave={() => setIsPortfolioHovered(false)}
            >
              {/* Subtle Circular Orbital Ring Behind Stack */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute w-[420px] h-[420px] md:w-[500px] md:h-[500px] rounded-full border border-sand/90 pointer-events-none"
              />

              <div className="portfolio-stack-reveal relative w-full max-w-[660px] h-[420px] sm:h-[490px] lg:h-[530px]">
                {filteredPortfolio.map((item, idx) => {
                  const offset =
                    (idx - safePortfolioIdx + filteredPortfolio.length) %
                    filteredPortfolio.length;
                  const isFront = offset === 0;

                  const translateX = offset * 88;
                  const translateY = offset * 8;
                  const scale = 1 - offset * 0.065;
                  const rotateY = isFront ? -3 : -8;
                  const zIndex = filteredPortfolio.length - offset;
                  const opacity = offset > 2 ? 0 : 1 - offset * 0.04;

                  const sharedStyle = {
                    transform: `perspective(1200px) translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                    zIndex,
                    opacity,
                    transition:
                      'transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease, filter 650ms ease',
                  };

                  const sharedClasses =
                    'group absolute left-0 top-0 w-[72%] sm:w-[70%] h-full rounded-[24px] overflow-hidden border border-sand/90 shadow-[0_22px_50px_-14px_rgba(38,63,50,0.26)] will-change-transform';

                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-label={
                        isFront
                          ? `Explore ${item.title} in Portfolio`
                          : `Bring ${item.title} to front`
                      }
                      onClick={() => {
                        if (isFront) {
                          navigate('/portfolio');
                        } else {
                          setActivePortfolioIdx(idx);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (isFront) {
                            navigate('/portfolio');
                          } else {
                            setActivePortfolioIdx(idx);
                          }
                        }
                      }}
                      style={sharedStyle}
                      className={`${sharedClasses} cursor-pointer ${
                        isFront ? '' : 'hover:brightness-105'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                          isFront ? 'scale-100 group-hover:scale-105' : 'scale-105'
                        }`}
                      />

                      {/* Bottom Forest Green Gradient (smoothly reveals when card glides to front) */}
                      <div
                        className={`absolute inset-0 flex flex-col justify-end p-7 sm:p-8 transition-all duration-700 ease-out ${
                          isFront
                            ? 'opacity-100 translate-y-0 delay-150'
                            : 'opacity-0 translate-y-4 pointer-events-none'
                        }`}
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(38,63,50,0) 40%, rgba(38,63,50,0.88) 100%)',
                        }}
                      >
                        <div className="pr-16">
                          <span className="font-sans text-[14px] uppercase tracking-[0.14em] text-champagne font-semibold block mb-1">
                            {item.statusLabel} · {item.locationLabel}
                          </span>
                          <h3 className="font-serif text-[28px] sm:text-[34px] text-ivory leading-tight">
                            {item.title}
                          </h3>
                        </div>

                        {/* Signature Circular Arrow Button redirecting to /portfolio */}
                        <Link
                          to="/portfolio"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Explore ${item.title} in Portfolio`}
                          className="absolute right-6 bottom-6 w-14 h-14 rounded-full bg-forest border-2 border-ivory text-ivory hover:bg-champagne transition-colors flex items-center justify-center shadow-md"
                        >
                          <ArrowUpRight className="w-6 h-6" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Auto-Scroll Progress Indicators */}
              {filteredPortfolio.length > 1 && (
                <div className="mt-6 flex items-center gap-2.5 z-10">
                  {filteredPortfolio.map((item, idx) => {
                    const active = idx === safePortfolioIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePortfolioIdx(idx)}
                        aria-label={`Show ${item.title}`}
                        className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                          active ? 'w-8 bg-forest' : 'w-2.5 bg-sand hover:bg-champagne'
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE OUR LOCATIONS — BOTANICAL NASHIK MAP */}
      <LocationExplorer />

      {/* 6. OUR APPROACH (Split with Horizontal Timeline + Full-Bleed Curved Right Image) */}
      <section id="approach" className="reveal-section relative bg-ivory border-y border-sand overflow-hidden mb-10 md:mb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 py-16 md:py-20 lg:pr-12 flex flex-col justify-center">
            <h2 className="font-serif text-[44px] sm:text-[52px] text-forest">
              Our Approach
            </h2>
            <p className="font-sans text-[19px] text-olive-deep mt-2 mb-12">
              A thoughtful process. A lasting impact.
            </p>

            {/* Horizontal 5-step animated timeline on desktop / vertical on mobile */}
            <div
              className="relative"
              onMouseEnter={() => setIsApproachHovered(true)}
              onMouseLeave={() => setIsApproachHovered(false)}
            >
              {/* Base Connector Line */}
              <div
                aria-hidden="true"
                className="approach-line hidden md:block absolute top-7 left-10 right-10 h-[2px] bg-sand"
              />
              {/* Animated Active Progress Line */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-7 left-10 right-10 h-[2px] overflow-hidden pointer-events-none"
              >
                <div
                  className="h-full bg-champagne transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${(activeApproachIdx / (APPROACH_STEPS.length - 1)) * 100}%`,
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
                {APPROACH_STEPS.map((step, index) => {
                  const Icon = APPROACH_ICONS[index] ?? Compass;
                  const isActive = index === activeApproachIdx;
                  const isCompleted = index < activeApproachIdx;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      onMouseEnter={() => setActiveApproachIdx(index)}
                      onFocus={() => setActiveApproachIdx(index)}
                      onClick={() => setActiveApproachIdx(index)}
                      className="approach-step group flex md:flex-col items-center md:text-center gap-4 md:gap-3 cursor-pointer text-left md:text-center focus-visible:outline-forest"
                    >
                      <div className="relative">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute -inset-2 rounded-full border border-champagne/70 animate-ping"
                            style={{ animationDuration: '2.2s' }}
                          />
                        )}
                        <div
                          className={`relative w-14 h-14 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? 'bg-forest border-champagne text-ivory -translate-y-1.5 scale-110 shadow-md'
                              : isCompleted
                              ? 'bg-ivory border-champagne text-forest'
                              : 'bg-ivory border-sand text-forest/75 group-hover:border-champagne group-hover:-translate-y-1'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      <div>
                        <span
                          className={`font-sans text-[15px] font-semibold block transition-colors duration-300 ${
                            isActive ? 'text-forest' : 'text-champagne'
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3
                          className={`font-serif text-[26px] leading-tight transition-colors duration-300 ${
                            isActive ? 'text-forest font-semibold' : 'text-forest/80'
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Detail Strip */}
              <div className="mt-8 p-5 rounded-2xl bg-ivory-soft border border-sand flex items-center gap-4 transition-all duration-500">
                <span className="font-serif text-[24px] font-semibold text-champagne shrink-0">
                  {APPROACH_STEPS[activeApproachIdx].number}
                </span>
                <p className="font-sans text-[17px] text-forest/90 leading-relaxed">
                  <strong className="text-forest font-semibold">
                    {APPROACH_STEPS[activeApproachIdx].title}:
                  </strong>{' '}
                  {APPROACH_STEPS[activeApproachIdx].description}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Curved Image */}
          <div className="lg:hidden relative min-h-[280px] mb-8">
            <div
              className="w-full h-full overflow-hidden"
              style={{ borderTopLeftRadius: '140px' }}
            >
              <img
                src="/images/approach-lounge.jpg"
                alt="Visual reference of a warm architectural indoor-outdoor timber terrace lounge"
                className="clip-reveal motion-blur-media w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Desktop Full-Bleed Right Curved-Edge Architectural Lounge Photo */}
        <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[41%] overflow-hidden">
          <div
            className="w-full h-full overflow-hidden"
            style={{
              borderTopLeftRadius: '180px',
            }}
          >
            <img
              src="/images/approach-lounge.jpg"
              alt="Visual reference of a warm architectural indoor-outdoor timber terrace lounge"
              className="clip-reveal motion-blur-media w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 7. ABOUT / VALUES & WHY MALAVI GROUP (Sunlit Brick & Vine Backdrop) */}
      <section
        id="values"
        className="reveal-section relative py-5 border-b border-sand overflow-hidden"
      >
        {/* Background Masonry & Trailing Vines */}
        <div className="absolute inset-0">
          <img
            src="/images/brick-vine-bg.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
          />
          {/* Warm Forest-Tinted Scrim for Crisp Readability (no black) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(38,63,50,0.72) 0%, rgba(38,63,50,0.42) 55%, rgba(38,63,50,0.52) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 text-ivory">
              <p className="font-sans text-[16px] uppercase tracking-[0.2em] text-champagne font-semibold mb-2">
                Vision &amp; Values
              </p>
              <h2 className="font-serif text-[42px] sm:text-[48px] text-ivory leading-[1.06]">
                Why Malavi Group
              </h2>
              <p className="font-sans text-[18px] text-ivory/95 mt-3 leading-relaxed">
                Connecting development, construction, and hospitality under shared standards of
                craft, clarity, and care.
              </p>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="value-card relative min-h-[250px] sm:min-h-[270px] flex flex-col justify-center pl-[24%] pr-[13%] py-8 hover:-translate-y-1 transition-transform duration-500"
                >
                  <img
                    src="/images/value-card-bg.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
                  />
                  <div className="relative z-10">
                    <h3 className="font-serif text-[30px] sm:text-[32px] text-forest font-semibold mb-1.5 leading-tight">
                      {val.title}
                    </h3>
                    <p className="font-sans text-[17px] sm:text-[18px] text-forest/90 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT / ENQUIRY + FOREST GREEN BRAND PANEL */}
      <ContactSection />
    </div>
  );
}
