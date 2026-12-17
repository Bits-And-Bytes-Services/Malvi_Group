import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { X, ArrowUpRight } from "lucide-react";

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  {
    number: "01",
    label: "Home",
    to: "/",
    previewImage: "/images/hero-architecture.jpg",
    caption: "Building Spaces. Creating Experiences.",
  },
  {
    number: "02",
    label: "About Malavi",
    to: "/#about",
    previewImage: "/images/brand-intro.jpg",
    caption: "Our vision, mission, and integrated values.",
  },
  {
    number: "03",
    label: "Builders & Developers",
    to: "/builders-developers",
    previewImage: "/images/vertical-builders.jpg",
    caption: "Residential and commercial developments.",
  },
  {
    number: "04",
    label: "Construction & Contracts",
    to: "/construction-contracts",
    previewImage: "/images/vertical-construction.jpg",
    caption: "Engineering precision and turnkey execution.",
  },
  {
    number: "05",
    label: "Hospitality & Stays",
    to: "/hospitality-stays",
    previewImage: "/images/vertical-hospitality.jpg",
    caption: "Curated holiday homes and boutique stays.",
  },
  {
    number: "06",
    label: "Our Portfolio",
    to: "/portfolio",
    previewImage: "/images/approach-lounge.jpg",
    caption: "Visual references and project concepts.",
  },
  {
    number: "07",
    label: "Explore Locations",
    to: "/#locations",
    previewImage: "/images/brand-intro.jpg",
    caption: "Interactive illustrative journey map.",
  },
  {
    number: "08",
    label: "Contact",
    to: "/contact",
    previewImage: "/images/approach-lounge.jpg",
    caption: "Connect with Malavi Group.",
  },
  {
    number: "09",
    label: "Enquire Now",
    to: "/contact",
    previewImage: "/images/approach-lounge.jpg",
    caption: "Start a conversation with Malavi Group.",
  },
];

export default function FullScreenMenu({
  isOpen,
  onClose,
}: FullScreenMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLButtonElement | null)[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!prefersReduced && overlayRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" },
        );
        gsap.fromTo(
          linksRef.current.filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: "power3.out",
            delay: 0.06,
            clearProps: "transform,opacity",
          },
        );
        if (previewRef.current) {
          gsap.fromTo(
            previewRef.current,
            { scale: 1.04, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              delay: 0.1,
              clearProps: "transform,opacity",
            },
          );
        }
      }, overlayRef);
      return () => {
        ctx.revert();
        document.body.style.overflow = "";
      };
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNavigate = (to: string) => {
    onClose();
    if (to.startsWith("/#")) {
      const hash = to.slice(1);
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      navigate(to);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const activeItem = MENU_LINKS[activeIndex] ?? MENU_LINKS[0];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 bg-ivory text-forest flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden"
    >
      {/* Left Navigation Panel (45% width on desktop, full height) */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between px-6 sm:px-10 md:px-14 py-8 md:py-10 bg-ivory border-r border-sand min-h-screen lg:min-h-0 lg:overflow-y-auto">
        {/* Top Bar: Logo + Crisp Close Control */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-sand/70">
          <div className="overflow-hidden">
            <img
              src="/images/malavi-logo.jpg"
              alt="Malavi Group"
              className="h-14 md:h-16 w-auto object-contain mix-blend-multiply scale-[1.06]"
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-sand bg-ivory-soft text-forest hover:bg-forest hover:text-ivory hover:border-forest transition-all duration-300 cursor-pointer text-[16px] font-medium"
          >
            <span>CLOSE</span>
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Numbered Links */}
        <nav
          className="my-auto py-8 flex flex-col gap-1"
          aria-label="Full-screen menu links"
        >
          {MENU_LINKS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.number}
                ref={(el) => {
                  linksRef.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => handleNavigate(item.to)}
                className="group flex items-center gap-4 py-2.5 text-left border-b border-sand/60 hover:border-champagne transition-colors cursor-pointer"
              >
                <span className="font-sans text-[15px] font-semibold text-champagne min-w-[2rem]">
                  {item.number}
                </span>
                <span
                  className={`font-serif text-[24px] sm:text-[28px] xl:text-[31px] leading-[1.15] transition-all duration-300 ${
                    isActive
                      ? "text-forest italic translate-x-1.5"
                      : "text-forest/85 group-hover:text-forest group-hover:translate-x-1"
                  }`}
                >
                  {item.label}
                </span>
                <ArrowUpRight
                  className={`w-5 h-5 ml-auto shrink-0 transition-all duration-300 ${
                    isActive
                      ? "text-champagne translate-x-0 opacity-100"
                      : "text-olive opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Bottom Caption */}
        <div className="pt-4 border-t border-sand/70 flex items-center justify-between gap-4 text-[15px] text-olive-deep">
          <span>Building Spaces. Creating Experiences.</span>
          <span className="text-champagne font-medium">Malavi Group</span>
        </div>
      </div>

      {/* Right Full-Bleed Architectural Image Preview Panel (55% width on desktop) */}
      <div
        ref={previewRef}
        className="hidden lg:block lg:w-[55%] relative h-full overflow-hidden bg-sand/30"
      >
        <img
          key={activeItem.previewImage}
          src={activeItem.previewImage}
          alt={activeItem.label}
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Forest Green Bottom Caption Overlay */}
        <div
          className="absolute inset-x-0 bottom-0 p-10 xl:p-12 flex items-end justify-between gap-6"
          style={{
            background:
              "linear-gradient(180deg, rgba(38,63,50,0) 0%, rgba(38,63,50,0.88) 100%)",
          }}
        >
          <div>
            <span className="font-sans text-[14px] uppercase tracking-[0.18em] text-champagne font-semibold block mb-1">
              {activeItem.number} · Visual Reference
            </span>
            <p className="font-serif text-[36px] text-ivory leading-tight">
              {activeItem.label}
            </p>
            <p className="font-sans text-[18px] text-sand mt-1.5">
              {activeItem.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
