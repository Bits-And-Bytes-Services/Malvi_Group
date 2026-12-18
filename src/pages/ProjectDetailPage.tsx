import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  FileDown,
  Info,
  Leaf,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PORTFOLIO_ITEMS, SITE_META, VERTICALS } from '../data/siteData';
import BrochureModal from '../components/BrochureModal';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const currentIndex = Math.max(
    0,
    PORTFOLIO_ITEMS.findIndex((p) => p.id === id)
  );
  const project = PORTFOLIO_ITEMS[currentIndex] ?? PORTFOLIO_ITEMS[0];
  const vertical = VERTICALS.find((v) => v.id === project.verticalSlug) ?? VERTICALS[0];

  const prevProject =
    PORTFOLIO_ITEMS[(currentIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length];
  const nextProject = PORTFOLIO_ITEMS[(currentIndex + 1) % PORTFOLIO_ITEMS.length];

  const relatedProjects = PORTFOLIO_ITEMS.filter((p) => p.id !== project.id).slice(0, 2);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [brochureOpen, setBrochureOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.detail-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.id]);

  return (
    <div ref={pageRef} className="bg-ivory text-forest pb-24">
      {/* 1. TOP HERO IMAGE PLACEMENT (Clean Edge-to-Edge Banner) */}
      <section className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] overflow-hidden border-b border-sand">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#16271D]/45 via-transparent to-[#16271D]/45"
          aria-hidden="true"
        />

        {/* Floating Top Breadcrumb + Quick Prev/Next Bar */}
        <div className="absolute top-24 sm:top-28 inset-x-0 z-10">
          <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ivory/92 backdrop-blur-sm border border-sand text-[14px] font-medium text-forest hover:border-champagne hover:bg-ivory transition-colors shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-ivory/92 backdrop-blur-sm border border-sand shadow-sm">
              <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-olive-deep font-semibold">
                Project 0{currentIndex + 1} / 0{PORTFOLIO_ITEMS.length}
              </span>
              <div className="inline-flex items-center gap-1">
                <Link
                  to={`/portfolio/${prevProject.id}`}
                  aria-label={`Previous project: ${prevProject.title}`}
                  className="w-7 h-7 rounded-full border border-sand bg-ivory flex items-center justify-center text-forest hover:bg-forest hover:text-ivory transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={`/portfolio/${nextProject.id}`}
                  aria-label={`Next project: ${nextProject.title}`}
                  className="w-7 h-7 rounded-full border border-sand bg-ivory flex items-center justify-center text-forest hover:bg-forest hover:text-ivory transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Reference Tag */}
        <div className="absolute bottom-5 inset-x-0 z-10">
          <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex justify-end">
            <span className="px-4 py-1.5 rounded-full bg-[#182B20]/85 backdrop-blur-sm border border-ivory/20 text-ivory text-[12.5px]">
              Visual Architectural Reference
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-6 md:px-10 pt-10">
        {/* Project Editorial Title Block (cleanly below the hero image) */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-sand">
          <div className="lg:col-span-8">
            <div className="detail-stagger flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory-soft border border-sand text-[12px] font-semibold uppercase tracking-[0.14em] text-champagne">
                <Leaf className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-forest text-ivory text-[12px] font-medium">
                {project.statusLabel}
              </span>
            </div>

            <h1 className="detail-stagger font-serif text-[44px] sm:text-[58px] lg:text-[66px] text-forest leading-[1.02] tracking-[-0.02em]">
              {project.title}
            </h1>

            <p className="detail-stagger inline-flex items-center gap-2 font-sans text-[16.5px] sm:text-[18px] text-olive-deep mt-3">
              <MapPin className="w-4 h-4 text-champagne shrink-0" />
              <span>{project.locationLabel}</span>
            </p>
          </div>

          <div className="lg:col-span-4 detail-stagger lg:text-right">
            <p className="font-sans text-[12px] uppercase tracking-[0.18em] text-olive-deep">
              Developed By
            </p>
            <p className="font-serif text-[26px] text-forest mt-0.5">{SITE_META.brandName}</p>
          </div>
        </header>

        {/* 4-Column Quick Specs Strip */}
        <div className="detail-stagger mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-ivory-soft border border-sand p-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-olive-deep">
              Category
            </p>
            <p className="font-serif text-[23px] text-forest mt-1">{project.category}</p>
          </div>
          <div className="rounded-2xl bg-ivory-soft border border-sand p-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-olive-deep">
              Property Type
            </p>
            <p className="font-serif text-[23px] text-forest mt-1 leading-tight">
              {project.propertyType}
            </p>
          </div>
          <div className="rounded-2xl bg-ivory-soft border border-sand p-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-olive-deep">
              Current Stage
            </p>
            <p className="font-serif text-[23px] text-champagne mt-1">{project.stage}</p>
          </div>
          <Link
            to={`/${vertical.id}`}
            className="rounded-2xl bg-ivory-soft border border-sand p-5 hover:border-champagne transition-colors group block"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-olive-deep">
              Business Vertical
            </p>
            <p className="font-serif text-[23px] text-forest mt-1 inline-flex items-center gap-2 group-hover:text-champagne transition-colors">
              <span>{vertical.shortTitle}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </p>
          </Link>
        </div>

        {/* Main 2-Column Overview + Deep Forest Summary Card */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="rounded-[22px] bg-ivory-soft border border-sand p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-champagne font-semibold mb-3">
                <Building2 className="w-4 h-4" />
                <span>About This Project</span>
              </div>
              <h2 className="font-serif text-[34px] sm:text-[40px] text-forest leading-tight mb-4">
                Project Overview
              </h2>
              <p className="font-sans text-[17px] sm:text-[18px] text-forest/85 leading-[1.8]">
                {project.overview}
              </p>
            </div>

            {project.reraNote && (
              <div className="rounded-2xl bg-ivory-soft border border-champagne/40 p-6 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-[22px] text-forest">RERA Compliance</h3>
                  <p className="font-sans text-[15.5px] text-olive-deep mt-1 leading-relaxed">
                    {project.reraNote}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-ivory-soft/80 border border-sand p-5 sm:p-6 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
              <p className="font-sans text-[15px] text-forest/80 leading-relaxed">
                {project.scopeNote}
              </p>
            </div>
          </div>

          {/* Right Deep Forest Green Sticky Summary Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-[24px] bg-[#182B20] text-ivory p-7 sm:p-9 border border-champagne/30 shadow-xl">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-champagne font-semibold">
              Key Highlights
            </p>
            <h3 className="font-serif text-[32px] text-ivory mt-1.5 mb-6">Project Summary</h3>

            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-[15.5px] text-ivory/90 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-champagne/20 border border-champagne/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-champagne" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-ivory/15 flex flex-col gap-3">
              {project.category === 'Developments' && (
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-champagne text-ivory hover:bg-champagne/90 transition-colors text-[15.5px] font-medium cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Request Brochure (PDF)</span>
                </button>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-ivory text-forest hover:bg-[#e9d7a5] transition-colors text-[15.5px] font-semibold"
              >
                <span>Enquire With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to={`/${vertical.id}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-ivory/25 bg-ivory/5 text-ivory hover:bg-ivory/15 transition-colors text-[15px] font-medium"
              >
                <span>Explore {vertical.title}</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* More Projects Strip */}
        <section className="mt-16 pt-12 border-t border-sand">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <p className="font-sans text-[12px] uppercase tracking-[0.2em] text-olive-deep font-semibold">
                Continue Exploring
              </p>
              <h2 className="font-serif text-[34px] sm:text-[40px] text-forest mt-1">
                More Projects
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-forest hover:text-champagne transition-colors"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/portfolio/${rel.id}`}
                className="group relative rounded-[20px] overflow-hidden border border-sand aspect-[16/10] block shadow-sm hover:shadow-xl transition-all duration-400"
              >
                <img
                  src={rel.image}
                  alt={rel.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#16271D]/88 via-[#16271D]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-ivory/92 text-forest text-[11.5px] font-semibold">
                  {rel.statusLabel}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[28px] text-ivory leading-tight">
                      {rel.title}
                    </h3>
                    <p className="font-sans text-[13.5px] text-ivory/85 mt-1">
                      {rel.locationLabel}
                    </p>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full shrink-0 bg-ivory/15 border border-ivory/75 text-ivory flex items-center justify-center group-hover:bg-ivory group-hover:text-forest transition-colors"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        initialProject={project}
      />
    </div>
  );
}
