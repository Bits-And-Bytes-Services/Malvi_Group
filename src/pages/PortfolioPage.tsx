import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type ProjectStage,
} from '../data/siteData';

const FILTERS: PortfolioCategory[] = [
  'All Projects',
  'Developments',
  'Construction',
  'Hospitality',
];

const STAGES: ProjectStage[] = ['All', 'Ongoing', 'Completed', 'Upcoming'];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All Projects');
  const [activeStage, setActiveStage] = useState<ProjectStage>('All');

  const items = PORTFOLIO_ITEMS.filter((item) => {
    const matchCategory =
      activeFilter === 'All Projects' || item.category === activeFilter;
    const matchStage = activeStage === 'All' || item.stage === activeStage;
    return matchCategory && matchStage;
  });

  return (
    <div className="bg-ivory text-forest pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="font-sans text-[16px] uppercase tracking-[0.2em] text-olive-deep font-medium mb-3">
            Nashik · Chhatrapati Sambhaji Nagar · Launching Soon in Pune
          </p>
          <h1 className="font-serif text-[48px] sm:text-[60px] lg:text-[68px] text-forest leading-[1.06]">
            Our Portfolio
          </h1>
          <p className="font-sans text-[19px] text-forest/85 mt-5 leading-relaxed">
            Explore ongoing and completed developments, contracting works, and CASA NXT villa
            stays by Malavi Group.
          </p>
        </div>

        {/* Visual Reference & Pending Specs Notice */}
        <div className="mb-10 p-6 rounded-2xl bg-ivory-soft border border-sand flex items-start gap-4">
          <Info className="w-6 h-6 text-champagne shrink-0 mt-0.5" />
          <p className="font-sans text-[17px] text-forest/90 leading-relaxed">
            Showing verified Malvi Group projects across Nashik and Maharashtra. Architectural
            photography is displayed as visual reference while site media, technical specs, and
            RERA registration numbers are being finalized.
          </p>
        </div>

        {/* Category + Stage Filter Bars */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12">
          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Portfolio categories">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-6 py-3 rounded-full text-[17px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-forest text-ivory'
                      : 'bg-ivory-soft text-forest border border-sand hover:bg-sand/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Separate Ongoing / Completed / Upcoming Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-ivory-soft border border-sand self-start"
            role="tablist"
            aria-label="Project status filter"
          >
            {STAGES.map((stage) => {
              const active = activeStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStage(stage)}
                  className={`px-5 py-2 rounded-full text-[16px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-champagne text-ivory'
                      : 'text-forest hover:bg-sand/40'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid or Empty Upcoming State */}
        {items.length === 0 ? (
          <div className="p-12 rounded-3xl border border-sand bg-ivory-soft text-center">
            <h2 className="font-serif text-[34px] text-forest">
              Upcoming {activeFilter !== 'All Projects' ? activeFilter : ''} Projects
            </h2>
            <p className="font-sans text-[18px] text-olive-deep mt-3 max-w-xl mx-auto">
              New announcements for Nashik, Chhatrapati Sambhaji Nagar, and our upcoming Pune
              launch will be published here soon.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium"
            >
              <span>Enquire for Early Updates</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {items.map((item) => (
              <article
                key={item.id}
                className="group rounded-3xl overflow-hidden border border-sand bg-ivory-soft shadow-sm flex flex-col"
              >
                <Link to={`/portfolio/${item.id}`} className="arch-image-wrap aspect-[16/10] block">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="p-8 md:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="font-sans text-[16px] font-semibold uppercase tracking-[0.14em] text-champagne">
                        {item.category} · {item.propertyType}
                      </span>
                      <span className="font-sans text-[15px] px-3.5 py-1 rounded-full bg-sand/50 text-forest font-medium">
                        {item.statusLabel}
                      </span>
                    </div>

                    <h2 className="font-serif text-[34px] text-forest leading-tight">
                      {item.title}
                    </h2>

                    <p className="font-sans text-[17px] text-olive-deep mt-2">
                      {item.locationLabel}
                    </p>

                    <p className="font-sans text-[18px] text-forest/85 mt-4 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-sand">
                    <Link
                      to={`/portfolio/${item.id}`}
                      className="inline-flex items-center gap-2.5 text-[18px] font-semibold text-forest group-hover:text-champagne transition-colors"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
