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
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const VALID_PAGES = ['home', 'trips', 'about', 'contact'];
const PAGE_TITLES = {
  home: 'TRAVELIK — Every Window Opens a New Adventure',
  trips: 'TRAVELIK — Curated Trips & Expeditions',
  about: 'TRAVELIK — About Our Vision & Services',
  contact: 'TRAVELIK — Contact Concierge'
};

function readStoredValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getPageFromHash() {
  const hash = (window.location.hash || '').replace('#', '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [pageVeil, setPageVeil] = useState(false);
  const [currency, setCurrency] = useState(() => readStoredValue('travelik_currency', 'USD'));
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchFilter, setSearchFilter] = useState(null);
  const [activeWindowId, setActiveWindowId] = useState('manali');
  const [savedIds, setSavedIds] = useState(() =>
    readStoredValue('travelik_saved_ids', ['manali', 'zermatt'])
  );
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
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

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
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  const handleNavigate = useCallback(
    (pageId) => {
      const next = VALID_PAGES.includes(pageId) ? pageId : 'home';
      if (next === currentPage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const reducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setCurrentPage(next);
        if (window.location.hash !== `#${next}`) {
          window.history.pushState(null, '', `#${next}`);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      setPageVeil(true);
      navTimerRef.current = setTimeout(() => {
        setCurrentPage(next);
        if (window.location.hash !== `#${next}`) {
          window.history.pushState(null, '', `#${next}`);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        setTimeout(() => setPageVeil(false), 160);
      }, 170);
    },
    [currentPage]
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
        currentPage={currentPage}
        onNavigate={handleNavigate}
        currency={currency}
        onChangeCurrency={setCurrency}
        savedCount={savedIds.length}
        onOpenSaved={handleOpenSaved}
        onOpenBooking={handleOpenBooking}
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
          />
        )}

        <Suspense
          fallback={
            <div className="section-band text-center py-5 text-body-muted">
              Loading TRAVELIK experience...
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

          {currentPage === 'about' && (
            <AboutPage onOpenBooking={handleOpenBooking} onNavigate={handleNavigate} />
          )}

          {currentPage === 'contact' && <ContactPage />}
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />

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
