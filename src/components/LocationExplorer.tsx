import { useEffect, useRef, useState } from 'react';
import './LocationExplorer.css';

interface LocationItem {
  id: string;
  shortLabel: string;
  name: string;
  category: string;
  description: string;
  latitude: string;
  longitude: string;
  mapUrl: string;
  x: number;
  y: number;
}

const locations: LocationItem[] = [
  {
    id: '01',
    shortLabel: 'Location 1',
    name: 'Location One · Right Canal Rd',
    category: 'MALVI GROUP · ANANDWALI',
    description:
      'Flagship Malvi Group residential destination along Right Canal Road in Anandwali, Nashik.',
    latitude: '20°00\'23.5"N',
    longitude: '73°44\'23.8"E',
    mapUrl: 'https://www.google.com/maps?q=20.0065278,73.7399444',
    x: 43.2,
    y: 41.5,
  },
  {
    id: '02',
    shortLabel: 'Location 2',
    name: 'Location Two · Gangapur Rd',
    category: 'MALVI GROUP · GANGAPUR ROAD',
    description:
      'Signature development north of Gangapur Road near the Godavari river bend in Nashik.',
    latitude: '20°00\'54.0"N',
    longitude: '73°44\'43.9"E',
    mapUrl: 'https://www.google.com/maps?q=20.015,73.7455278',
    x: 47.0,
    y: 21.5,
  },
  {
    id: '03',
    shortLabel: 'Dhruv Nagar',
    name: 'Dhruv Nagar',
    category: 'NASHIK · RESIDENTIAL CORRIDOR',
    description:
      'Well-connected residential neighborhood on Gangapur Road with rapid access to schools and daily conveniences.',
    latitude: '20°01\'02.4"N',
    longitude: '73°43\'48.0"E',
    mapUrl: 'https://www.google.com/maps?q=20.017333,73.730000',
    x: 27.5,
    y: 23.0,
  },
  {
    id: '04',
    shortLabel: 'Civil Hospital',
    name: 'Civil Hospital Hub',
    category: 'NASHIK · CENTRAL LANDMARK',
    description:
      'Central Nashik civic & healthcare landmark connecting Old Nashik, Gangapur Road, and Indira Nagar.',
    latitude: '20°00\'05.0"N',
    longitude: '73°46\'12.0"E',
    mapUrl: 'https://www.google.com/maps?q=20.001389,73.770000',
    x: 70.5,
    y: 47.5,
  },
  {
    id: '05',
    shortLabel: 'Indira Nagar',
    name: 'Indira Nagar · Head Office',
    category: 'MALVI GROUP · REGISTERED OFFICE',
    description:
      'Home to Malvi Group’s registered office (8, Ganaraj Society, BHD Hotel Surya) and Varad Elite Apartment.',
    latitude: '19°58\'46.2"N',
    longitude: '73°46\'54.1"E',
    mapUrl: 'https://www.google.com/maps?q=19.979500,73.781694',
    x: 60.5,
    y: 71.5,
  },
];

