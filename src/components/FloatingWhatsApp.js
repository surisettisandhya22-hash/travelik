import React from 'react';
import { WHATSAPP_URL } from '../data/travelData';
import { Icon } from './Icons';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label="Chat with SUVVIHAR GLOBAL TOURS on WhatsApp"
      title="Chat on WhatsApp"
    >
      <Icon name="whatsapp" size={26} />
      <span className="floating-whatsapp-label d-none d-sm-inline">WhatsApp</span>
    </a>
  );
}
