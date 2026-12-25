import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Icon } from './Icons';

const FAQ_DESTINATIONS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

export default function FaqSection({ onSelectDestination }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const items = FAQ_ITEMS;

  const handleDestinationClick = (e, destName) => {
    if (onSelectDestination) {
      e.preventDefault();
      onSelectDestination(destName);
    }
  };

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
              Helpful answers about planning your trip to Bali, Dubai, Sri Lanka, Thailand,
              Vietnam, and Nepal with Suvihar Global Tours.
            </p>
          </div>

          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {items.map((item) => {
                const isOpen = openId === item.id;
                const isDestinationFaq = item.id === 'faq1';
                return (
                  <div
                    key={item.id}
                    className={`faq-item-card ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger-btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span className="fw-bold text-ink text-start">{item.question}</span>
                      <span className={`faq-chevron ${isOpen ? 'is-rotated' : ''}`}>
                        <Icon name="chevron-down" size={18} />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${item.id}`}
                      className={`faq-accordion-collapse ${isOpen ? 'is-open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="faq-accordion-inner">
                        <div className="faq-answer-body">
                          <p className="small text-body-muted mb-0">{item.answer}</p>
                          {item.closingLine && (
                            <p className="small fw-bold text-ink mt-2 mb-0">{item.closingLine}</p>
                          )}
                          {isDestinationFaq && (
                            <ul
                              className="faq-destinations-grid mt-3 mb-0 list-unstyled"
                              aria-label="Explore destinations"
                            >
                              {FAQ_DESTINATIONS.map((dest) => {
                                const slug = dest.toLowerCase().replace(/\s+/g, '');
                                return (
                                  <li key={dest}>
                                    <a
                                      href={`#gallery/${slug}`}
                                      className="faq-destination-link"
                                      tabIndex={isOpen ? 0 : -1}
                                      onClick={(e) => handleDestinationClick(e, dest)}
                                    >
                                      <span>{dest}</span>
                                      <Icon name="arrow-right" size={14} className="text-teal-accent" />
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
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
