import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Icon } from './Icons';

export default function FaqSection({ compact = false }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const items = compact ? FAQ_ITEMS.slice(0, 4) : FAQ_ITEMS;

  return (
    <section id="faq" className="section-band bg-surface-white">
      <div className="container">
        <div
          ref={sectionRef}
          className={`row g-4 align-items-start reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="col-lg-5">
            <span className="eyebrow-pill mb-2">
              <Icon name="compass" size={13} /> Traveler Guide
            </span>
            <h2 className="section-heading mb-3">
              Frequently Asked <em>Questions</em>
            </h2>
            <p className="text-body-muted mb-0">
              Clear answers about our upcoming Manali departure, custom itineraries, flexible date
              changes, and 24/7 WhatsApp concierge support.
            </p>
          </div>

          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`faq-item-card ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span className="fw-bold text-ink text-start">{item.question}</span>
                      <span className={`faq-chevron ${isOpen ? 'is-rotated' : ''}`}>
                        <Icon name="chevron-down" size={18} />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer-body">
                        <p className="small text-body-muted mb-0">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
