import React from 'react';
import UpcomingTripsStrip from '../components/UpcomingTripsStrip';
import HeroSection from '../components/HeroSection';
import OffersTrustSection from '../components/OffersTrustSection';
import StickyStorySection from '../components/StickyStorySection';
import DestinationsSection from '../components/DestinationsSection';
import WindowPortalSection from '../components/WindowPortalSection';
import InteractiveGlobeSection from '../components/InteractiveGlobeSection';
import GallerySection from '../components/GallerySection';
import ExperiencesAboutSection from '../components/ExperiencesAboutSection';
import FaqSection from '../components/FaqSection';

export default function HomePage({
  currency,
  onSearchSubmit,
  onSelectDestination,
  selectedRegion,
  onSelectRegion,
  searchFilter,
  onClearSearch,
  savedIds,
  onToggleSave,
  activeWindowId,
  onChangeWindowId,
  onPreviewInWindow,
  onOpenBooking,
  onNavigate
}) {
  return (
    <div className="page-transition-enter">
      {/* Full-Width Upcoming Trips Countdown Banner immediately below Navbar */}
      <UpcomingTripsStrip />

      {/* Premium Hero & Smart Travel Search Area */}
      <HeroSection
        currency={currency}
        onSearchSubmit={onSearchSubmit}
        onSelectDestination={onSelectDestination}
      />

      {/* Trust Badges & Special Seasonal Travel Offers */}
      <OffersTrustSection currency={currency} onBookOffer={onOpenBooking} />

      {/* Sticky 3-Chapter Journey Storytelling */}
      <StickyStorySection onOpenBooking={onOpenBooking} />

      {/* Popular Destinations */}
      <DestinationsSection
        currency={currency}
        selectedRegion={selectedRegion}
        onSelectRegion={onSelectRegion}
        searchFilter={searchFilter}
        onClearSearch={onClearSearch}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
        onOpenDestination={onSelectDestination}
        onPreviewInWindow={onPreviewInWindow}
        onViewAllTrips={() => onNavigate('trips')}
      />

      {/* Interactive Aircraft & Train Window Concept */}
      <WindowPortalSection
        activeWindowId={activeWindowId}
        onChangeWindowId={onChangeWindowId}
        onOpenDestination={onSelectDestination}
        onBookDestination={onOpenBooking}
      />

      {/* Interactive 3D Rotating Earth Globe with Flight Routes */}
      <InteractiveGlobeSection
        currency={currency}
        onSelectDestination={onSelectDestination}
      />

      {/* Curated Photo Gallery + Lightbox */}
      <GallerySection />

      {/* Featured Travel Experiences & Testimonials */}
      <ExperiencesAboutSection onOpenBooking={onOpenBooking} compactAbout />

      {/* Frequently Asked Questions */}
      <FaqSection compact />
    </div>
  );
}
