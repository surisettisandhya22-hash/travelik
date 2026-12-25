import fs from 'fs';
import path from 'path';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Footer from './components/Footer';
import TripsStatusBoard from './components/TripsStatusBoard';
import UpcomingTripsStrip from './components/UpcomingTripsStrip';
import {
  DESTINATIONS,
  EXPERIENCES,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  SCHEDULED_TRIPS,
  SPECIAL_OFFERS,
  TOUR_PACKAGES,
  UPCOMING_TRIP,
  WHATSAPP_URL,
  WHATSAPP_ENQUIRY_MESSAGE
} from './data/travelData';
import { formatPrice } from './utils/currency';
import {
  getBookingClosingMs,
  getBookingStatus,
  getCalendarCountdownParts,
  getCountdownParts,
  getFourUnitCountdownParts,
  getTripStatus
} from './utils/tripStatus';

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = () => null;
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
});

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState(null, '', '#home');
});

describe('Image assets & format verification', () => {
  test('uses only PNG/JPG/JPEG formats, client-approved destinations only (6 destinations x 5 = 30 gallery images existing on disk), and approved Thailand packages only', () => {
    const allMedia = [
      ...DESTINATIONS.map((d) => d.image),
      ...EXPERIENCES.map((e) => e.image),
      ...GALLERY_ITEMS.map((g) => g.image),
      ...TOUR_PACKAGES.map((p) => p.image)
    ];

    allMedia.forEach((src) => {
      expect(src).toMatch(/^\/images\/.+\.(png|jpg|jpeg)$/i);
      const diskPath = path.join(process.cwd(), 'public', src.replace(/^\//, ''));
      expect(fs.existsSync(diskPath)).toBe(true);
    });

    expect(DESTINATIONS.map((d) => d.name)).toEqual([
      'Bali',
      'Dubai',
      'Sri Lanka',
      'Thailand',
      'Vietnam',
      'Nepal'
    ]);
    expect(UPCOMING_TRIP.isConfirmed).toBe(true);
    expect(UPCOMING_TRIP.bookingClosingDate).toBe('2026-12-24');
    expect(UPCOMING_TRIP.bookingClosingIso).toBe('2026-12-24T23:59:00+05:30');
    expect(UPCOMING_TRIP.tripStartLabel).toBe('TRIPS START: 25 DECEMBER 2026');
    expect(UPCOMING_TRIP.timeZone).toBe('Asia/Kolkata');
    expect(UPCOMING_TRIP.demoCountdown).toBeUndefined();
    expect(UPCOMING_TRIP.destination).toBe('THAILAND');
    expect(UPCOMING_TRIP.marqueeDestinations).toEqual(['THAILAND', 'BANGKOK', 'PATTAYA']);
    expect(UPCOMING_TRIP.tagline).toBe('Your next journey starts with Suvihar Global Tours');
    expect(SCHEDULED_TRIPS).toEqual([]);
    expect(SPECIAL_OFFERS).toEqual([]);
    expect(TOUR_PACKAGES).toHaveLength(3);
    expect(TOUR_PACKAGES.map((p) => [p.name, p.priceDisplay, p.hotelCategory])).toEqual([
      ['Classic Package', '₹15,999', '3-Star Hotel'],
      ['Signature Package', '₹19,999', '4-Star Hotel'],
      ['Elite Package', '₹24,999', '4-Star Hotel']
    ]);
    TOUR_PACKAGES.forEach((pkg) => {
      expect(pkg.itinerary).toHaveLength(5);
      expect(pkg.whatsappUrl.startsWith('https://wa.me/917013392123?text=')).toBe(true);
      const decoded = decodeURIComponent(pkg.whatsappUrl.split('?text=')[1]);
      expect(decoded).toContain(`Thailand ${pkg.name}`);
      expect(decoded).toContain(pkg.priceDisplay);
    });
    expect(FAQ_ITEMS.some((f) => /Manali/i.test(f.question + f.answer))).toBe(false);

    expect(GALLERY_ITEMS).toHaveLength(30);
    expect(new Set(GALLERY_ITEMS.map((g) => g.image)).size).toBe(30);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Bali')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Dubai')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Sri Lanka')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Thailand')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Vietnam')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Nepal')).toHaveLength(5);
  });
});

describe('formatPrice utility', () => {
  test('formats USD, INR, and EUR accurately', () => {
    expect(formatPrice(100, 'USD')).toBe('$100');
    expect(formatPrice(100, 'INR')).toBe('₹8,400');
    expect(formatPrice(100, 'EUR')).toBe('€92');
  });
});

