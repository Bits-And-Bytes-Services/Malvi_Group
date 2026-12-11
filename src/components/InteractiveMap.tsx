import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ArrowRight, Play, RotateCcw, MapPin, Info } from 'lucide-react';
import { MAP_DESTINATIONS, type MapDestination } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/* 16:9 SVG coordinate space (1200 x 675) aligned with /images/locations-map-bg.jpg */
const ROAD_PATH =
  'M 380 545 C 450 515, 495 480, 530 458 C 630 415, 735 378, 815 332 C 925 270, 955 215, 865 182 C 830 168, 810 178, 792 186 C 745 162, 745 110, 818 68';

const PIN_COORDS: Record<string, { x: number; y: number; progress: number }> = {
  'dest-developments': { x: 530, y: 458, progress: 0.22 },
  'dest-construction': { x: 815, y: 332, progress: 0.56 },
  'dest-hospitality': { x: 792, y: 186, progress: 0.84 },
};

export default function InteractiveMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [selectedDest, setSelectedDest] = useState<MapDestination>(MAP_DESTINATIONS[2]);
  const [visiblePins, setVisiblePins] = useState<Record<string, boolean>>({
    'dest-developments': true,
    'dest-construction': true,
    'dest-hospitality': true,
  });
  const [isAnimating, setIsAnimating] = useState(false);

  const startJourney = () => {
    const route = routeRef.current;
    const car = carRef.current;
    if (!route || !car) return;

    if (timelineRef.current) timelineRef.current.kill();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const len = route.getTotalLength();

    if (prefersReduced) {
      gsap.set(route, { strokeDasharray: len, strokeDashoffset: 0 });
      setVisiblePins({
        'dest-developments': true,
        'dest-construction': true,
        'dest-hospitality': true,
      });
      setSelectedDest(MAP_DESTINATIONS[2]);
      gsap.set(car, {
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          start: PIN_COORDS['dest-hospitality'].progress,
          end: PIN_COORDS['dest-hospitality'].progress,
        },
      });
      return;
    }

    setIsAnimating(true);
    setVisiblePins({});
    gsap.set(route, { strokeDasharray: len, strokeDashoffset: len });

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    tl.to(route, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.inOut',
    })
      .to(
        car,
        {
          motionPath: {
            path: route,
            align: route,
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
            start: 0,
            end: PIN_COORDS['dest-developments'].progress,
          },
          duration: 1.2,
          ease: 'power1.inOut',
          onStart: () =>
            setVisiblePins((p) => ({ ...p, 'dest-developments': true })),
          onComplete: () => setSelectedDest(MAP_DESTINATIONS[0]),
        },
        0.35
      )
      .to({}, { duration: 0.45 })
      .to(car, {
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          start: PIN_COORDS['dest-developments'].progress,
          end: PIN_COORDS['dest-construction'].progress,
        },
        duration: 1.4,
        ease: 'power1.inOut',
        onStart: () =>
          setVisiblePins((p) => ({ ...p, 'dest-construction': true })),
        onComplete: () => setSelectedDest(MAP_DESTINATIONS[1]),
      })
      .to({}, { duration: 0.45 })
      .to(car, {
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          start: PIN_COORDS['dest-construction'].progress,
          end: PIN_COORDS['dest-hospitality'].progress,
        },
        duration: 1.4,
        ease: 'power1.inOut',
        onStart: () =>
          setVisiblePins((p) => ({ ...p, 'dest-hospitality': true })),
        onComplete: () => setSelectedDest(MAP_DESTINATIONS[2]),
      });

    timelineRef.current = tl;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => startJourney(),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, []);

  const handleSelectDest = (dest: MapDestination) => {
    setSelectedDest(dest);
    setVisiblePins((p) => ({ ...p, [dest.id]: true }));

    const route = routeRef.current;
    const car = carRef.current;
    const coord = PIN_COORDS[dest.id];
    if (!route || !car || !coord) return;

    if (timelineRef.current) timelineRef.current.kill();
    setIsAnimating(false);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(car, {
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          start: coord.progress,
          end: coord.progress,
        },
      });
    } else {
      gsap.to(car, {
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          end: coord.progress,
        },
        duration: 1.0,
        ease: 'power2.inOut',
      });
    }
  };

  return (
    <section
      id="locations"
      ref={sectionRef}
      className="relative bg-ivory border-b border-sand overflow-hidden mb-10 md:mb-16"
    >
      {/* Full-bleed Illustrated Landscape Canvas */}
      <div className="w-full relative min-h-[540px] lg:min-h-[620px] flex flex-col justify-center">
        {/* Background Illustrated Map Artwork */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:left-[18%] w-full lg:w-auto h-[360px] sm:h-[460px] lg:h-full order-2 lg:order-none">
          <img
            src="/images/locations-map-bg.jpg"
            alt="Illustrated aerial landscape showing rolling hills and winding roads"
            className="w-full h-full object-cover object-right"
          />

          {/* Interactive SVG Overlay: Animated Road, Car & Forest Green Teardrop Pins */}
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Interactive illustrated map showing conceptual Malavi Group destinations"
          >
            {/* Subtle Animated Road Highlight */}
            <path
              ref={routeRef}
              d={ROAD_PATH}
              fill="none"
              stroke="#263F32"
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeLinecap="round"
              opacity="0.72"
            />

            {/* Forest Green Teardrop Location Pins */}
            {MAP_DESTINATIONS.map((dest, idx) => {
              const coord = PIN_COORDS[dest.id];
              if (!coord) return null;
              const isSelected = selectedDest.id === dest.id;
              const isVisible = visiblePins[dest.id] ?? true;

              return (
                <g
                  key={dest.id}
                  transform={`translate(${coord.x}, ${coord.y})`}
                  onClick={() => handleSelectDest(dest)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${dest.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectDest(dest);
                    }
                  }}
                  className="cursor-pointer transition-all duration-300"
                  style={{ opacity: isVisible ? 1 : 0.25 }}
                >
                  {/* Ground Halo */}
                  <ellipse
                    cx="0"
                    cy="2"
                    rx={isSelected ? 22 : 15}
                    ry={isSelected ? 8 : 5}
                    fill={isSelected ? '#B9A078' : '#263F32'}
                    opacity={isSelected ? 0.55 : 0.25}
                  />

                  {/* Teardrop Pin */}
                  <g
                    transform={isSelected ? 'scale(1.18) translate(0, -4)' : 'scale(1)'}
                    className="transition-transform duration-300"
                  >
                    <path
                      d="M 0 0 C -14 -16, -20 -26, -20 -36 A 20 20 0 1 1 20 -36 C 20 -26, 14 -16, 0 0 Z"
                      fill="#263F32"
                      stroke="#F4F0E8"
                      strokeWidth="2.5"
                    />
                    <circle cx="0" cy="-36" r="7" fill="#F4F0E8" />
                    <text
                      x="0"
                      y="-63"
                      textAnchor="middle"
                      fill="#263F32"
                      fontSize="15"
                      fontWeight="700"
                      fontFamily="Manrope, sans-serif"
                    >
                      0{idx + 1}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Animated Car (GSAP MotionPath) */}
            <g ref={carRef} aria-hidden="true">
              <rect
                x="-16"
                y="-8"
                width="32"
                height="16"
                rx="6"
                fill="#263F32"
                stroke="#F4F0E8"
                strokeWidth="2"
              />
              <rect x="-6" y="-5" width="13" height="10" rx="3" fill="#B9A078" />
              <circle cx="13" cy="-4" r="1.8" fill="#F4F0E8" />
              <circle cx="13" cy="4" r="1.8" fill="#F4F0E8" />
            </g>
          </svg>

          {/* Floating Warm Ivory Destination Card (matching reference images) */}
          <div className="hidden md:block absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 z-20 w-[330px] rounded-2xl bg-ivory/95 backdrop-blur-md border border-sand p-6 shadow-lg">
            <p className="font-sans text-[14px] uppercase tracking-[0.16em] text-champagne font-semibold">
              {selectedDest.verticalLabel}
            </p>
            <h3 className="font-serif text-[30px] text-forest mt-1 leading-tight">
              {selectedDest.name}
            </h3>
            <p className="font-sans text-[16px] text-olive-deep mt-1.5">
              {selectedDest.regionLabel}
            </p>
            <p className="font-sans text-[16px] text-forest/85 mt-3 leading-relaxed">
              {selectedDest.summary}
            </p>
            <Link
              to={`/${selectedDest.verticalSlug}`}
              className="mt-4 inline-flex items-center gap-2 text-[17px] font-semibold text-forest border-b border-forest/70 pb-0.5 hover:text-champagne hover:border-champagne transition-colors"
            >
              <span>View Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Left Intro Overlay Column aligned with site container */}
        <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 md:px-12 py-12 lg:py-20 order-1 lg:order-none pointer-events-none">
          <div className="max-w-md pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory/90 border border-sand text-[14px] font-medium text-olive-deep mb-4">
              <Info className="w-4 h-4 text-champagne shrink-0" />
              <span>Nashik · Chhatrapati Sambhaji Nagar · Launching soon in Pune</span>
            </div>

            <h2 className="font-serif text-[44px] sm:text-[52px] text-forest leading-[1.06]">
              Explore Our
              <br />
              Locations
            </h2>

            <p className="font-sans text-[18px] text-forest/85 mt-4 leading-relaxed">
              Discover the places and projects connected with Malavi Group.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startJourney}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium cursor-pointer shadow-sm"
              >
                <Play className="w-4 h-4" />
                <span>{isAnimating ? 'Exploring…' : 'Explore Map'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectDest(MAP_DESTINATIONS[0])}
                aria-label="Reset map view"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-forest/30 bg-ivory/90 text-forest hover:bg-sand/40 transition-colors text-[16px] font-medium cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            {/* Touch-friendly Stop Switcher */}
            <div className="mt-7 flex flex-wrap gap-2">
              {MAP_DESTINATIONS.map((dest, idx) => {
                const active = selectedDest.id === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => handleSelectDest(dest)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-champagne text-ivory'
                        : 'bg-ivory/90 text-forest border border-sand hover:bg-sand/40'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Destination Info Card */}
        <div className="md:hidden order-3 px-6 pb-10">
          <div className="rounded-2xl bg-ivory-soft border border-sand p-6 shadow-sm">
            <p className="font-sans text-[14px] uppercase tracking-[0.16em] text-champagne font-semibold">
              {selectedDest.verticalLabel}
            </p>
            <h3 className="font-serif text-[28px] text-forest mt-1">{selectedDest.name}</h3>
            <p className="font-sans text-[16px] text-olive-deep mt-1">
              {selectedDest.regionLabel}
            </p>
            <p className="font-sans text-[16px] text-forest/85 mt-3 leading-relaxed">
              {selectedDest.summary}
            </p>
            <Link
              to={`/${selectedDest.verticalSlug}`}
              className="mt-4 inline-flex items-center gap-2 text-[17px] font-semibold text-forest border-b border-forest/70 pb-0.5"
            >
              <span>View Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
