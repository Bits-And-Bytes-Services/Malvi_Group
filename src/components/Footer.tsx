import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SITE_META } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const handleAnchor = (hash: string) => {
    navigate('/');
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-content-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.meadow-rise', {
        y: 44,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.to('.meadow-sway', {
        skewX: 1.4,
        scaleY: 1.03,
        transformOrigin: 'bottom center',
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-ivory-soft text-forest border-t border-sand overflow-hidden pt-16 md:pt-20"
    >
      {/* Subtle Architectural Arch Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='140' height='140' viewBox='0 0 140 140' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 140 V70 A55 55 0 0 1 125 70 V140' fill='none' stroke='%23DED2BE' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '140px 140px',
        }}
      />

      {/* Full-Width Multi-Column Editorial Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-28 sm:pb-32 md:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-4">
          {/* Brand Column */}
          <div className="footer-content-stagger md:col-span-4">
            <Link to="/" className="inline-flex items-center overflow-hidden">
              <img
                src="/images/malavi-logo.jpg"
                alt="Malavi Group"
                className="h-20 md:h-24 w-auto object-contain mix-blend-multiply scale-[1.06]"
              />
            </Link>

            <p className="font-serif italic text-[24px] text-champagne mt-4 leading-snug">
              “{SITE_META.tagline}”
            </p>

            {/* Agency Credit: Bits and Bytes Services (OPC) Pvt. Ltd. */}
            <p className="mt-5 font-sans text-[16px] text-forest/90 leading-snug">
              Crafted by{' '}
              <a
                href="https://bitsandbytesservices.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest font-semibold underline decoration-champagne/70 underline-offset-4 hover:text-champagne transition-colors"
              >
                Bits and Bytes Services (OPC) Pvt. Ltd.
              </a>
            </p>
          </div>

          {/* Business Verticals */}
          <div className="footer-content-stagger md:col-span-3">
            <h3 className="font-serif text-[26px] text-forest mb-5 border-b border-sand pb-2">
              Business Verticals
            </h3>
            <ul className="space-y-3.5 text-[17px] font-medium">
              <li>
                <Link
                  to="/builders-developers"
                  className="text-forest/90 hover:text-champagne transition-colors inline-flex items-center gap-2"
                >
                  <span>Developers &amp; Builders</span>
                  <ArrowUpRight className="w-4 h-4 text-champagne" />
                </Link>
              </li>
              <li>
                <Link
                  to="/construction-contracts"
                  className="text-forest/90 hover:text-champagne transition-colors inline-flex items-center gap-2"
                >
                  <span>Contracting &amp; Construction</span>
                  <ArrowUpRight className="w-4 h-4 text-champagne" />
                </Link>
              </li>
              <li>
                <Link
                  to="/hospitality-stays"
                  className="text-forest/90 hover:text-champagne transition-colors inline-flex items-center gap-2"
                >
                  <span>CASA NXT · Home Stay</span>
                  <ArrowUpRight className="w-4 h-4 text-champagne" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore Links */}
          <div className="footer-content-stagger md:col-span-2">
            <h3 className="font-serif text-[26px] text-forest mb-5 border-b border-sand pb-2">
              Explore
            </h3>
            <ul className="space-y-3.5 text-[17px] font-medium">
              <li>
                <Link to="/portfolio" className="text-forest/90 hover:text-champagne transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('#locations')}
                  className="text-forest/90 hover:text-champagne transition-colors cursor-pointer text-left"
                >
                  Locations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('#approach')}
                  className="text-forest/90 hover:text-champagne transition-colors cursor-pointer text-left"
                >
                  Our Approach
                </button>
              </li>
              <li>
                <Link to="/contact" className="text-forest/90 hover:text-champagne transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Connected / Subscribe */}
          <div className="footer-content-stagger md:col-span-3">
            <h3 className="font-serif text-[26px] text-forest mb-5 border-b border-sand pb-2">
              Stay Connected
            </h3>
            <p className="font-sans text-[16px] text-olive-deep mb-4 leading-relaxed">
              Receive announcements on upcoming developments and curated stays.
            </p>

            {subscribed ? (
              <div className="px-4 py-3 rounded-xl bg-ivory border border-sage text-[16px] text-forest font-medium">
                Thank you — updates will be shared once live.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center p-1.5 rounded-full bg-ivory border border-sand shadow-sm focus-within:border-forest transition-colors"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address for updates
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 min-w-0 bg-transparent px-4 py-2 text-[16px] text-forest placeholder:text-olive-deep/75 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[15px] font-semibold cursor-pointer shrink-0"
                >
                  Connect
                </button>
              </form>
            )}

            <p className="mt-4 text-[15px] text-olive-deep leading-relaxed">
              <strong className="text-forest font-semibold">Regd. Office:</strong>{' '}
              {SITE_META.registeredAddress}
            </p>
            <p className="mt-1.5 text-[15px] text-champagne font-semibold">
              Nashik · Chhatrapati Sambhaji Nagar · Launching soon in Pune
            </p>
          </div>
        </div>

        {/* Extra space so links & divider stay cleanly above the meadow */}
      </div>

      {/* Animated Botanical Meadow Image along the Bottom Edge */}
      <div className="meadow-rise absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden">
        <img
          src="/images/footer-meadow.jpg"
          alt=""
          aria-hidden="true"
          className="meadow-sway w-full h-[155px] sm:h-[195px] md:h-[225px] object-cover object-bottom block mix-blend-multiply scale-x-[1.03]"
        />

        {/* Readable Warm Ivory Copyright along the Bottom Edge */}
        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 z-20">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <hr className="border-t border-ivory/35 mb-2.5" />
            <p className="font-sans text-[14px] sm:text-[15px] text-ivory font-medium tracking-wide drop-shadow-sm">
              © {new Date().getFullYear()} Malavi Group. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
