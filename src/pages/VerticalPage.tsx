import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check, MapPin, Leaf, FileDown, Info } from 'lucide-react';
import { SITE_META, VERTICALS, PORTFOLIO_ITEMS, type VerticalSlug } from '../data/siteData';
import ContactSection from '../components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

interface VerticalPageProps {
  slug: VerticalSlug;
}

export default function VerticalPage({ slug }: VerticalPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const vertical = VERTICALS.find((v) => v.id === slug) ?? VERTICALS[0];
  const relatedProjects = PORTFOLIO_ITEMS.filter((p) => p.verticalSlug === vertical.id);
  const otherVerticals = VERTICALS.filter((v) => v.id !== vertical.id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.v-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.utils.toArray<HTMLElement>('.v-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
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
    }, pageRef);

    return () => ctx.revert();
  }, [slug]);

  return (
    <div ref={pageRef} className="bg-ivory text-forest pt-20">
      {/* 1. Split Architectural Hero (matching uploaded reference) */}
      <section className="border-b border-sand bg-ivory">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[620px]">
          {/* Left Warm Ivory Copy Column */}
          <div className="v-hero-stagger lg:col-span-5 px-6 md:px-12 py-14 md:py-20 flex flex-col justify-center">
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
          <div className="v-hero-stagger lg:col-span-7 relative min-h-[340px] lg:min-h-full overflow-hidden">
            <img
              src={vertical.image}
              alt={vertical.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Shifted-Below Editorial Luxury Showcase */}
      <section
        id="vertical-editorial-showcase"
        className="v-reveal border-b border-sand bg-ivory pt-14 pb-16 md:pt-20 md:pb-20"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Top Editorial Masthead */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-sand">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[46px] sm:text-[60px] lg:text-[72px] text-forest uppercase leading-[0.96] tracking-tight">
                {vertical.title}
              </h2>
            </div>

            <div className="lg:col-span-3">
              <div className="w-10 h-[1px] bg-forest/40 mb-3" />
              <p className="font-sans text-[15px] uppercase tracking-[0.12em] text-olive-deep leading-relaxed">
                {vertical.heroDescription}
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

          {/* Main Split Hero Grid */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Far-Left Vertical Index Rail (01 / 02 / 03) */}
            <div className="v-hero-stagger lg:col-span-1 flex lg:flex-col justify-between items-start gap-4 py-1">
              <div className="flex lg:flex-col gap-5">
                {VERTICALS.map((v) => {
                  const isCurrent = v.id === vertical.id;
                  return (
                    <Link
                      key={v.id}
                      to={`/${v.id}`}
                      aria-label={v.title}
                      className={`font-serif text-[22px] transition-colors pb-1 ${
                        isCurrent
                          ? 'text-forest font-semibold border-b-2 border-champagne'
                          : 'text-olive-deep/65 hover:text-forest'
                      }`}
                    >
                      {v.number}
                    </Link>
                  );
                })}
              </div>

              <p className="hidden lg:block font-sans text-[14px] uppercase tracking-[0.14em] text-olive-deep leading-snug">
                Visual
                <br />
                Reference
              </p>
            </div>

            {/* Left Large Architectural Hero Image */}
            <div className="v-hero-stagger lg:col-span-5">
              <div className="arch-image-wrap h-full min-h-[340px] lg:min-h-[470px] border border-sand shadow-sm">
                <img
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  className="motion-blur-media w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Details + 4-Tile Gallery Strip */}
            <div className="v-hero-stagger lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-[36px] sm:text-[44px] text-forest uppercase leading-[1.04]">
                      {vertical.shortTitle}
                    </h2>
                    <p className="font-sans text-[16px] uppercase tracking-[0.16em] text-champagne font-semibold mt-2">
                      {vertical.tagline}
                    </p>
                  </div>

                  <a
                    href="#division-contact"
                    aria-label={`Enquire about ${vertical.title}`}
                    className="w-14 h-14 rounded-full bg-forest text-ivory hover:bg-champagne transition-colors flex items-center justify-center shrink-0 shadow-sm"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </a>
                </div>

                {/* 3-Column Spec / Capability Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-sand border-y border-sand my-7 py-4">
                  {vertical.highlights.slice(0, 3).map((item, idx) => (
                    <div
                      key={item}
                      className="py-2.5 sm:py-0 sm:px-4 first:sm:pl-0 last:sm:pr-0"
                    >
                      <span className="font-sans text-[14px] uppercase tracking-[0.14em] text-olive-deep block mb-1">
                        Focus 0{idx + 1}
                      </span>
                      <p className="font-sans text-[16px] font-semibold text-forest leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom 4-Tile Strip (3 Architectural Previews + 1 Forest Green Action Tile) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-2">
                {[
                  { src: '/images/brand-intro.jpg', alt: 'Architectural facade reference' },
                  { src: '/images/approach-lounge.jpg', alt: 'Interior lounge reference' },
                  { src: vertical.image, alt: vertical.imageAlt },
                ].map((thumb, tIdx) => (
                  <div
                    key={tIdx}
                    className="arch-image-wrap aspect-[3/4] border border-sand overflow-hidden"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}

                <a
                  href="#division-contact"
                  className="aspect-[3/4] bg-forest text-ivory hover:bg-forest-light transition-colors p-4 flex flex-col justify-between"
                >
                  <p className="font-sans text-[14px] uppercase tracking-[0.14em] text-sand leading-relaxed">
                    Architecture
                    <br />
                    Craft
                    <br />
                    Experience
                  </p>
                  <div className="border-t border-ivory/25 pt-3 flex items-center justify-between gap-2">
                    <span className="font-sans text-[15px] font-semibold uppercase tracking-wider">
                      Enquire
                    </span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Division Strip */}
          <div className="mt-10 pt-5 border-t border-sand flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[15px] uppercase tracking-[0.16em] text-olive-deep">
            <span>Malavi Group · Division {vertical.number}</span>
            <div className="flex flex-wrap items-center gap-4">
              {VERTICALS.map((v, i) => (
                <span key={v.id} className="inline-flex items-center gap-4">
                  <Link
                    to={`/${v.id}`}
                    className={
                      v.id === vertical.id
                        ? 'text-forest font-semibold'
                        : 'hover:text-forest transition-colors'
                    }
                  >
                    {v.shortTitle}
                  </Link>
                  {i < VERTICALS.length - 1 && <span aria-hidden="true">/</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Division Introduction & Highlights */}
      <section className="v-reveal py-20 md:py-28 bg-ivory-soft border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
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
                <a
                  href="#division-contact"
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium"
                >
                  <FileDown className="w-5 h-5" />
                  <span>Request Project Brochures (PDF)</span>
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-sand bg-ivory p-8 sm:p-10 shadow-sm">
            <p className="font-sans text-[14px] uppercase tracking-[0.18em] text-champagne font-semibold mb-2">
              Core Pillars · Est. {SITE_META.establishedYear}
            </p>
            <h3 className="font-serif text-[32px] text-forest mb-6">Key Focus Areas</h3>
            <ul className="space-y-4">
              {vertical.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-[18px] text-forest/90">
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

      {/* Services & Capabilities */}
      <section className="v-reveal py-20 md:py-28 bg-ivory border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-sans text-[16px] uppercase tracking-[0.2em] text-champagne font-semibold mb-3">
                Services &amp; Capabilities
              </p>
              <h2 className="font-serif text-[42px] sm:text-[52px] text-forest leading-[1.08]">
                What We Deliver
              </h2>
            </div>
            <p className="font-sans text-[17px] text-olive-deep max-w-md">
              Structured execution and thoughtful design tailored for {vertical.title}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vertical.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="group p-8 md:p-10 rounded-[24px] border border-sand bg-ivory-soft hover:border-champagne hover:shadow-[0_18px_40px_-14px_rgba(38,63,50,0.16)] transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-serif text-[26px] font-semibold text-champagne">
                      0{idx + 1}
                    </span>
                    <span className="w-10 h-[1px] bg-sand group-hover:w-16 group-hover:bg-champagne transition-all duration-500" />
                  </div>
                  <h3 className="font-serif text-[32px] sm:text-[34px] text-forest mb-3">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-[18px] text-forest/85 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Client & Contracting Projects Grid (for Contracting & Construction) */}
          {vertical.clientProjects && vertical.clientProjects.length > 0 && (
            <div className="mt-16 pt-12 border-t border-sand">
              <p className="font-sans text-[15px] uppercase tracking-[0.18em] text-champagne font-semibold mb-2">
                Executed &amp; Ongoing Works
              </p>
              <h3 className="font-serif text-[34px] sm:text-[40px] text-forest mb-8">
                Notable Contracting Projects &amp; Clients
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {vertical.clientProjects.map((cp) => (
                  <div
                    key={cp.name}
                    className="p-6 rounded-2xl bg-ivory-soft border border-sand flex flex-col justify-between"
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

      {/* Related Portfolio / Concept References (Luxury Cards) */}
      <section className="v-reveal py-20 md:py-28 bg-ivory-soft border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-sans text-[16px] uppercase tracking-[0.2em] text-olive-deep font-medium mb-3">
                Visual Reference Concepts · Placeholders
              </p>
              <h2 className="font-serif text-[42px] sm:text-[50px] text-forest leading-[1.08]">
                Illustrative {vertical.shortTitle} Showcase
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium self-start md:self-auto"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {relatedProjects.map((project) => (
              <Link
                key={project.id}
                to={`/portfolio/${project.id}`}
                className="group relative aspect-[16/10] rounded-[24px] overflow-hidden border border-sand shadow-[0_16px_38px_-14px_rgba(38,63,50,0.2)] hover:shadow-[0_24px_48px_-14px_rgba(38,63,50,0.28)] transition-all duration-500 block"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="motion-blur-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Top-Left Status Badge */}
                <span className="absolute top-5 left-5 z-10 inline-flex items-center px-4 py-1.5 rounded-full bg-ivory/95 border border-sand text-[14px] font-semibold text-forest shadow-sm">
                  {project.statusLabel}
                </span>

                {/* Top-Right Circular Arrow Button */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 z-10 w-12 h-12 rounded-full bg-ivory/95 text-forest group-hover:bg-champagne group-hover:text-ivory transition-colors duration-300 flex items-center justify-center shadow-sm"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </span>

                {/* Smooth Forest Green Bottom Gradient */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-7 sm:p-8"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(38,63,50,0) 28%, rgba(38,63,50,0.55) 64%, rgba(38,63,50,0.94) 100%)',
                  }}
                >
                  <span className="font-sans text-[14px] uppercase tracking-[0.14em] text-champagne font-semibold mb-1">
                    {project.locationLabel}
                  </span>
                  <h3 className="font-serif text-[30px] sm:text-[34px] text-ivory leading-tight">
                    {project.title}
                  </h3>
                  <p className="font-sans text-[17px] text-sand mt-2 max-w-xl line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Divisions */}
      <section className="v-reveal py-20 bg-ivory border-b border-sand">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="font-serif text-[38px] sm:text-[42px] text-forest mb-10">
            Explore Other Malavi Group Divisions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherVerticals.map((other) => (
              <Link
                key={other.id}
                to={`/${other.id}`}
                className="group rounded-[24px] border border-sand bg-ivory-soft hover:border-champagne transition-all duration-300 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch shadow-sm"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-sans text-[15px] font-semibold text-champagne">
                      {other.number} — Division
                    </p>
                    <h3 className="font-serif text-[28px] sm:text-[30px] text-forest mt-1 leading-tight">
                      {other.title}
                    </h3>
                    <p className="font-sans text-[16px] text-forest/80 mt-2 leading-relaxed">
                      {other.tagline}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-[16px] font-semibold text-forest group-hover:text-champagne transition-colors">
                    <span>{other.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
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
