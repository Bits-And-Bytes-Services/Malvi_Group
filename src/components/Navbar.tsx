import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

interface NavbarProps {
  onOpenMenu: () => void;
  variant?: "hero" | "solid";
}

export default function Navbar({ onOpenMenu, variant = "solid" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = variant === "hero" && !scrolled;

  const handleAnchor = (hash: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isTransparent
          ? "bg-transparent py-6"
          : "bg-ivory/95 backdrop-blur-md border-b border-sand py-4 shadow-sm"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        {/* Top-left Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center overflow-hidden focus-visible:outline-forest"
          aria-label="Malavi Group Home"
        >
          <img
            src="/images/malavi-logo.jpg"
            alt="Malavi Group"
            className="h-14 md:h-16 w-auto object-contain mix-blend-multiply scale-[1.06]"
          />
        </Link>

        {/* Subpage Centered Links (matching template pages 06-08) */}
        {/* {variant === "solid" && (
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-10 text-[18px] font-medium text-forest"
          >
            <button
              type="button"
              onClick={() => handleAnchor("#about")}
              className="hover:text-champagne transition-colors cursor-pointer"
            >
              About
            </button>
            <Link
              to="/portfolio"
              className={`hover:text-champagne transition-colors ${
                location.pathname.startsWith("/portfolio")
                  ? "text-champagne underline underline-offset-8"
                  : ""
              }`}
            >
              Portfolio
            </Link>
            <button
              type="button"
              onClick={() => handleAnchor("#locations")}
              className="hover:text-champagne transition-colors cursor-pointer"
            >
              Locations
            </button>
          </nav>
        )} */}

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* {variant === "solid" && (
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium"
            >
              Enquire Now
            </Link>
          )} */}

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open full-screen navigation menu"
            className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-[17px] font-semibold tracking-wider transition-all cursor-pointer ${
              isTransparent
                ? "bg-ivory/95 text-forest border border-sand shadow-sm hover:bg-forest hover:text-ivory hover:border-forest"
                : "bg-forest text-ivory hover:bg-forest-light"
            }`}
          >
            <span>MENU</span>
            <span className="flex flex-col gap-1.5 w-5" aria-hidden="true">
              <span className="block h-[2px] w-full bg-current rounded-full" />
              <span className="block h-[2px] w-4/5 ml-auto bg-current rounded-full" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
