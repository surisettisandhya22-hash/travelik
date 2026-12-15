import React, { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const CHAPTERS = [
  {
    id: 'ch1',
    step: '01 • Departure Window',
    title: 'Every Horizon Begins With Perspective.',
    body: 'Whether stepping aboard a panoramic mountain carriage toward Manali & Zermatt or lifting a Dreamliner window shade over golden clouds, we design transit as the opening scene—not an afterthought.',
    metric: 'Gate-to-Chalet Choreography',
    image: '/images/manali.jpg'
  },
  {
    id: 'ch2',
    step: '02 • High-Altitude Crossing',
    title: 'Routes Timed For Golden Light.',
    body: 'Our route architects align seaplane descents in the Maldives, alpine rail crossings, and coastal yacht launches with sunrise and twilight—so every arrival feels cinematic.',
    metric: '140+ Curated Flight & Rail Arcs',
    image: '/images/swiss-alps.jpg'
  },
  {
    id: 'ch3',
    step: '03 • Touchdown & Immersion',
    title: 'Private Doors Unlocked Worldwide.',
    body: 'Enter Kyoto pagodas before public hours, toast volcanic vintages on Santorini cliff terraces, or unwind beside a heated Himalayan bonfire—all backed by 24/7 WhatsApp concierge care.',
    metric: '48+ Countries • 24/7 Live Desk',
    image: '/images/santorini.jpg'
  }
];

export default function StickyStorySection({ onOpenBooking }) {
  const [frameRef, frameVisible] = useScrollReveal();
  const [activeIdx, setActiveIdx] = useState(0);
  const chapterRefs = useRef([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { threshold: 0.55, rootMargin: '-12% 0px -25% 0px' }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = CHAPTERS[activeIdx] || CHAPTERS[0];

  return (
    <section className="section-band bg-surface-white">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-start">
          {/* Left Sticky Cinematic Frame */}
          <div className="col-lg-6">
            <div ref={frameRef} className="sticky-story-frame">
              <div className={`sticky-story-media clip-reveal-frame ${frameVisible ? 'is-visible' : ''}`}>
                {CHAPTERS.map((ch, idx) => (
                  <SmartImage
                    key={ch.id}
                    src={ch.image}
                    alt={ch.title}
                    className={`sticky-story-img ${idx === activeIdx ? 'is-active' : ''}`}
                  />
                ))}
                <div className="story-media-caption">
                  <span className="eyebrow-pill eyebrow-pill-hero mb-2 align-self-start">
                    {current.step}
                  </span>
                  <h3 className="h3 font-display fw-bold text-white mb-1">{current.title}</h3>
                  <div className="small text-white text-opacity-90 fw-semibold">
                    {current.metric}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Storytelling Chapters */}
          <div className="col-lg-6 d-flex flex-column gap-3">
            <div className="mb-1">
              <span className="eyebrow-pill mb-2">
                <Icon name="compass" size={13} /> Your Journey, Our Expertise
              </span>
              <h2 className="section-heading mb-2">
                Three Acts of an <em>Unforgettable</em> Trip
              </h2>
              <p className="text-body-muted mb-0">
                Scroll through our three-chapter travel philosophy—watching the horizon shift as
                each stage unfolds.
              </p>
            </div>

            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={ch.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`story-chapter-card ${isActive ? 'is-active' : ''}`}
                >
                  <div className="small text-coral-accent fw-bold text-uppercase mb-1">
                    {ch.step}
                  </div>
                  <h3 className="h4 font-display fw-bold text-ink mb-2">{ch.title}</h3>
                  <p className="small text-body-muted mb-3">{ch.body}</p>
                  <div className="d-flex justify-content-between align-items-center small">
                    <span className="text-teal-accent fw-semibold">{ch.metric}</span>
                    {idx === CHAPTERS.length - 1 && (
                      <button
                        type="button"
                        className="btn-brand py-1 px-3 small"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenBooking(null);
                        }}
                      >
                        Design My Story
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