describe('Automatic trip status & countdown transitions', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('getTripStatus and getCountdownParts compute upcoming, ongoing, and completed accurately', () => {
    const sampleTrip = {
      startDate: '2026-12-20T10:00:00+05:30',
      endDate: '2026-12-25T18:00:00+05:30'
    };

    const beforeStart = new Date('2026-12-19T10:00:00+05:30').getTime();
    const duringTrip = new Date('2026-12-22T12:00:00+05:30').getTime();
    const afterEnd = new Date('2026-12-26T09:00:00+05:30').getTime();

    expect(getTripStatus(sampleTrip, beforeStart)).toBe('upcoming');
    expect(getCountdownParts(sampleTrip.startDate, beforeStart).days).toBe(1);
    expect(getTripStatus(sampleTrip, duringTrip)).toBe('ongoing');
    expect(getTripStatus(sampleTrip, afterEnd)).toBe('completed');

    // Calendar months + days calculation verification (Nov 19 -> Dec 20 = 1 Month, 0 Days, 2 Hrs, 22 Min, 59 Sec)
    const novSample = new Date('2026-11-19T21:37:01+05:30').getTime();
    const calParts = getCalendarCountdownParts('2026-12-20T00:00:00+05:30', novSample);
    expect(calParts.months).toBe(1);
    expect(calParts.days).toBe(0);
    expect(calParts.hours).toBe(2);
    expect(calParts.minutes).toBe(22);
    expect(calParts.seconds).toBe(59);

    // Never returns negative values once start date passes
    expect(getCalendarCountdownParts('2026-12-20T00:00:00+05:30', duringTrip)).toEqual({
      totalMs: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    });

    // Four-box countdown (Months, Hours, Minutes, Seconds) without separate Days
    expect(getFourUnitCountdownParts('2026-12-20T00:00:00+05:30', novSample)).toEqual({
      totalMs: expect.any(Number),
      months: 1,
      hours: 2,
      minutes: 22,
      seconds: 59
    });
    const dec6Sample = new Date('2026-12-06T20:00:00+05:30').getTime();
    const fourUnitDec6 = getFourUnitCountdownParts('2026-12-20T00:00:00+05:30', dec6Sample);
    expect(fourUnitDec6.months).toBe(0);
    expect(fourUnitDec6.hours).toBe(316);
    expect(fourUnitDec6.minutes).toBe(0);
    expect(fourUnitDec6.seconds).toBe(0);
  });

  test('TripsStatusBoard automatically moves a trip from Upcoming -> Ongoing -> Completed as time advances', () => {
    jest.useFakeTimers();
    const startMs = new Date('2026-12-10T10:00:05+05:30').getTime();
    const endMs = new Date('2026-12-10T10:00:10+05:30').getTime();

    jest.setSystemTime(new Date('2026-12-10T10:00:00+05:30'));

    const dynamicTrips = [
      {
        id: 'dyn-1',
        name: 'Dynamic Manali Departure',
        destination: 'Manali, India',
        startDate: new Date(startMs).toISOString(),
        endDate: new Date(endMs).toISOString(),
        duration: '5 Days',
        price: 690,
        image: '/images/manali.jpg',
        summary: 'Automated status transition verification trip.'
      }
    ];

    render(<TripsStatusBoard trips={dynamicTrips} currency="USD" onBookTrip={() => {}} />);

    const upcomingSection = screen.getByLabelText(/Upcoming Trips Schedule/i);
    expect(within(upcomingSection).getByText(/Dynamic Manali Departure/i)).toBeInTheDocument();
    expect(
      within(upcomingSection).getByLabelText(/Countdown for Dynamic Manali Departure/i)
    ).toBeInTheDocument();
    expect(within(upcomingSection).getByRole('link', { name: /Book Now/i })).toHaveAttribute(
      'href',
      WHATSAPP_URL
    );

    act(() => {
      jest.advanceTimersByTime(6000);
    });
    const ongoingSection = screen.getByLabelText(/Ongoing Trips Schedule/i);
    expect(within(ongoingSection).getByText(/Dynamic Manali Departure/i)).toBeInTheDocument();
    expect(
      within(ongoingSection).queryByLabelText(/Countdown for Dynamic Manali Departure/i)
    ).not.toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(6000);
    });
    const completedSection = screen.getByLabelText(/Completed Trips Schedule/i);
    expect(within(completedSection).getByText(/Dynamic Manali Departure/i)).toBeInTheDocument();
    expect(
      within(completedSection).queryByLabelText(/Countdown for Dynamic Manali Departure/i)
    ).not.toBeInTheDocument();
  });

  test('UpcomingTripsStrip runs live THAILAND countdown to Dec 24 2026 11:59 PM IST, falls back to -- without closing date, and displays BOOKING CLOSED at zero', () => {
    jest.useFakeTimers();

    // 1. Default UPCOMING_TRIP renders THAILAND with live countdown to 2026-12-24T23:59:00+05:30 (no demo label)
    jest.setSystemTime(new Date('2026-12-19T11:54:29+05:30'));
    const { container, rerender } = render(<UpcomingTripsStrip />);
    const liveBanner = container.querySelector('.upcoming-banner-inner');
    expect(container.querySelector('.upcoming-banner-wrapper')).toBeInTheDocument();
    expect(container.querySelector('.upcoming-title-marquee-track')).toBeInTheDocument();
    expect(container.querySelectorAll('.upcoming-title-marquee-group')).toHaveLength(2);
    expect(container.querySelector('marquee')).toBeNull();
    expect(within(liveBanner).getByText(/^UPCOMING TRIP$/i)).toBeInTheDocument();
    expect(within(liveBanner).getByText(/^TRIPS START: 25 DECEMBER 2026$/i)).toBeInTheDocument();
    const marqueeHeading = within(liveBanner).getByRole('heading', {
      name: /THAILAND\s*BANGKOK\s*PATTAYA/i
    });
    expect(marqueeHeading).toBeInTheDocument();
    expect(within(marqueeHeading).getByText('THAILAND')).toBeInTheDocument();
    expect(within(marqueeHeading).getByText('BANGKOK')).toBeInTheDocument();
    expect(within(marqueeHeading).getByText('PATTAYA')).toBeInTheDocument();
    expect(
      within(liveBanner).getByText(/Your next journey starts with Suvihar Global Tours/i)
    ).toBeInTheDocument();
    expect(within(liveBanner).queryByText(/DEMO PREVIEW/i)).not.toBeInTheDocument();
    expect(within(liveBanner).getByText(/BOOKING CLOSES IN/i)).toBeInTheDocument();
    const liveTimer = within(liveBanner).getByRole('timer', {
      name: /Booking closing countdown for THAILAND/i
    });
    expect(within(liveTimer).getByText('05')).toBeInTheDocument();
    expect(within(liveTimer).getByText('12')).toBeInTheDocument();
    expect(within(liveTimer).getByText('04')).toBeInTheDocument();
    expect(within(liveTimer).getByText('31')).toBeInTheDocument();
    expect(within(liveTimer).getByText('DAYS')).toBeInTheDocument();
    expect(within(liveTimer).getByText('HOURS')).toBeInTheDocument();
    expect(within(liveTimer).getByText('MINUTES')).toBeInTheDocument();
    expect(within(liveTimer).getByText('SECONDS')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(within(liveTimer).getByText('30')).toBeInTheDocument();

    // Unconfirmed trip without destination falls back cleanly to THAILAND with '--'
    rerender(
      <UpcomingTripsStrip
        key="unconfirmed-fallback"
        trip={{
          isConfirmed: false,
          badge: 'UPCOMING TRIP',
          bookingClosingDate: null,
          bookingClosingTime: null
        }}
      />
    );
    const fallbackBanner = container.querySelector('.upcoming-banner-inner');
    expect(within(fallbackBanner).getByRole('heading', { name: /^THAILAND$/i })).toBeInTheDocument();
    expect(within(fallbackBanner).getByText(/CLOSING DATE TO BE ANNOUNCED/i)).toBeInTheDocument();
    expect(within(fallbackBanner).getAllByText('--')).toHaveLength(4);

    // 2. Confirmed trip fixture -> 15 DAYS | 08 HOURS | 42 MINUTES | 36 SECONDS live countdown
    jest.setSystemTime(new Date('2026-12-06T15:17:23+05:30'));
    const mockConfirmedTrip = {
      isConfirmed: true,
      badge: 'UPCOMING TRIP',
      destination: 'Dubai',
      tagline: 'Your next journey starts with Suvihar Global Tours',
      bookingClosingDate: '2026-12-21',
      bookingClosingTime: '23:59:59+05:30'
    };

    rerender(<UpcomingTripsStrip key="confirmed" trip={mockConfirmedTrip} />);
    const mainBanner = container.querySelector('.upcoming-banner-inner');
    expect(within(mainBanner).getByRole('heading', { name: /^Dubai$/i })).toBeInTheDocument();
    expect(within(mainBanner).getByText(/BOOKING CLOSES IN/i)).toBeInTheDocument();

    const timer = within(mainBanner).getByRole('timer', {
      name: /Booking closing countdown for Dubai/i
    });
    expect(within(timer).getByText('15')).toBeInTheDocument();
    expect(within(timer).getByText('DAYS')).toBeInTheDocument();
    expect(within(timer).getByText('08')).toBeInTheDocument();
    expect(within(timer).getByText('HOURS')).toBeInTheDocument();
    expect(within(timer).getByText('42')).toBeInTheDocument();
    expect(within(timer).getByText('MINUTES')).toBeInTheDocument();
    expect(within(timer).getByText('36')).toBeInTheDocument();
    expect(within(timer).getByText('SECONDS')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(within(timer).getByText('35')).toBeInTheDocument();

    // 3. Countdown reaches zero -> stops timer, shows BOOKING CLOSED, keeps all 4 boxes visible at 00 with no negative values
    jest.setSystemTime(new Date('2026-12-22T00:00:05+05:30'));
    rerender(<UpcomingTripsStrip key="closed" trip={mockConfirmedTrip} />);
    const closedMainBanner = container.querySelector('.upcoming-banner-inner');
    expect(within(closedMainBanner).getByText(/^BOOKING CLOSED$/i)).toBeInTheDocument();
    expect(within(closedMainBanner).queryByRole('timer')).not.toBeInTheDocument();
    expect(within(closedMainBanner).getAllByText('00')).toHaveLength(4);
    expect(within(closedMainBanner).getByText('DAYS')).toBeInTheDocument();
    expect(within(closedMainBanner).getByText('HOURS')).toBeInTheDocument();
    expect(within(closedMainBanner).getByText('MINUTES')).toBeInTheDocument();
    expect(within(closedMainBanner).getByText('SECONDS')).toBeInTheDocument();

    // Helper calculation check
    const customTrip = {
      startDate: '2026-12-01T00:00:00+05:30',
      bookingClosingDate: '2026-12-25',
      bookingClosingTime: '18:00:00+05:30'
    };
    const dec20Ms = new Date('2026-12-20T12:00:00+05:30').getTime();
    expect(getBookingClosingMs(customTrip)).toBe(new Date('2026-12-25T18:00:00+05:30').getTime());
    expect(getBookingStatus(customTrip, dec20Ms)).toBe('open');
    expect(WHATSAPP_URL.startsWith('https://wa.me/917013392123?text=')).toBe(true);
    expect(decodeURIComponent(WHATSAPP_URL.split('?text=')[1])).toBe(WHATSAPP_ENQUIRY_MESSAGE);
  });

  test('Footer Destination Local Times renders all six IANA timezones accurately and updates every second', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-19T04:00:59Z'));

    const { unmount } = render(
      <Footer
        onNavigate={() => {}}
        onSelectGalleryDestination={() => {}}
        onOpenBooking={() => {}}
      />
    );

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByLabelText('Dubai (Dubai) local time')).toHaveTextContent('Dubai08:00');
    expect(within(footer).getByLabelText('Bali (Bali) local time')).toHaveTextContent('Bali12:00');
    expect(within(footer).getByLabelText('Sri Lanka (Colombo) local time')).toHaveTextContent('Colombo09:30');
    expect(within(footer).getByLabelText('Thailand (Bangkok) local time')).toHaveTextContent('Bangkok11:00');
    expect(within(footer).getByLabelText('Vietnam (Hanoi) local time')).toHaveTextContent('Hanoi11:00');
    expect(within(footer).getByLabelText('Nepal (Kathmandu) local time')).toHaveTextContent('Kathmandu09:45');
    expect(within(footer).queryByText('--:--')).not.toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(within(footer).getByLabelText('Dubai (Dubai) local time')).toHaveTextContent('Dubai08:01');
    expect(within(footer).getByLabelText('Bali (Bali) local time')).toHaveTextContent('Bali12:01');
    expect(within(footer).getByLabelText('Sri Lanka (Colombo) local time')).toHaveTextContent('Colombo09:31');
    expect(within(footer).getByLabelText('Thailand (Bangkok) local time')).toHaveTextContent('Bangkok11:01');
    expect(within(footer).getByLabelText('Vietnam (Hanoi) local time')).toHaveTextContent('Hanoi11:01');
    expect(within(footer).getByLabelText('Nepal (Kathmandu) local time')).toHaveTextContent('Kathmandu09:46');

    unmount();
    expect(jest.getTimerCount()).toBe(0);
  });
});

