import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileDown, FileText, MapPin, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/siteData';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject?: PortfolioItem;
  allowProjectSwitch?: boolean;
}

export default function BrochureModal({
  isOpen,
  onClose,
  initialProject,
  allowProjectSwitch = false,
}: BrochureModalProps) {
  const projectsWithBrochures = PORTFOLIO_ITEMS.filter((p) => Boolean(p.brochurePdf));
  const [selectedProject, setSelectedProject] = useState<PortfolioItem>(
    initialProject ?? projectsWithBrochures[0] ?? PORTFOLIO_ITEMS[0]
  );

  useEffect(() => {
    if (isOpen) {
      setSelectedProject(initialProject ?? projectsWithBrochures[0] ?? PORTFOLIO_ITEMS[0]);
    }
  }, [isOpen, initialProject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfHref = selectedProject.brochurePdf ? encodeURI(selectedProject.brochurePdf) : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241811]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedProject.title} Brochure`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-ivory border border-sand shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-sand bg-ivory-soft sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-forest text-ivory flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-champagne font-semibold">
                Project Brochure
              </p>
              <h3 className="font-serif text-[22px] sm:text-[26px] text-forest leading-tight">
                {selectedProject.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close brochure modal"
            className="w-10 h-10 rounded-full border border-sand bg-ivory text-forest hover:bg-forest hover:text-ivory transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Optional Project Switcher when opened from VerticalPage */}
        {allowProjectSwitch && projectsWithBrochures.length > 1 && (
          <div className="px-6 sm:px-8 pt-4 flex flex-wrap gap-2">
            {projectsWithBrochures.map((proj) => {
              const active = proj.id === selectedProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-forest text-ivory'
                      : 'bg-ivory-soft text-forest border border-sand hover:border-champagne'
                  }`}
                >
                  {proj.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Modal Body: Left Project Image + Right Brochure Actions & Preview */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Left Project Photo */}
          <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-sand min-h-[240px] md:min-h-[340px]">
            <img
              src={selectedProject.image}
              alt={selectedProject.imageAlt}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#241811]/85 via-transparent to-transparent flex flex-col justify-between p-4"
              aria-hidden="true"
            >
              <span className="self-start px-3 py-1 rounded-full bg-ivory/95 text-forest text-[11px] font-semibold">
                {selectedProject.statusLabel}
              </span>
              <div>
                <p className="inline-flex items-center gap-1.5 text-ivory/90 text-[12px]">
                  <MapPin className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>{selectedProject.locationLabel}</span>
                </p>
                <p className="font-serif text-[22px] text-ivory leading-tight mt-0.5">
                  {selectedProject.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Brochure Info & PDF Actions */}
          <div className="md:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-champagne font-semibold">
                {selectedProject.propertyType}
              </p>
              <h4 className="font-serif text-[26px] text-forest mt-1 leading-snug">
                {selectedProject.brochureTitle ?? `${selectedProject.title} — Official Brochure`}
              </h4>
              <p className="font-sans text-[14.5px] text-forest/85 mt-2.5 leading-relaxed">
                {selectedProject.overview}
              </p>

              {pdfHref ? (
                <div className="mt-4 rounded-xl overflow-hidden border border-sand bg-ivory-soft">
                  <iframe
                    src={`${pdfHref}#toolbar=0&navpanes=0`}
                    title={selectedProject.brochureTitle ?? selectedProject.title}
                    className="w-full h-[180px] sm:h-[210px] border-0"
                  />
                </div>
              ) : (
                <div className="mt-4 p-4 rounded-xl bg-ivory-soft border border-sand text-[14px] text-olive-deep">
                  The downloadable PDF brochure for <strong>{selectedProject.title}</strong> is
                  available upon enquiry with our team.
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-sand">
              {pdfHref ? (
                <>
                  <a
                    href={pdfHref}
                    download
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[14.5px] font-semibold"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download Brochure (PDF)</span>
                  </a>
                  <a
                    href={pdfHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-sand bg-ivory-soft text-forest hover:border-champagne transition-colors text-[14px] font-medium"
                  >
                    <span>Open Full PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </>
              ) : (
                <Link
                  to={`/contact?vertical=${selectedProject.verticalSlug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[14.5px] font-semibold"
                >
                  <span>Request via Enquiry Desk</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
