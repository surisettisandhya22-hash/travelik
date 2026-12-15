import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import TripsStatusBoard from './components/TripsStatusBoard';
import UpcomingTripsStrip from './components/UpcomingTripsStrip';
import {
  DESTINATIONS,
  EXPERIENCES,
  GALLERY_ITEMS,
  SPECIAL_OFFERS,
  TOUR_PACKAGES,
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
  test('uses only PNG/JPG/JPEG formats and preserves all 9 AI images plus 44 gallery images (Bali, Dubai, Sri Lanka, Thailand, Vietnam, Nepal)', () => {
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

    expect(GALLERY_ITEMS).toHaveLength(44);
    expect(new Set(GALLERY_ITEMS.map((g) => g.image)).size).toBe(44);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Bali')).toHaveLength(10);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Dubai')).toHaveLength(8);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Sri Lanka')).toHaveLength(7);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Thailand')).toHaveLength(6);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Vietnam')).toHaveLength(7);
    expect(GALLERY_ITEMS.filter((g) => g.category === 'Nepal')).toHaveLength(6);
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

  test('UpcomingTripsStrip renders booking closing countdown (Days, Hrs, Min, Sec) and closes independently of trip start date', () => {
    jest.useFakeTimers();
    // Target closing is 2026-12-18T23:59:59+05:30 -> 12d 05h 32m 18s remaining
    jest.setSystemTime(new Date('2026-12-06T18:27:41+05:30'));

    const { container, rerender } = render(<UpcomingTripsStrip />);
    const mainBanner = container.querySelector('.upcoming-banner-inner');
    const titleMarquee = container.querySelector('.upcoming-title-marquee');
    expect(container.querySelector('.upcoming-banner-wrapper')).toBeInTheDocument();
    expect(container.querySelector('.upcoming-orbit-backdrop')).toBeInTheDocument();
    expect(container.querySelector('.upcoming-orbit-plane-wrap')).toBeInTheDocument();
    expect(container.querySelector('.upcoming-vertical-marquee-group')).toBeNull();
    expect(titleMarquee).toBeInTheDocument();
    expect(container.querySelector('.upcoming-title-marquee-track')).toBeInTheDocument();
    expect(container.querySelectorAll('.upcoming-title-marquee-item')).toHaveLength(4);
    expect(container.querySelector('marquee')).toBeNull();

    // Only "Manali Trip" heading sits inside the horizontal marquee; badge, brand, date, duration & countdown remain static
    expect(within(mainBanner).getByText(/UPCOMING TRIP \| MANALI/)).toBeInTheDocument();
    expect(within(mainBanner).getByText(/SUVVIHAR GLOBAL TOURS/i)).toBeInTheDocument();
    expect(within(titleMarquee).getByRole('heading', { name: /Manali Trip/i })).toBeInTheDocument();
    expect(within(mainBanner).getByText(/December 20, 2026/i)).toBeInTheDocument();
    expect(within(mainBanner).getByText(/5 Days \/ 4 Nights/i)).toBeInTheDocument();
    expect(within(mainBanner).getByText(/BOOKING CLOSES IN/i)).toBeInTheDocument();

    const timer = within(mainBanner).getByRole('timer', {
      name: /Booking closing countdown for Manali Trip/i
    });
    expect(within(timer).getByText('12')).toBeInTheDocument();
    expect(within(timer).getByText('Days')).toBeInTheDocument();
    expect(within(timer).getByText('05')).toBeInTheDocument();
    expect(within(timer).getByText('Hrs')).toBeInTheDocument();
    expect(within(timer).getByText('32')).toBeInTheDocument();
    expect(within(timer).getByText('Min')).toBeInTheDocument();
    expect(within(timer).getByText('18')).toBeInTheDocument();
    expect(within(timer).getByText('Sec')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(within(timer).getByText('17')).toBeInTheDocument();

    expect(within(mainBanner).getByRole('link', { name: /Book Now/i })).toHaveAttribute(
      'href',
      WHATSAPP_URL
    );
    expect(WHATSAPP_URL.startsWith('https://wa.me/917013392123?text=')).toBe(true);
    expect(decodeURIComponent(WHATSAPP_URL.split('?text=')[1])).toBe(WHATSAPP_ENQUIRY_MESSAGE);
    expect(WHATSAPP_ENQUIRY_MESSAGE).toBe(
      "Hello SUVVIHAR GLOBAL TOURS!\n\nI'm interested in your travel packages. Please share more details about your destinations, available packages and pricing.\n\nThank you!"
    );

    // Booking closing deadline passes on Dec 19 (still before Dec 20 trip start date)
    jest.setSystemTime(new Date('2026-12-19T00:00:00+05:30'));
    rerender(<UpcomingTripsStrip key="closed" />);
    const closedMainBanner = container.querySelector('.upcoming-banner-inner');
    expect(within(closedMainBanner).getByText(/^Booking Closed$/i)).toBeInTheDocument();
    expect(
      within(closedMainBanner).getByText(/Booking Closed — Bookings for this trip are now closed\./i)
    ).toBeInTheDocument();
    expect(within(closedMainBanner).queryByRole('link', { name: /Book Now/i })).not.toBeInTheDocument();
    expect(within(closedMainBanner).getByRole('button', { name: /Book Now/i })).toBeDisabled();
    expect(within(closedMainBanner).queryByRole('timer')).not.toBeInTheDocument();
    // Trip date remains visible even after bookings close
    expect(within(closedMainBanner).getByText(/December 20, 2026/i)).toBeInTheDocument();

    // Booking status depends strictly on bookingClosingDate, not startDate
    const customTrip = {
      startDate: '2026-12-01T00:00:00+05:30',
      bookingClosingDate: '2026-12-25',
      bookingClosingTime: '18:00:00+05:30'
    };
    const dec20Ms = new Date('2026-12-20T12:00:00+05:30').getTime();
    expect(getBookingClosingMs(customTrip)).toBe(new Date('2026-12-25T18:00:00+05:30').getTime());
    expect(getBookingStatus(customTrip, dec20Ms)).toBe('open');
  });
});