describe('Suvihar Global Tours Application & Gallery Navigation', () => {
  test('renders Suvihar Global Tours logo & branding, Gallery dropdown (6 destinations), separate Gallery page & Trips categories', async () => {
    render(<App />);

    expect(document.title).toMatch(/Suvihar Global Tours/);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('travelik-navbar');
    expect(nav).not.toHaveClass('fixed-top');
    expect(within(nav).getByAltText(/Suvihar Global Tours logo/)).toHaveAttribute(
      'src',
      expect.stringMatching(/\/images\/logo\/logo\.jpeg$/)
    );
    expect(within(nav).getByText('SUVIHAR')).toBeInTheDocument();
    expect(within(nav).getByText('GLOBAL Tours')).toBeInTheDocument();

    const heroH1 = screen.getByRole('heading', { level: 1 });
    expect(heroH1).toHaveAttribute('aria-label', 'Welcome to SUVIHAR GLOBAL Tours!');
    expect(
      Array.from(heroH1.querySelectorAll('.word-mask-inner'))
        .map((el) => el.textContent)
        .join(' ')
    ).toBe('Welcome to SUVIHAR GLOBAL Tours!');

    // Home page displays Upcoming Trip Countdown Marquee placeholder & only the 6 client-approved destinations
    const upcomingRegion = screen.getByRole('region', { name: /Upcoming Trips/i });
    expect(within(upcomingRegion).getByText(/^UPCOMING TRIP$/i)).toBeInTheDocument();
    expect(
      within(upcomingRegion).getByText(/Your next journey starts with Suvihar Global Tours/i)
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Special Travel Offers/i })).not.toBeInTheDocument();
    const destinationsSection = document.getElementById('destinations');
    expect(destinationsSection).toBeInTheDocument();
    ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'].forEach((destName) => {
      expect(within(destinationsSection).getByRole('heading', { name: destName })).toBeInTheDocument();
    });
    expect(screen.queryByText(/Manali/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Zermatt|Santorini|Patagonia|Marrakech/i)).not.toBeInTheDocument();

    // Navbar Gallery dropdown contains Bali, Dubai, Sri Lanka, Thailand, Vietnam, Nepal
    const dropdownToggle = within(nav).getByRole('button', {
      name: /Toggle Gallery destinations/i
    });
    fireEvent.click(dropdownToggle);

    const dropdownMenu = within(nav).getByRole('list', { name: /Gallery Destinations/i });
    const dropdownLinks = within(dropdownMenu).getAllByRole('link');
    expect(dropdownLinks.map((el) => el.textContent.trim())).toEqual([
      'Bali',
      'Dubai',
      'Sri Lanka',
      'Thailand',
      'Vietnam',
      'Nepal'
    ]);

    // Homepage Gallery Preview renders exactly 6 unique curated images (1 per destination) + "See More Photos" CTA
    const homeGallerySection = screen.getByLabelText(/Homepage Gallery Preview/i);
    const homePreviewImgs = homeGallerySection.querySelectorAll('.gallery-wide-img');
    expect(homePreviewImgs).toHaveLength(6);
    expect(
      new Set(Array.from(homePreviewImgs).map((img) => img.getAttribute('src'))).size
    ).toBe(6);
    const previewCategories = Array.from(
      homeGallerySection.querySelectorAll('.badge-light-pill')
    ).map((b) => b.textContent.trim());
    expect(previewCategories).toEqual([
      'Bali',
      'Dubai',
      'Sri Lanka',
      'Thailand',
      'Vietnam',
      'Nepal'
    ]);

    // Homepage preview Lightbox opens, cycles Next, and closes
    fireEvent.click(
      within(homeGallerySection).getByRole('button', {
        name: /Open Bali Gallery Photo 2 in lightbox/i
      })
    );
    const homeLightbox = screen.getByRole('dialog', { name: /Gallery Lightbox/i });
    expect(within(homeLightbox).getByText(/1 \/ 6/i)).toBeInTheDocument();
    fireEvent.click(within(homeLightbox).getByRole('button', { name: /Next photo/i }));
    expect(within(homeLightbox).getByText(/2 \/ 6/i)).toBeInTheDocument();
    fireEvent.click(within(homeLightbox).getByRole('button', { name: /Close lightbox/i }));

    const seeMoreBtn = within(homeGallerySection).getByRole('button', {
      name: /See More Photos/i
    });
    expect(seeMoreBtn).toBeInTheDocument();

    // Clicking "See More Photos" navigates to full Travel Gallery with All (30) selected
    fireEvent.click(seeMoreBtn);
    expect(
      await screen.findByRole('heading', { level: 1, name: /Travel Gallery/i }, { timeout: 4000 })
    ).toBeInTheDocument();

    const allFilterBtn = screen.getByRole('button', { name: 'All (30)' });
    expect(allFilterBtn).toHaveClass('is-active');
    expect(screen.getByRole('button', { name: 'Bali (5)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dubai (5)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sri Lanka (5)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Thailand (5)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Vietnam (5)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Nepal (5)' })).toBeInTheDocument();
    expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(30);

    // Switching all 6 destination filters repeatedly works cleanly & shows only that destination's 5 photos
    for (const dest of ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal']) {
      fireEvent.click(screen.getByRole('button', { name: `${dest} (5)` }));
      const activeSection = await screen.findByLabelText(`${dest} Gallery Section`);
      expect(activeSection.querySelectorAll('.gallery-wide-img')).toHaveLength(5);
      expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(5);
    }

    // Clicking "All (30)" after filtering restores all 30 images immediately
    fireEvent.click(screen.getByRole('button', { name: 'All (30)' }));
    expect(screen.getByRole('button', { name: 'All (30)' })).toHaveClass('is-active');
    expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(30);
    fireEvent.click(screen.getByRole('button', { name: 'Bali (5)' }));
    expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(5);
    fireEvent.click(screen.getByRole('button', { name: 'All (30)' }));
    expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(30);

    // Navigate Home cleanly (leaving active destination reset) and verify See More Photos opens All (30)
    fireEvent.click(within(nav).getByRole('link', { name: /^Home$/i }));
    const backHomeGallery = await screen.findByLabelText(/Homepage Gallery Preview/i);
    expect(backHomeGallery.querySelectorAll('.gallery-wide-img')).toHaveLength(6);

    fireEvent.click(within(backHomeGallery).getByRole('button', { name: /See More Photos/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Travel Gallery/i }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All (30)' })).toHaveClass('is-active');
    expect(document.querySelectorAll('.gallery-wide-img')).toHaveLength(30);

    // Click main Gallery link in navbar -> opens separate Travel Gallery page in All (30) continuous grid without separate destination section headings
    fireEvent.click(within(nav).getByRole('link', { name: /^Gallery$/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Travel Gallery/i }, { timeout: 4000 })
    ).toBeInTheDocument();

    const allGrid = screen.getByLabelText(/All Gallery Photos Grid/i);
    expect(allGrid).toBeInTheDocument();
    expect(allGrid.querySelectorAll('.col-12.col-md-6.col-lg-4')).toHaveLength(30);
    expect(allGrid.querySelectorAll('.gallery-wide-img')).toHaveLength(30);
    expect(allGrid.querySelector('.gallery-masonry')).toBeNull();
    expect(screen.queryByLabelText(/Bali Gallery Section/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Dubai Gallery Section/i)).not.toBeInTheDocument();

    // Check individual destination filters show their section headings, approved copy, and 5 cards
    fireEvent.click(screen.getByRole('button', { name: 'Bali (5)' }));
    const baliSection = await screen.findByLabelText(/Bali Gallery Section/i);
    expect(
      within(baliSection).getByRole('heading', { name: /Experience the Beauty of Bali/i })
    ).toBeInTheDocument();
    expect(
      within(baliSection).getByText(
        /Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast\./i
      )
    ).toBeInTheDocument();
    expect(baliSection.querySelectorAll('.gallery-wide-img')).toHaveLength(5);

    fireEvent.click(screen.getByRole('button', { name: 'Thailand (5)' }));
    const thailandSection = await screen.findByLabelText(/Thailand Gallery Section/i);
    expect(
      within(thailandSection).getByRole('heading', {
        name: /THAILAND – WHERE EVERY MOMENT FEELS EXTRAORDINARY/i
      })
    ).toBeInTheDocument();
    expect(within(thailandSection).getByText('Bangkok')).toBeInTheDocument();
    expect(within(thailandSection).getByText('Pattaya')).toBeInTheDocument();
    expect(thailandSection.querySelectorAll('.gallery-wide-img')).toHaveLength(5);

    fireEvent.click(screen.getByRole('button', { name: 'Vietnam (5)' }));
    const vietnamSection = await screen.findByLabelText(/Vietnam Gallery Section/i);
    expect(
      within(vietnamSection).getByText(/4-star hotel accommodation, transfers and travel arrangements/i)
    ).toBeInTheDocument();
    expect(vietnamSection.querySelectorAll('.gallery-wide-img')).toHaveLength(5);

    fireEvent.click(screen.getByRole('button', { name: 'Nepal (5)' }));
    const nepalSection = await screen.findByLabelText(/Nepal Gallery Section/i);
    expect(
      within(nepalSection).getByRole('heading', { name: /Discover Nepal – Where Nature Meets Culture/i })
    ).toBeInTheDocument();
    expect(
      within(nepalSection).getByRole('heading', {
        name: /NEPAL – EXPERIENCE THE MAGIC OF THE HIMALAYAS/i
      })
    ).toBeInTheDocument();
    expect(nepalSection.querySelectorAll('.gallery-wide-img')).toHaveLength(5);

    // Clicking All (30) restores the single continuous 30-image grid
    fireEvent.click(screen.getByRole('button', { name: 'All (30)' }));
    expect(screen.getByLabelText(/All Gallery Photos Grid/i).querySelectorAll('.gallery-wide-img')).toHaveLength(30);
    expect(screen.queryByLabelText(/Nepal Gallery Section/i)).not.toBeInTheDocument();

    // Click Sri Lanka in dropdown -> filters Gallery page to Sri Lanka images & test Lightbox
    fireEvent.click(within(dropdownMenu).getByRole('link', { name: /Sri Lanka/i }));
    expect(
      await screen.findByLabelText(/Sri Lanka Gallery Section/i, {}, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/Dubai Gallery Section/i)).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Open Sri Lanka Gallery Photo 1 in lightbox/i })
    );
    const lightbox = screen.getByRole('dialog', { name: /Gallery Lightbox/i });
    expect(within(lightbox).getByText(/1 \/ 5/i)).toBeInTheDocument();
    fireEvent.click(within(lightbox).getByRole('button', { name: /Next photo/i }));
    expect(within(lightbox).getByText(/2 \/ 5/i)).toBeInTheDocument();
    fireEvent.click(within(lightbox).getByRole('button', { name: /Close lightbox/i }));

    // Trips & Packages navigation link renders featured Thailand packages (Classic, Signature, Elite) + 6 client destinations
    const tripsPkgNavLink = within(nav).getByRole('link', { name: /^Trips & Packages$/i });
    expect(tripsPkgNavLink).toHaveAttribute('href', '#trips');
    fireEvent.click(tripsPkgNavLink);
    expect(
      await screen.findByRole('heading', { level: 2, name: /Client Destinations/i }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/Upcoming Trips Schedule/i)).not.toBeInTheDocument();
    expect(tripsPkgNavLink).toHaveClass('active');
    expect(within(nav).queryByRole('link', { name: /^Thailand Packages$/i })).not.toBeInTheDocument();
    expect(within(nav).queryByLabelText(/Select currency/i)).not.toBeInTheDocument();
    expect(within(nav).queryByText(/USD/i)).not.toBeInTheDocument();

    const packagesSection = screen.getByLabelText(/Thailand Travel Packages/i);
    expect(packagesSection).toBeInTheDocument();
    expect(within(packagesSection).getByRole('heading', { name: /Classic Package/i })).toBeInTheDocument();
    expect(within(packagesSection).getByRole('heading', { name: /Signature Package/i })).toBeInTheDocument();
    expect(within(packagesSection).getByRole('heading', { name: /Elite Package/i })).toBeInTheDocument();
    expect(within(packagesSection).getByText('₹15,999')).toBeInTheDocument();
    expect(within(packagesSection).getByText('₹19,999')).toBeInTheDocument();
    expect(within(packagesSection).getByText('₹24,999')).toBeInTheDocument();
    expect(within(packagesSection).getByText('3-Star Hotel')).toBeInTheDocument();
    expect(within(packagesSection).getAllByText('4-Star Hotel')).toHaveLength(2);

    // Package-specific WhatsApp links
    const classicWa = within(packagesSection).getByRole('link', {
      name: /Enquire about Thailand Classic Package on WhatsApp/i
    });
    expect(decodeURIComponent(classicWa.getAttribute('href'))).toContain(
      'Hello Suvihar Global Tours! I am interested in the Thailand Classic Package priced at ₹15,999. Please share more details.'
    );
    const signatureWa = within(packagesSection).getByRole('link', {
      name: /Enquire about Thailand Signature Package on WhatsApp/i
    });
    expect(decodeURIComponent(signatureWa.getAttribute('href'))).toContain(
      'Hello Suvihar Global Tours! I am interested in the Thailand Signature Package priced at ₹19,999. Please share more details.'
    );
    const eliteWa = within(packagesSection).getByRole('link', {
      name: /Enquire about Thailand Elite Package on WhatsApp/i
    });
    expect(decodeURIComponent(eliteWa.getAttribute('href'))).toContain(
      'Hello Suvihar Global Tours! I am interested in the Thailand Elite Package priced at ₹24,999. Please share more details.'
    );

    // View Full Itinerary modal displays all 5 days for Signature & Elite and closes cleanly
    const itineraryButtons = within(packagesSection).getAllByRole('button', {
      name: /View Full Itinerary/i
    });
    expect(itineraryButtons).toHaveLength(3);
    fireEvent.click(itineraryButtons[1]);
    const sigModal = screen.getByRole('dialog', {
      name: /Thailand Signature Package Full Itinerary/i
    });
    expect(within(sigModal).getByText('Airport pickup to hotel')).toBeInTheDocument();
    expect(within(sigModal).getByText('Art in Paradise with lunch')).toBeInTheDocument();
    expect(within(sigModal).getByText('Own shopping')).toBeInTheDocument();
    fireEvent.click(within(sigModal).getByRole('button', { name: /Close itinerary modal/i }));

    fireEvent.click(itineraryButtons[2]);
    const pkgModal = screen.getByRole('dialog', {
      name: /Thailand Elite Package Full Itinerary/i
    });
    expect(within(pkgModal).getByText('Day 1')).toBeInTheDocument();
    expect(within(pkgModal).getByText('Day 5')).toBeInTheDocument();
    expect(within(pkgModal).getByText('Evening cruise dinner')).toBeInTheDocument();
    expect(within(pkgModal).getByText('Own shopping')).toBeInTheDocument();
    expect(within(pkgModal).getByText('Safari World')).toBeInTheDocument();
    fireEvent.click(within(pkgModal).getByRole('button', { name: /Close itinerary modal/i }));
    expect(
      screen.queryByRole('dialog', { name: /Thailand Elite Package Full Itinerary/i })
    ).not.toBeInTheDocument();

    // Footer & Contact page verify official clickable contact links and all 6 destination local times
    const footer = screen.getByRole('contentinfo');
    [
      { label: /Dubai \(Dubai\) local time/i, city: 'Dubai' },
      { label: /Bali \(Bali\) local time/i, city: 'Bali' },
      { label: /Sri Lanka \(Colombo\) local time/i, city: 'Colombo' },
      { label: /Thailand \(Bangkok\) local time/i, city: 'Bangkok' },
      { label: /Vietnam \(Hanoi\) local time/i, city: 'Hanoi' },
      { label: /Nepal \(Kathmandu\) local time/i, city: 'Kathmandu' }
    ].forEach(({ label, city }) => {
      const clockCard = within(footer).getByLabelText(label);
      expect(within(clockCard).getByText(city)).toBeInTheDocument();
      expect(clockCard.textContent).toMatch(/\d{2}:\d{2}/);
    });
    expect(within(footer).getByRole('link', { name: /\+91 70133 92123/i })).toHaveAttribute(
      'href',
      'tel:+917013392123'
    );
    expect(within(footer).getByRole('link', { name: /info@smarkitechglobal\.com/i })).toHaveAttribute(
      'href',
      'mailto:info@smarkitechglobal.com'
    );
    expect(within(footer).getByRole('link', { name: /WhatsApp Us/i })).toHaveAttribute(
      'href',
      WHATSAPP_URL
    );
    expect(within(footer).getByText(
      /D\.No\. 5-261\/12, SS Naidu Green City/i
    )).toBeInTheDocument();
    const footerMapsLink = within(footer).getByRole('link', { name: /View on Google Maps/i });
    expect(footerMapsLink).toHaveAttribute('href', 'https://maps.app.goo.gl/v1JvjsNUzmNi16cP6');
    expect(footerMapsLink).toHaveAttribute('target', '_blank');

    expect(
      screen.getByRole('link', { name: /Chat with Suvihar Global Tours on WhatsApp/i })
    ).toHaveAttribute('href', WHATSAPP_URL);

    fireEvent.click(within(nav).getByRole('link', { name: /^Contact$/i }));
    await screen.findByRole(
      'heading',
      { name: /Let’s Design Your Next/i },
      { timeout: 4000 }
    );
    const mainSection = screen.getByRole('main');
    const mapsLink = within(mainSection).getByRole('link', { name: /View on Google Maps/i });
    expect(mapsLink).toHaveAttribute('href', 'https://maps.app.goo.gl/v1JvjsNUzmNi16cP6');

    const getDirectionsLink = within(mainSection).getByRole('link', { name: /Get Directions/i });
    expect(getDirectionsLink).toHaveAttribute('href', 'https://maps.app.goo.gl/v1JvjsNUzmNi16cP6');

    const mapIframe = within(mainSection).getByTitle(
      /Suvihar Global Tours Office Location on Google Maps/i
    );
    expect(mapIframe).toBeInTheDocument();
    expect(mapIframe.getAttribute('src')).toContain('output=embed');
    const numberLinks = within(mainSection).getAllByRole('link', {
      name: /\+91 70133 92123/i
    });
    expect(numberLinks.map((el) => el.getAttribute('href'))).toEqual([
      'tel:+917013392123',
      WHATSAPP_URL
    ]);
    expect(within(mainSection).getByRole('link', { name: /info@smarkitechglobal\.com/i })).toHaveAttribute(
      'href',
      'mailto:info@smarkitechglobal.com'
    );
    const openWaChatBtn = within(mainSection).getByRole('link', { name: /Open WhatsApp Chat/i });
    expect(openWaChatBtn).toHaveAttribute('href', WHATSAPP_URL);
    expect(openWaChatBtn.querySelector('svg.travelik-icon')).toBeInTheDocument();
  }, 25000);

  test('End-to-end QA: Modals, Keyboard Accessibility, Image Alt Text, About, FAQ, Trips empty-state & zero console warnings', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    try {
      const { container } = render(<App />);

      // 1. Check every rendered img on Home has non-empty alt text
      container.querySelectorAll('img').forEach((img) => {
        expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
      });

      // 2. Destination Modal: open Thailand -> verify Bangkok & Pattaya -> close via Escape key
      const destinationsSection = document.getElementById('destinations');
      const thailandHeading = within(destinationsSection).getByRole('heading', { name: 'Thailand' });
      fireEvent.click(thailandHeading.closest('article'));

      const destDialog = screen.getByRole('dialog', { name: /Thailand details/i });
      expect(within(destDialog).getByText('Bangkok')).toBeInTheDocument();
      expect(within(destDialog).getByText('Pattaya')).toBeInTheDocument();
      expect(within(destDialog).getByRole('link', { name: /WhatsApp/i })).toHaveAttribute(
        'href',
        WHATSAPP_URL
      );
      fireEvent.keyDown(window, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: /Thailand details/i })).not.toBeInTheDocument();

      // 3. Window Portal mode switch & full 6-destination selector (including Sri Lanka – CMB, never truncated "Sri")
      const windowSection = document.getElementById('window-portal');
      expect(windowSection).toBeInTheDocument();
      const windowButtons = Array.from(windowSection.querySelectorAll('.window-dest-btn'));
      expect(windowButtons).toHaveLength(6);
      [
        { name: 'Bali', code: 'DPS' },
        { name: 'Dubai', code: 'DXB' },
        { name: 'Sri Lanka', code: 'CMB' },
        { name: 'Thailand', code: 'BKK' },
        { name: 'Vietnam', code: 'HAN' },
        { name: 'Nepal', code: 'KTM' }
      ].forEach(({ name, code }, idx) => {
        expect(windowButtons[idx]).toHaveTextContent(name);
        expect(windowButtons[idx]).toHaveTextContent(code);
      });
      fireEvent.click(within(windowSection).getByRole('button', { name: /Sri Lanka/i }));
      const exploreSriLankaBtn = within(windowSection).getByRole('button', {
        name: /Explore Sri Lanka/i
      });
      expect(exploreSriLankaBtn).toBeInTheDocument();
      fireEvent.click(exploreSriLankaBtn);
      expect(screen.getByRole('dialog', { name: /Sri Lanka details/i })).toBeInTheDocument();
      fireEvent.keyDown(window, { key: 'Escape' });

      fireEvent.click(screen.getByRole('button', { name: /Scenic Train Window/i }));
      expect(screen.getByText(/SCENIC RAIL PASSAGE/i)).toBeInTheDocument();

      // 3b. Interactive Globe / Launch Custom Flight Path
      // Default route: India -> Bali (DPS); Default featured destination beacon: Thailand (BKK)
      const globeSection = document.getElementById('globe');
      expect(globeSection).toBeInTheDocument();
      const fromHubSelect = within(globeSection).getByLabelText(/^From Hub$/i);
      const toDestSelect = within(globeSection).getByLabelText(/^To Destination$/i);

      expect(
        Array.from(fromHubSelect.querySelectorAll('option')).map((o) => o.textContent.trim())
      ).toEqual(['🇮🇳 India']);
      expect(
        Array.from(toDestSelect.querySelectorAll('option')).map((o) => o.textContent.trim())
      ).toEqual([
        '🇮🇩 Bali (DPS)',
        '🇦🇪 Dubai (DXB)',
        '🇱🇰 Sri Lanka (CMB)',
        '🇹🇭 Thailand (BKK)',
        '🇻🇳 Vietnam (HAN)',
        '🇳🇵 Nepal (KTM)'
      ]);
      expect(toDestSelect.value).toBe('bali');

      // Thailand is the default featured highlighted destination on the globe (independent of India -> Bali flight path)
      expect(within(globeSection).getByText(/Featured • Thailand • BKK/i)).toBeInTheDocument();
      expect(within(globeSection).getByText('Thailand, Thailand (BKK)')).toBeInTheDocument();
      expect(within(globeSection).getByRole('button', { name: /Open Thailand Popup/i })).toBeInTheDocument();

      // Default active flight path indicator displays India -> Bali (DPS)
      expect(globeSection.querySelector('.globe-route-chip')).toHaveTextContent(/India\s*→\s*Bali \(DPS\)/i);

      // Verify India departure flag + all 6 India-to-destination Enquire buttons (and no non-India curated routes)
      expect(within(globeSection).getAllByRole('img', { name: /India flag/i }).length).toBeGreaterThan(0);
      expect(globeSection.querySelectorAll('.route-select-item')).toHaveLength(6);
      ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'].forEach((destName) => {
        expect(
          within(globeSection).getByText(new RegExp(`India → ${destName} • Custom Plan`))
        ).toBeInTheDocument();
        const enquireLink = within(globeSection).getByRole('link', {
          name: new RegExp(`Enquire about India to ${destName} route on WhatsApp`, 'i')
        });
        expect(decodeURIComponent(enquireLink.getAttribute('href'))).toContain(
          `India to ${destName}`
        );
      });
      expect(within(globeSection).queryByText(/Dubai → Bali • Custom Plan/)).not.toBeInTheDocument();

      // Selecting Sri Lanka updates the active flight route to India -> Sri Lanka (CMB) while keeping Thailand featured
      fireEvent.change(toDestSelect, { target: { value: 'srilanka' } });
      fireEvent.click(within(globeSection).getByRole('button', { name: /Fly custom route/i }));
      const customEnquireLink = within(globeSection).getByRole('link', {
        name: /Enquire about India to Sri Lanka flight route on WhatsApp/i
      });
      expect(decodeURIComponent(customEnquireLink.getAttribute('href'))).toContain('India to Sri Lanka');
      expect(within(globeSection).getByText(/Featured • Thailand • BKK/i)).toBeInTheDocument();
      expect(within(globeSection).getByText('Thailand, Thailand (BKK)')).toBeInTheDocument();

      // Reset route to Bali
      fireEvent.change(toDestSelect, { target: { value: 'bali' } });

      // 4. Booking Modal (opened via existing CTA) & Navbar has no "Plan Journey" button
      const nav = screen.getByRole('navigation');
      expect(within(nav).queryByRole('button', { name: /Plan Journey/i })).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /Plan a Custom Trip/i }));
      expect(screen.getByRole('dialog', { name: /Concierge booking planner/i })).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));

      // 5. About page + 6 individual destination service cards + SEO title + zero removed destination claims
      fireEvent.click(within(nav).getByRole('link', { name: /^About$/i }));
      expect(
        await screen.findByRole('heading', { level: 1, name: /About Us/i }, { timeout: 4000 })
      ).toBeInTheDocument();
      expect(document.title).toBe('Suvihar Global Tours — About Our Global Expertise');
      expect(screen.queryByText(/48\+ Countries|18k\+|99%/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Custom Plans/i)).not.toBeInTheDocument();
      const founderSection = screen.getByRole('region', { name: /Meet Our Founder/i });
      expect(
        within(founderSection).getByRole('heading', { level: 2, name: /Meet Our Founder/i })
      ).toBeInTheDocument();
      expect(
        within(founderSection).getByRole('heading', { level: 3, name: /Sumanth Sade/i })
      ).toBeInTheDocument();
      expect(within(founderSection).getByText(/S Markitech Global/i)).toBeInTheDocument();
      expect(
        within(founderSection).getByText(
          /Our dream is to make the world feel closer to every Telugu traveller\./i
        )
      ).toBeInTheDocument();
      const craftSection = screen.getByRole('region', {
        name: /Signature Suvihar Global Tours Services/i
      });
      [
        { badge: 'BALI', title: 'Bali Island & Rice Fields' },
        { badge: 'DUBAI', title: 'Dubai City & Desert Experiences' },
        { badge: 'SRI LANKA', title: 'Sri Lanka Beaches & Tea Gardens' },
        { badge: 'THAILAND', title: 'Thailand Tropical Beaches & City Experiences' },
        { badge: 'VIETNAM', title: 'Vietnam Landscapes & Culture' },
        { badge: 'NEPAL', title: 'Nepal – Where Nature Meets Culture' }
      ].forEach(({ badge, title }) => {
        expect(within(craftSection).getByText(badge)).toBeInTheDocument();
        expect(within(craftSection).getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
      });
      expect(craftSection.querySelectorAll('.craft-service-card')).toHaveLength(6);
      expect(craftSection.querySelectorAll('img.craft-service-bg')).toHaveLength(6);
      const featuredCraftCard = craftSection.querySelector('.craft-service-card.is-featured');
      expect(featuredCraftCard).toBeInTheDocument();
      expect(within(featuredCraftCard).getByText('THAILAND')).toBeInTheDocument();
      expect(within(featuredCraftCard).getByText(/FEATURED DESTINATION/i)).toBeInTheDocument();

      // 6. Trips & Packages page dropdown filters (6 destinations, 28 Indian states + 8 UTs, 7 styles) & empty-state reset
      fireEvent.click(within(nav).getByRole('link', { name: /^Trips & Packages$/i }));
      const destSelect = await screen.findByLabelText(/Search Destination/i, {}, { timeout: 4000 });
      const regionSelect = screen.getByLabelText(/^Region$/i);
      const styleSelect = screen.getByLabelText(/^Reference$/i);

      expect(
        Array.from(destSelect.querySelectorAll('option')).map((o) => o.textContent.trim())
      ).toEqual(['All Destinations', 'Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal']);

      const regionOptions = Array.from(regionSelect.querySelectorAll('option')).map((o) =>
        o.textContent.trim()
      );
      expect(regionOptions[0]).toBe('All Regions');
      expect(regionOptions[1]).toBe('Select Indian State / UT');
      // 1 All Regions + 1 disabled placeholder + 28 states + 8 UTs = 38 options
      expect(regionOptions).toHaveLength(38);
      expect(regionOptions).toContain('Andhra Pradesh');
      expect(regionOptions).toContain('West Bengal');
      expect(regionOptions).toContain('Delhi');
      expect(regionOptions).toContain('Puducherry');

      expect(
        Array.from(styleSelect.querySelectorAll('option')).map((o) => o.textContent.trim())
      ).toEqual([
        'All',
        'Island Escape',
        'City & Desert',
        'Scenic & Culture',
        'Beaches & City',
        'Nature & Culture',
        'Himalayan Heritage'
      ]);

      // Selecting Thailand filters to 1 destination + shows Thailand packages
      fireEvent.change(destSelect, { target: { value: 'Thailand' } });
      expect(screen.getByText(/Showing 1 curated destination$/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Thailand Travel Packages/i)).toBeInTheDocument();

      // Selecting All Destinations restores all 6
      fireEvent.change(destSelect, { target: { value: 'All' } });
      expect(screen.getByText(/Showing 6 curated destinations/i)).toBeInTheDocument();

      // Selecting an Indian State displays empty state without inventing Indian packages
      fireEvent.change(regionSelect, { target: { value: 'Andhra Pradesh' } });
      expect(screen.getByText(/No destinations match your current filter/i)).toBeInTheDocument();
      expect(screen.queryByLabelText(/Thailand Travel Packages/i)).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: /Show All Destinations/i }));
      expect(screen.getByText(/Showing 6 curated destinations/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Thailand Travel Packages/i)).toBeInTheDocument();

      // Selecting a Style filters cleanly without breaking other filters
      fireEvent.change(styleSelect, { target: { value: 'Island Escape' } });
      expect(screen.getByText(/Showing 1 curated destination$/i)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /^Reset$/i }));
      expect(screen.getByText(/Showing 6 curated destinations/i)).toBeInTheDocument();

      // 7. Footer destination link opens corresponding Gallery destination
      const footer = screen.getByRole('contentinfo');
      fireEvent.click(within(footer).getByRole('link', { name: /^Nepal$/i }));
      expect(
        await screen.findByLabelText(/Nepal Gallery Section/i, {}, { timeout: 4000 })
      ).toBeInTheDocument();
      expect(document.title).toBe('Suvihar Global Tours — Nepal Travel Gallery');

      // 8. Browser Back/Forward (popstate) synchronizes currentPage and galleryCategory
      act(() => {
        window.history.replaceState(null, '', '#trips');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
      expect(
        await screen.findByRole('heading', { level: 2, name: /Client Destinations/i }, { timeout: 4000 })
      ).toBeInTheDocument();

      act(() => {
        window.history.replaceState(null, '', '#gallery/vietnam');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
      expect(
        await screen.findByLabelText(/Vietnam Gallery Section/i, {}, { timeout: 4000 })
      ).toBeInTheDocument();
      expect(screen.queryByLabelText(/Nepal Gallery Section/i)).not.toBeInTheDocument();
      expect(document.title).toBe('Suvihar Global Tours — Vietnam Travel Gallery');

      expect(errorSpy).not.toHaveBeenCalled();
      expect(warnSpy).not.toHaveBeenCalled();
    } finally {
      errorSpy.mockRestore();
      warnSpy.mockRestore();
    }
  }, 40000);

  test('Traveler Guide FAQ destination dropdown expands/collapses and navigates all 6 destinations to their local gallery images', async () => {
    window.history.replaceState(null, '', '#home');
    render(<App />);

    const expectedRoutes = [
      { name: 'Bali', slug: 'bali', folder: '/images/gallery/bali/' },
      { name: 'Dubai', slug: 'dubai', folder: '/images/gallery/dubai/' },
      { name: 'Sri Lanka', slug: 'srilanka', folder: '/images/gallery/srilanka/' },
      { name: 'Thailand', slug: 'thailand', folder: '/images/gallery/thailand/' },
      { name: 'Vietnam', slug: 'vietnam', folder: '/images/gallery/vietnam/' },
      { name: 'Nepal', slug: 'nepal', folder: '/images/gallery/nepal/' }
    ];

    for (const dest of expectedRoutes) {
      // Navigate back to Home so FAQ section is mounted
      act(() => {
        window.history.replaceState(null, '', '#home');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });

      const faqSection = await screen.findByText(/Which destinations can I explore with Suvihar Global Tours\?/i);
      const faqContainer = faqSection.closest('#faq');
      const triggerBtn = within(faqContainer).getByRole('button', {
        name: /Which destinations can I explore with Suvihar Global Tours\?/i
      });
      expect(triggerBtn).toHaveAttribute('aria-expanded', 'true');

      // Expand "Why Choose Suvihar Global Tours?" FAQ item and verify exact content
      const whyChooseBtn = within(faqContainer).getByRole('button', {
        name: /Why Choose Suvihar Global Tours\?/i
      });
      fireEvent.click(whyChooseBtn);
      expect(whyChooseBtn).toHaveAttribute('aria-expanded', 'true');
      expect(
        within(faqContainer).getByText(
          /We make your trip easy and comfortable with Telugu-speaking and local Thai guides, tasty Indian food, comfortable 4-star hotels, and lunch and dinner included throughout your trip\./i
        )
      ).toBeInTheDocument();
      expect(
        within(faqContainer).getByText(/Enjoy your trip\. We'll take care of the rest!/i)
      ).toBeInTheDocument();

      // Re-open faq1 and verify collapse/expand
      fireEvent.click(triggerBtn);
      expect(triggerBtn).toHaveAttribute('aria-expanded', 'true');
      fireEvent.click(triggerBtn);
      expect(triggerBtn).toHaveAttribute('aria-expanded', 'false');
      fireEvent.click(triggerBtn);
      expect(triggerBtn).toHaveAttribute('aria-expanded', 'true');

      const destList = within(faqContainer).getByRole('list', { name: /Explore destinations/i });
      const destLinks = within(destList).getAllByRole('link');
      expect(destLinks.map((l) => l.textContent.trim())).toEqual(
        expectedRoutes.map((r) => r.name)
      );

      const targetLink = within(destList).getByRole('link', { name: new RegExp(`^${dest.name}$`, 'i') });
      expect(targetLink).toHaveAttribute('href', `#gallery/${dest.slug}`);
      fireEvent.click(targetLink);

      const gallerySection = await screen.findByLabelText(
        new RegExp(`${dest.name} Gallery Section`, 'i'),
        {},
        { timeout: 4000 }
      );
      expect(window.location.hash).toBe(`#gallery/${dest.slug}`);
      expect(document.title).toBe(`Suvihar Global Tours — ${dest.name} Travel Gallery`);

      const imgs = gallerySection.querySelectorAll('img');
      expect(imgs.length).toBe(5);
      imgs.forEach((img) => {
        expect(img.getAttribute('src')).toContain(dest.folder);
      });
    }
  }, 40000);

  test('Preloader and page-to-page navigation show 2s initial official logo loader and centered transition loader without duplicates', async () => {
    jest.useFakeTimers();
    const origMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn()
    }));

    try {
      window.history.replaceState(null, '', '#home');
      render(<App />);

      // 1. Initial 2-second brand logo loader with globe, airplane orbit, flight trail & progress bar
      const initialLoader = screen.getByTestId('initial-brand-loader');
      expect(initialLoader).toBeInTheDocument();
      expect(initialLoader).not.toHaveClass('is-lifting');
      expect(initialLoader.querySelector('.loader-globe-svg')).toBeInTheDocument();
      expect(initialLoader.querySelector('.loader-flight-trail')).toBeInTheDocument();
      expect(initialLoader.querySelector('.loader-flight-orbit-plane')).toBeInTheDocument();
      expect(initialLoader.querySelector('.loader-progress-track')).toBeInTheDocument();
      const initialLogo = within(initialLoader).getByAltText(/Suvihar Global Tours/i);
      expect(initialLogo.getAttribute('src')).toContain('/images/logo/logo.jpeg');

      act(() => {
        jest.advanceTimersByTime(1550);
      });
      expect(initialLoader).toHaveClass('is-lifting');

      act(() => {
        jest.advanceTimersByTime(450);
      });
      expect(screen.queryByTestId('initial-brand-loader')).not.toBeInTheDocument();

      // 2. Same-page navigation does not trigger unnecessary loader
      const nav = screen.getByRole('navigation');
      fireEvent.click(within(nav).getByRole('link', { name: /^Home$/i }));
      const navLoader = screen.getByTestId('page-navigation-loader');
      expect(navLoader).not.toHaveClass('is-active');

      // 3. Home -> About navigation shows centered AnimatedLogoLoader then transitions cleanly
      fireEvent.click(within(nav).getByRole('link', { name: /^About$/i }));
      expect(navLoader).toHaveClass('is-active');
      expect(navLoader.querySelector('.loader-globe-svg')).toBeInTheDocument();
      expect(navLoader.querySelector('.loader-flight-orbit-plane')).toBeInTheDocument();
      const navLogo = within(navLoader).getByAltText(/Suvihar Global Tours/i);
      expect(navLogo.getAttribute('src')).toContain('/images/logo/logo.jpeg');

      act(() => {
        jest.advanceTimersByTime(360);
      });
      act(() => {
        jest.advanceTimersByTime(220);
      });
      expect(navLoader).not.toHaveClass('is-active');
      expect(
        await screen.findByRole('heading', { level: 1, name: /About Us/i }, { timeout: 4000 })
      ).toBeInTheDocument();

      // 4. About -> Trips & Packages navigation shows loader then transitions cleanly
      fireEvent.click(within(nav).getByRole('link', { name: /^Trips & Packages$/i }));
      expect(navLoader).toHaveClass('is-active');
      act(() => {
        jest.advanceTimersByTime(580);
      });
      expect(navLoader).not.toHaveClass('is-active');
      expect(
        await screen.findByRole('heading', { level: 2, name: /Client Destinations/i }, { timeout: 4000 })
      ).toBeInTheDocument();

      // 5. Browser Back navigation (popstate) works immediately without getting blocked by loader
      act(() => {
        window.history.replaceState(null, '', '#about');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
      expect(navLoader).not.toHaveClass('is-active');
      expect(
        await screen.findByRole('heading', { level: 1, name: /About Us/i }, { timeout: 4000 })
      ).toBeInTheDocument();
    } finally {
      window.matchMedia = origMatchMedia;
      jest.useRealTimers();
    }
  });
});
