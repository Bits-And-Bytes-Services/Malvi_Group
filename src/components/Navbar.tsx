import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onOpenMenu: () => void;
  variant?: 'hero' | 'solid';
}

export default function Navbar({ onOpenMenu, variant = 'solid' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = variant === 'hero' && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent py-6'
          : 'bg-ivory/95 backdrop-blur-md border-b border-sand py-4 shadow-sm'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        {/* Top-left Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center focus-visible:outline-forest"
          aria-label="Malavi Group Home"
        >
          <img
            src="/images/malavi-logo.png"
            alt="Malavi Group"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Right Menu Trigger */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open full-screen navigation menu"
          className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-[17px] font-semibold tracking-wider transition-all cursor-pointer ${
            isTransparent
              ? 'bg-ivory/95 text-forest border border-sand shadow-sm hover:bg-forest hover:text-ivory hover:border-forest'
              : 'bg-forest text-ivory hover:bg-forest-light'
          }`}
        >
          <span>MENU</span>
          <span className="flex flex-col gap-1.5 w-5" aria-hidden="true">
            <span className="block h-[2px] w-full bg-current rounded-full" />
            <span className="block h-[2px] w-4/5 ml-auto bg-current rounded-full" />
          </span>
        </button>
      </div>
    </header>
  );
}
