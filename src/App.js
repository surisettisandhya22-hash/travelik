import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import DestinationModal from './components/DestinationModal';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import { DESTINATIONS } from './data/travelData';

const TripsPage = lazy(() => import('./pages/TripsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const VALID_PAGES = ['home', 'trips', 'gallery', 'about', 'contact'];
const GALLERY_DEST_MAP = {
  bali: 'Bali',
  dubai: 'Dubai',
  srilanka: 'Sri Lanka',
  'sri-lanka': 'Sri Lanka',
  thailand: 'Thailand',
  vietnam: 'Vietnam',
  nepal: 'Nepal'
};

const PAGE_TITLES = {
  home: 'SUVVIHAR GLOBAL TOURS — Explore the World',
  gallery: 'SUVVIHAR GLOBAL TOURS — Travel Gallery',
  trips: 'SUVVIHAR GLOBAL TOURS — International Holiday Packages',
  about: 'SUVVIHAR GLOBAL TOURS — About Our Global Expertise',
  contact: 'SUVVIHAR GLOBAL TOURS — Contact Global Concierge'
};

function readStoredValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getHashTarget() {
  const hash = (window.location.hash || '').replace('#', '').toLowerCase();
  if (hash.startsWith('gallery/')) {
    const sub = hash.split('/')[1];
    return {
      page: 'gallery',
      galleryCategory: GALLERY_DEST_MAP[sub] || 'All'
    };
  }
  const page = VALID_PAGES.includes(hash) ? hash : 'home';
  return { page, galleryCategory: 'All' };
}

export default function App() {
  const initialTarget = getHashTarget();
  const [currentPage, setCurrentPage] = useState(initialTarget.page);
  const [galleryCategory, setGalleryCategory] = useState(initialTarget.galleryCategory);
  const [pageVeil, setPageVeil] = useState(false);
  const [currency, setCurrency] = useState(() => readStoredValue('travelik_currency', 'USD'));
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchFilter, setSearchFilter] = useState(null);
  const [activeWindowId, setActiveWindowId] = useState('bali');
  const [savedIds, setSavedIds] = useState(() => {
    const stored = readStoredValue('travelik_saved_ids', []);
    return Array.isArray(stored)
      ? stored.filter((id) => DESTINATIONS.some((d) => d.id === id))
      : [];
  });
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);
  const navTimerRef = useRef(null);

  const [modalDestination, setModalDestination] = useState(null);
  const [bookingModalState, setBookingModalState] = useState({
    isOpen: false,
    mode: 'booking',
    selection: null
  });

  useEffect(() => {
    if (currentPage === 'gallery' && galleryCategory !== 'All') {
      document.title = `SUVVIHAR GLOBAL TOURS — ${galleryCategory} Travel Gallery`;
    } else {
      document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
    }
  }, [currentPage, galleryCategory]);

  useEffect(() => {
    try {
      window.localStorage.setItem('travelik_currency', JSON.stringify(currency));
    } catch {
      // Ignore storage write errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem('travelik_saved_ids', JSON.stringify(savedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [savedIds]);

  useEffect(() => {
    const syncFromUrl = () => {
      const target = getHashTarget();
      setCurrentPage((prev) => (prev === target.page ? prev : target.page));
      setGalleryCategory((prev) =>
        prev === target.galleryCategory ? prev : target.galleryCategory
      );
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, (window.scrollY / total) * 100));
      } else {
        setScrollProgress(0);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const transitionToPage = useCallback(
    (nextPage, nextHash) => {
      if (nextPage === currentPage) {
        if (navTimerRef.current) clearTimeout(navTimerRef.current);
        setPageVeil(false);
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const reducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setCurrentPage(nextPage);
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      setPageVeil(true);
      navTimerRef.current = setTimeout(() => {
        setCurrentPage(nextPage);
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        setTimeout(() => setPageVeil(false), 160);
      }, 170);
    },
    [currentPage]
  );

  const handleNavigate = useCallback(
    (pageId) => {
      const next = VALID_PAGES.includes(pageId) ? pageId : 'home';
      setGalleryCategory('All');
      transitionToPage(next, `#${next}`);
    },
    [transitionToPage]
  );

  const handleSelectGalleryDestination = useCallback(
    (destName) => {
      const cat = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'].includes(destName)
        ? destName
        : 'All';
      const slug = cat.toLowerCase().replace(/\s+/g, '');
      setGalleryCategory(cat);
      const nextHash = cat === 'All' ? '#gallery' : `#gallery/${slug}`;
      transitionToPage('gallery', nextHash);
    },
    [transitionToPage]
  );

  const handleToggleSave = useCallback(
    (id) => {
      const dest = DESTINATIONS.find((d) => d.id === id);
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists
            ? `Removed ${dest?.name || 'trip'} from Saved`
            : `Saved ${dest?.name || 'trip'} to Wishlist`
        );
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const handleSearchSubmit = useCallback(
    (filterObj) => {
      setSearchFilter(filterObj);
      setSelectedRegion('All');
      handleNavigate('trips');
    },
    [handleNavigate]
  );

  const handlePreviewInWindow = useCallback((destId) => {
    setActiveWindowId(destId);
    const target = document.getElementById('window-portal');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenBooking = useCallback((selection) => {
    setModalDestination(null);
    setBookingModalState({
      isOpen: true,
      mode: 'booking',
      selection
    });
  }, []);

  const handleOpenSaved = useCallback(() => {
    setBookingModalState({
      isOpen: true,
      mode: 'saved',
      selection: null
    });
  }, []);

  return (
    <div className="travelik-app">
      <Preloader />
      <CustomCursor />

      <div
        className={`page-transition-veil ${pageVeil ? 'is-active' : ''}`}
        aria-hidden="true"
      />

      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar
        activeNav={currentPage}
        onNavigate={handleNavigate}
        onSelectGalleryDestination={handleSelectGalleryDestination}
        currency={currency}
        onChangeCurrency={setCurrency}
        savedCount={savedIds.length}
        onOpenSaved={handleOpenSaved}
      />

      <main key={currentPage}>
        {currentPage === 'home' && (
          <HomePage
            currency={currency}
            onSearchSubmit={handleSearchSubmit}
            onSelectDestination={setModalDestination}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            searchFilter={searchFilter}
            onClearSearch={() => {
              setSearchFilter(null);
              setSelectedRegion('All');
            }}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            activeWindowId={activeWindowId}
            onChangeWindowId={setActiveWindowId}
            onPreviewInWindow={handlePreviewInWindow}
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
            onSelectGalleryDestination={handleSelectGalleryDestination}
          />
        )}

        <Suspense
          fallback={
            <div className="section-band text-center py-5 text-body-muted">
              Loading SUVVIHAR GLOBAL TOURS...
            </div>
          }
        >
          {currentPage === 'trips' && (
            <TripsPage
              currency={currency}
              searchFilter={searchFilter}
              onClearSearch={() => setSearchFilter(null)}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onOpenDestination={setModalDestination}
              onBookTrip={handleOpenBooking}
            />
          )}

          {currentPage === 'gallery' && (
            <GalleryPage
              selectedCategory={galleryCategory}
              onSelectCategory={handleSelectGalleryDestination}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage onOpenBooking={handleOpenBooking} onNavigate={handleNavigate} />
          )}

          {currentPage === 'contact' && <ContactPage />}
        </Suspense>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectGalleryDestination={handleSelectGalleryDestination}
        onOpenBooking={handleOpenBooking}
      />

      <FloatingWhatsApp />

      {toastMessage && (
        <div className="travelik-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <DestinationModal
        currency={currency}
        destination={modalDestination}
        onClose={() => setModalDestination(null)}
        onBook={handleOpenBooking}
        isSaved={modalDestination ? savedIds.includes(modalDestination.id) : false}
        onToggleSave={handleToggleSave}
      />

      <BookingModal
        currency={currency}
        isOpen={bookingModalState.isOpen}
        mode={bookingModalState.mode}
        initialSelection={bookingModalState.selection}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onOpenDestination={(dest) => {
          setBookingModalState((s) => ({ ...s, isOpen: false }));
          setModalDestination(dest);
        }}
        onClose={() => setBookingModalState((s) => ({ ...s, isOpen: false }))}
      />
    </div>
  );
}
