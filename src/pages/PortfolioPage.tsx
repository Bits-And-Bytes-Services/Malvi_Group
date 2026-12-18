import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/siteData';
import './PortfolioPage.css';

const FILTERS = [
  'All Projects',
  'Developments',
  'Construction',
  'Hospitality',
  'Upcoming',
] as const;

type FilterOption = (typeof FILTERS)[number];

const PARTICLES = [
  { left: '8%', top: '18%', size: 3, delay: '0s', dur: '14s' },
  { left: '22%', top: '42%', size: 2, delay: '-3s', dur: '18s' },
  { left: '38%', top: '14%', size: 2.5, delay: '-6s', dur: '16s' },
  { left: '54%', top: '64%', size: 3, delay: '-2s', dur: '20s' },
  { left: '71%', top: '26%', size: 2, delay: '-9s', dur: '15s' },
  { left: '84%', top: '52%', size: 2.5, delay: '-5s', dur: '19s' },
  { left: '92%', top: '78%', size: 2, delay: '-11s', dur: '17s' },
  { left: '14%', top: '82%', size: 2.5, delay: '-7s', dur: '21s' },
  { left: '63%', top: '88%', size: 2, delay: '-4s', dur: '16s' },
];

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Skyline = () => (
  <svg
    className="mv-skyline"
    viewBox="0 0 330 190"
    fill="none"
    stroke="rgba(212, 184, 122, 0.38)"
    strokeWidth="1"
    aria-hidden="true"
  >
    <circle cx="180" cy="190" r="150" stroke="rgba(212, 184, 122, 0.18)" />
    {/* tall tower */}
    <path d="M190 190 V30 L225 20 V190" />
    <path d="M190 40 H225 M190 60 H225 M190 80 H225 M190 100 H225 M190 120 H225 M190 140 H225 M190 160 H225" />
    <path d="M200 30 V190 M212 26 V190" />
    {/* mid tower */}
    <path d="M232 190 V62 L268 54 V190" />
    <path d="M232 78 H268 M232 94 H268 M232 110 H268 M232 126 H268 M232 142 H268 M232 158 H268" />
    <path d="M244 60 V190 M256 58 V190" />
    {/* left tower */}
    <path d="M130 190 V84 L172 92 V190" />
    <path d="M130 104 H172 M130 120 H172 M130 136 H172 M130 152 H172 M130 168 H172" />
    <path d="M144 88 V190 M158 90 V190" />
    {/* small blocks */}
    <path d="M276 190 V108 H312 V190" />
    <path d="M276 126 H312 M276 144 H312 M276 162 H312" />
    <path d="M108 190 V140 H130" />
    <path d="M108 156 H130 M108 172 H130" />
  </svg>
);

const Leaves = ({ className, flip }: { className: string; flip?: boolean }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    fill="none"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path d="M10 118 C 30 80, 60 50, 112 18" stroke="rgba(212, 184, 122, 0.34)" strokeWidth="1.4" />
    {[
      [28, 92, -30],
      [44, 74, -50],
      [62, 58, -20],
      [80, 44, -55],
      [98, 30, -25],
    ].map(([x, y, r], i) => (
      <path
        key={i}
        d="M0 0 C 8 -8, 20 -8, 26 0 C 20 8, 8 8, 0 0 Z"
        fill="rgba(185, 160, 120, 0.26)"
        transform={`translate(${x} ${y}) rotate(${r})`}
      />
    ))}
    {[
      [20, 100, 40],
      [38, 82, 25],
      [58, 66, 45],
      [76, 52, 20],
    ].map(([x, y, r], i) => (
      <path
        key={`b${i}`}
        d="M0 0 C 8 -8, 20 -8, 26 0 C 20 8, 8 8, 0 0 Z"
        fill="rgba(148, 121, 88, 0.22)"
        transform={`translate(${x} ${y}) rotate(${r})`}
      />
    ))}
  </svg>
);

function ProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioItem;
  onOpen: (project: PortfolioItem) => void;
}) {
  const { title, locationLabel, stage, statusLabel, image } = project;
  const words = title.split(' ');
  const first = words[0];
  const rest = words.slice(1).join(' ');

  return (
    <article
      className="mv-card"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
    >
      <div className="mv-card__media">
        <div
          className="mv-card__bg"
          style={{ backgroundImage: `url(${image})` }}
          aria-hidden="true"
        />
        <div className="mv-card__shade" />
      </div>

      {stage === 'Completed' ? (
        <span className="mv-badge mv-badge--right">{statusLabel}</span>
      ) : (
        <span
          className={`mv-badge mv-badge--left ${
            stage === 'Upcoming' ? 'mv-badge--light' : ''
          }`}
        >
          {statusLabel}
        </span>
      )}

      <div className="mv-card__body">
        <h3>
          {first}
          {rest && (
            <>
              <br />
              {rest}
            </>
          )}
        </h3>
        <p>
          {locationLabel} · {project.propertyType}
        </p>
      </div>

      <button
        type="button"
        className="mv-card__go"
        aria-label={`View ${title}`}
        onClick={(e) => {
          e.stopPropagation();
          onOpen(project);
        }}
      >
        <Arrow />
      </button>
    </article>
  );
}

export default function PortfolioPage() {
  const [active, setActive] = useState<FilterOption>('All Projects');
  const [page, setPage] = useState(0);
  const navigate = useNavigate();

  const visible = PORTFOLIO_ITEMS.filter((p) => {
    if (active === 'All Projects') return true;
    if (active === 'Upcoming') return p.stage === 'Upcoming';
    return p.category === active;
  });

  const handleOpenProject = (project: PortfolioItem) => {
    navigate(`/portfolio/${project.id}`);
  };

  return (
    <div className="mv-page">
      <div className="mv-shell">
        {/* Atmospheric Grain, Vignette, Curved Gold Arcs & Botanical Corner Shadows */}
        <div className="mv-grain" aria-hidden="true" />
        <div className="mv-vignette" aria-hidden="true" />
        <div className="mv-featured-glow" aria-hidden="true" />

        <svg className="mv-gold-arcs" viewBox="0 0 1200 900" fill="none" aria-hidden="true">
          <circle cx="960" cy="140" r="340" stroke="rgba(212, 184, 122, 0.1)" strokeWidth="1" />
          <circle cx="960" cy="140" r="460" stroke="rgba(212, 184, 122, 0.06)" strokeWidth="1" />
          <circle cx="180" cy="760" r="380" stroke="rgba(212, 184, 122, 0.08)" strokeWidth="1" />
        </svg>

        {/* Subtle Floating Particles */}
        <div className="mv-particles" aria-hidden="true">
          {PARTICLES.map((pt, idx) => (
            <span
              key={idx}
              style={{
                left: pt.left,
                top: pt.top,
                width: `${pt.size}px`,
                height: `${pt.size}px`,
                animationDelay: pt.delay,
                animationDuration: pt.dur,
              }}
            />
          ))}
        </div>

        {/* Hero */}
        <section className="mv-hero">
          <div>
            <h1>Our Projects</h1>
            <p>
              Explore our developments, contracting works, and CASA NXT stays across Nashik &amp;
              Maharashtra.
            </p>
          </div>
          <Skyline />
          <Leaves className="mv-leaves mv-leaves--top" />
        </section>

        {/* Filters */}
        <div className="mv-filters" role="tablist" aria-label="Portfolio categories">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active === f}
              className={active === f ? 'is-on' : ''}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        {visible.length > 0 ? (
          <section className="mv-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={handleOpenProject} />
            ))}
          </section>
        ) : (
          <p className="mv-empty">
            Upcoming announcements for Nashik, Chhatrapati Sambhaji Nagar, and Pune will be
            published here soon.
          </p>
        )}

        {/* Pager dots */}
        <div className="mv-dots">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`Page ${i + 1}`}
              className={page === i ? 'is-on' : ''}
              onClick={() => setPage(i)}
            />
          ))}
        </div>

        <Leaves className="mv-leaves mv-leaves--bottom" flip />
      </div>
    </div>
  );
}
