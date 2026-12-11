import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info, FileDown } from 'lucide-react';
import { PORTFOLIO_ITEMS, VERTICALS } from '../data/siteData';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = PORTFOLIO_ITEMS.find((p) => p.id === id) ?? PORTFOLIO_ITEMS[0];
  const vertical = VERTICALS.find((v) => v.id === project.verticalSlug) ?? VERTICALS[0];

  return (
    <div className="bg-ivory text-forest pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2.5 text-[18px] font-medium text-forest hover:text-champagne transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="font-sans text-[16px] font-semibold uppercase tracking-[0.16em] text-champagne">
            {project.category} · {project.propertyType}
          </span>
          <span className="font-sans text-[15px] px-4 py-1 rounded-full bg-sand/60 text-forest font-medium">
            {project.statusLabel}
          </span>
        </div>

        <h1 className="font-serif text-[46px] sm:text-[58px] lg:text-[66px] text-forest leading-[1.06]">
          {project.title}
        </h1>
        <p className="font-sans text-[19px] text-olive-deep mt-3">{project.locationLabel}</p>

        {/* Hero Image */}
        <div className="mt-10 rounded-3xl overflow-hidden border border-sand aspect-[16/9] shadow-sm">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Scope Notice */}
        <div className="mt-8 p-6 rounded-2xl bg-ivory-soft border border-sand flex items-start gap-4">
          <Info className="w-6 h-6 text-champagne shrink-0 mt-0.5" />
          <p className="font-sans text-[17px] text-forest/90 leading-relaxed">
            {project.scopeNote}
          </p>
        </div>

        {/* Details Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[36px] text-forest mb-4">Project Overview</h2>
            <p className="font-sans text-[19px] text-forest/85 leading-relaxed">
              {project.overview}
            </p>
            {project.reraNote && (
              <p className="mt-5 font-sans text-[17px] text-olive-deep bg-ivory-soft p-4 rounded-xl border border-sand">
                <strong>RERA Compliance:</strong> {project.reraNote}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-sand bg-ivory-soft p-8">
            <h3 className="font-serif text-[30px] text-forest mb-5">Project Summary</h3>
            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[18px] text-forest/90">
                  <Check className="w-5 h-5 text-champagne shrink-0 mt-1" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-sand flex flex-col gap-3">
              {project.category === 'Developments' && (
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-champagne text-ivory hover:bg-forest transition-colors text-[18px] font-medium"
                >
                  <FileDown className="w-5 h-5" />
                  <span>Request Brochure (PDF)</span>
                </Link>
              )}
              <Link
                to={`/${vertical.id}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[18px] font-medium"
              >
                <span>Explore {vertical.title}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-forest/30 bg-ivory text-forest hover:bg-sand/40 transition-colors text-[18px] font-medium"
              >
                <span>Enquire With Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