describe('SUVVIHAR GLOBAL TOURS Application & Gallery Navigation', () => {
  test('renders SUVVIHAR GLOBAL TOURS logo & branding, Gallery dropdown (6 destinations), separate Gallery page & Trips categories', async () => {
    render(<App />);

    expect(document.title).toMatch(/SUVVIHAR GLOBAL TOURS/i);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('travelik-navbar');
    expect(nav).not.toHaveClass('fixed-top');
    expect(within(nav).getByAltText(/SUVVIHAR GLOBAL TOURS logo/i)).toHaveAttribute(
      'src',
      expect.stringMatching(/\/images\/logo\/logo\.jpeg$/)
    );
    expect(within(nav).getByText(/^SUVVIHAR$/i)).toBeInTheDocument();
    expect(within(nav).getByText(/^GLOBAL TOURS$/i)).toBeInTheDocument();

    // Home Upcoming Trips strip remains intact
    const upcomingRegion = screen.getByRole('region', { name: /Upcoming Trips/i });
    expect(within(upcomingRegion).getByRole('heading', { name: /Manali Trip/i })).toBeInTheDocument();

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

    // Click main Gallery link -> opens separate Travel Gallery page with all 6 destinations & uniform 4:3 grid
    fireEvent.click(within(nav).getByRole('link', { name: /^Gallery$/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Travel Gallery/i }, { timeout: 4000 })
    ).toBeInTheDocument();
    const baliSection = screen.getByLabelText(/Bali Gallery Section/i);
    const dubaiSection = screen.getByLabelText(/Dubai Gallery Section/i);
    const sriLankaSection = screen.getByLabelText(/Sri Lanka Gallery Section/i);
    const thailandSection = screen.getByLabelText(/Thailand Gallery Section/i);
    const vietnamSection = screen.getByLabelText(/Vietnam Gallery Section/i);
    const nepalSection = screen.getByLabelText(/Nepal Gallery Section/i);
    expect(baliSection).toBeInTheDocument();
    expect(dubaiSection).toBeInTheDocument();
    expect(sriLankaSection).toBeInTheDocument();
    expect(thailandSection).toBeInTheDocument();
    expect(vietnamSection).toBeInTheDocument();
    expect(nepalSection).toBeInTheDocument();

    expect(
      within(baliSection).getByRole('heading', { name: /Experience the Beauty of Bali/i })
    ).toBeInTheDocument();
    expect(
      within(baliSection).getByText(
        /Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast\./i
      )
    ).toBeInTheDocument();
    expect(
      within(dubaiSection).getByRole('heading', { name: /Make Your Dubai Holiday Special/i })
    ).toBeInTheDocument();
    expect(
      within(sriLankaSection).getByRole('heading', { name: /Discover the Beauty of Sri Lanka/i })
    ).toBeInTheDocument();
    expect(
      within(thailandSection).getByRole('heading', {
        name: /THAILAND – WHERE EVERY MOMENT FEELS EXTRAORDINARY/i
      })
    ).toBeInTheDocument();
    expect(within(thailandSection).getByText('Bangkok')).toBeInTheDocument();
    expect(within(thailandSection).getByText('Pattaya')).toBeInTheDocument();
    expect(
      within(vietnamSection).getByRole('heading', { name: /Discover the Beauty of Vietnam/i })
    ).toBeInTheDocument();
    expect(
      within(vietnamSection).getByText(/4-star hotel accommodation, transfers and travel arrangements/i)
    ).toBeInTheDocument();
    expect(
      within(nepalSection).getByRole('heading', { name: /Discover Nepal – Where Nature Meets Culture/i })
    ).toBeInTheDocument();
    expect(
      within(nepalSection).getByRole('heading', {
        name: /NEPAL – EXPERIENCE THE MAGIC OF THE HIMALAYAS/i
      })
    ).toBeInTheDocument();
    expect(
      within(nepalSection).getByText(
        /Discover the charm of Nepal, a land of towering mountains, peaceful landscapes and timeless traditions\./i
      )
    ).toBeInTheDocument();

    expect(baliSection.querySelectorAll('.col-12.col-md-6.col-lg-4')).toHaveLength(10);
    expect(baliSection.querySelectorAll('.gallery-wide-img')).toHaveLength(10);
    expect(dubaiSection.querySelectorAll('.col-12.col-md-6.col-lg-4')).toHaveLength(8);
    expect(dubaiSection.querySelectorAll('.gallery-wide-img')).toHaveLength(8);
    expect(vietnamSection.querySelectorAll('.col-12.col-md-6.col-lg-4')).toHaveLength(7);
    expect(vietnamSection.querySelectorAll('.gallery-wide-img')).toHaveLength(7);
    expect(nepalSection.querySelectorAll('.col-12.col-md-6.col-lg-4')).toHaveLength(6);
    expect(nepalSection.querySelectorAll('.gallery-wide-img')).toHaveLength(6);
    expect(dubaiSection.querySelector('.gallery-masonry')).toBeNull();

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
    expect(within(lightbox).getByText(/1 \/ 7/i)).toBeInTheDocument();
    fireEvent.click(within(lightbox).getByRole('button', { name: /Next photo/i }));
    expect(within(lightbox).getByText(/2 \/ 7/i)).toBeInTheDocument();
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

    // Footer & Contact page verify official clickable contact links
    const footer = screen.getByRole('contentinfo');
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
      screen.getByRole('link', { name: /Chat with SUVVIHAR GLOBAL TOURS on WhatsApp/i })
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
      /SUVVIHAR GLOBAL TOURS Office Location on Google Maps/i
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
  }, 25000);
});