export default function LocationExplorer() {
  const [active, setActive] = useState(0);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const selected = locations[active];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCardOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectLocation = (index: number) => {
    setActive(index);
    setIsCardOpen(true);
  };

  const replayVideo = () => {
    setIsCardOpen(false);
    setActive(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const resetMap = () => {
    setIsCardOpen(false);
    setActive(0);
  };

  const stepLocation = (delta: number) => {
    const next = (active + delta + locations.length) % locations.length;
    selectLocation(next);
  };

  return (
    <section id="locations" className="location-section">
      <div className="location-container">
        <div className="location-shell">
          {/* LEFT EDITORIAL PANEL (Warm Ivory & Sage matching the video map) */}
          <div className="location-intro">
            <div className="location-eyebrow">
              <span className="eyebrow-dot" />
              NASHIK · MAHARASHTRA · INDIA
            </div>

            <h2>
              Explore Our <br />
              <span>Locations.</span>
            </h2>

            <p className="location-description">
              Watch Nashik’s key neighborhoods transform into Malvi Group’s connected ecosystem
              across Anandwali, Gangapur Road, Dhruv Nagar, and Indira Nagar.
            </p>

            <div className="location-actions">
              <button type="button" className="explore-button" onClick={replayVideo}>
                <span className="btn-icon">▷</span>
                <span>{isPlaying ? 'Replay Transformation' : 'Play Map Story'}</span>
                <span className="btn-arrow">→</span>
              </button>
              <button type="button" className="reset-button" onClick={resetMap}>
                ↺ &nbsp; Reset
              </button>
            </div>

            <div className="location-selector" role="tablist" aria-label="Nashik locations">
              {locations.map((location, index) => (
                <button
                  key={location.id}
                  type="button"
                  role="tab"
                  aria-selected={active === index && isCardOpen}
                  onClick={() => selectLocation(index)}
                  className={
                    active === index && isCardOpen ? 'location-chip active' : 'location-chip'
                  }
                >
                  <span className="chip-id">{location.id}</span>
                  <span className="chip-name">{location.shortLabel}</span>
                </button>
              ))}
            </div>

            <div className="location-counter">
              <div className="counter-value">
                0{active + 1}
                <span className="counter-total"> / 0{locations.length}</span>
              </div>
              <div className="counter-meta">
                <div className="counter-label">NASHIK LOCATIONS · INTERACTIVE MAP</div>
                <div className="counter-track" aria-hidden="true">
                  <span
                    className="counter-fill"
                    style={{ width: `${((active + 1) / locations.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT VIDEO MAP STAGE */}
          <div className="location-map">
            <video
              ref={videoRef}
              className="map-video"
              src="/video/remove_the_left_buttons_918cbca1_1080p.mp4"
              autoPlay
              muted
              playsInline
              onPlay={() => setIsPlaying(true)}
              onEnded={() => setIsPlaying(false)}
            />

            {/* Soft Left-Edge Ivory Blend */}
            <div className="map-edge-blend" aria-hidden="true" />

            {/* Interactive Hotspots Over the 5 Map Buildings */}
            {locations.map((location, index) => {
              const isSelected = active === index && isCardOpen;
              return (
                <button
                  key={location.id}
                  type="button"
                  className={`map-hotspot ${isSelected ? 'selected' : ''}`}
                  style={{
                    left: `${location.x}%`,
                    top: `${location.y}%`,
                  }}
                  onClick={() => selectLocation(index)}
                  aria-label={`Select ${location.name}`}
                >
                  <span className="hotspot-ring" />
                  <span className="hotspot-dot" />
                  <span className="hotspot-badge">{location.id}</span>
                  <span className="hotspot-tooltip">{location.shortLabel}</span>
                </button>
              );
            })}

            {/* Pop-Up Location Detail Card */}
            {isCardOpen && (
              <div
                className="map-detail-card"
                key={selected.id}
                role="dialog"
                aria-label={selected.name}
              >
                <div className="detail-header">
                  <span className="detail-category">{selected.category}</span>
                  <div className="detail-nav">
                    <button
                      type="button"
                      className="detail-nav-btn"
                      onClick={() => stepLocation(-1)}
                      aria-label="Previous location"
                    >
                      ‹
                    </button>
                    <span className="detail-stop-pill">STOP {selected.id}</span>
                    <button
                      type="button"
                      className="detail-nav-btn"
                      onClick={() => stepLocation(1)}
                      aria-label="Next location"
                    >
                      ›
                    </button>
                    <button
                      type="button"
                      className="detail-close-btn"
                      onClick={() => setIsCardOpen(false)}
                      aria-label="Close location details"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>
                <div className="detail-coordinates">
                  <span>{selected.latitude}</span>
                  <span className="coord-sep">·</span>
                  <span>{selected.longitude}</span>
                </div>
                <a href={selected.mapUrl} target="_blank" rel="noreferrer">
                  <span>View on Google Maps</span>
                  <span className="link-arrow">↗</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
