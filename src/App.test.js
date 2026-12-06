import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import TripsStatusBoard from './components/TripsStatusBoard';
import UpcomingTripsStrip from './components/UpcomingTripsStrip';
import {
  DESTINATIONS,
  EXPERIENCES,
  GALLERY_ITEMS,
  SPECIAL_OFFERS,
  TOUR_PACKAGES
} from './data/travelData';
import { formatPrice } from './utils/currency';
import { getCountdownParts, getTripStatus } from './utils/tripStatus';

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
  test('uses only PNG/JPG/JPEG formats and preserves all 9 AI images plus 11 gallery images', () => {
    const allMedia = [
      ...DESTINATIONS.map((d) => d.image),
      ...TOUR_PACKAGES.map((p) => p.image),
      ...SPECIAL_OFFERS.map((o) => o.image),
      ...EXPERIENCES.map((e) => e.image),
      ...GALLERY_ITEMS.map((g) => g.image)
    ];

    allMedia.forEach((src) => {
      expect(src).toMatch(/^\/images\/.+\.(png|jpg|jpeg)$/i);
    });

    const expectedAiImages = [
      '/images/manali.jpg',
      '/images/swiss-alps.jpg',
      '/images/santorini.jpg',
      '/images/kyoto.jpg',
      '/images/maldives.jpg',
      '/images/iceland-aurora.jpg',
      '/images/amalfi-coast.jpg',
      '/images/marrakech.jpg',
      '/images/patagonia.jpg'
    ];
    expectedAiImages.forEach((imgPath) => {
      expect(DESTINATIONS.some((d) => d.image === imgPath)).toBe(true);
    });

    expect(GALLERY_ITEMS).toHaveLength(11);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Vietnam')).toHaveLength(5);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Bali')).toHaveLength(4);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Thailand')).toHaveLength(2);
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
      'https://wa.me/919999999999'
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

  test('UpcomingTripsStrip shows live departure message once December 20, 2026 arrives', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-22T12:00:00+05:30'));

    render(<UpcomingTripsStrip />);
    expect(
      screen.getByText(/Departing Now — Manali Winter Trip Departure Is Live!/i)
    ).toBeInTheDocument();
  });
});

describe('TRAVELIK Application & Gallery Navigation', () => {
  test('renders Gallery dropdown (Vietnam, Bali, Thailand), separate Gallery page & Trips categories', async () => {
    render(<App />);

    expect(document.title).toMatch(/TRAVELIK — Every Window Opens a New Adventure/i);

    // Home Upcoming Trips strip remains intact
    const upcomingRegion = screen.getByRole('region', { name: /Upcoming Trips/i });
    expect(within(upcomingRegion).getByText(/Manali Trip/i)).toBeInTheDocument();

    // Navbar Gallery dropdown contains exactly Vietnam, Bali, Thailand
    const nav = screen.getByRole('navigation');
    const dropdownToggle = within(nav).getByRole('button', {
      name: /Toggle Gallery destinations/i
    });
    fireEvent.click(dropdownToggle);

    const dropdownMenu = within(nav).getByRole('list', { name: /Gallery Destinations/i });
    const dropdownLinks = within(dropdownMenu).getAllByRole('link');
    expect(dropdownLinks.map((el) => el.textContent.trim())).toEqual([
      'Vietnam',
      'Bali',
      'Thailand'
    ]);

    // Click main Gallery link -> opens separate Travel Gallery page with all 3 destinations
    fireEvent.click(within(nav).getByRole('link', { name: /^Gallery$/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Travel Gallery/i }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Vietnam Gallery Section/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Bali Gallery Section/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Thailand Gallery Section/i)).toBeInTheDocument();

    // Click Bali in dropdown -> filters Gallery page to Bali images & test Lightbox
    fireEvent.click(within(dropdownMenu).getByRole('link', { name: /Bali/i }));
    expect(
      await screen.findByLabelText(/Bali Gallery Section/i, {}, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/Vietnam Gallery Section/i)).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Open Kelingking Cliff & Turquoise Cove in lightbox/i })
    );
    const lightbox = screen.getByRole('dialog', { name: /Gallery Lightbox/i });
    expect(within(lightbox).getByText(/1 \/ 4/i)).toBeInTheDocument();
    fireEvent.click(within(lightbox).getByRole('button', { name: /Next photo/i }));
    expect(within(lightbox).getByText(/2 \/ 4/i)).toBeInTheDocument();
    fireEvent.click(within(lightbox).getByRole('button', { name: /Close lightbox/i }));

    // Trips page renders Upcoming, Ongoing, Completed
    fireEvent.click(within(nav).getByRole('link', { name: /^Trips$/i }));
    const upcomingSched = await screen.findByLabelText(
      /Upcoming Trips Schedule/i,
      {},
      { timeout: 4000 }
    );
    expect(within(upcomingSched).getByText(/Manali Trip/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Ongoing Trips Schedule/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Completed Trips Schedule/i)).toBeInTheDocument();
  }, 25000);
});
