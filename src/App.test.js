import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import UpcomingTripsStrip from './components/UpcomingTripsStrip';
import { formatPrice } from './utils/currency';

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = () => null;
  window.scrollTo = () => {};
});

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState(null, '', '#home');
});

describe('formatPrice utility', () => {
  test('formats USD, INR, and EUR accurately', () => {
    expect(formatPrice(100, 'USD')).toBe('$100');
    expect(formatPrice(100, 'INR')).toBe('₹8,400');
    expect(formatPrice(100, 'EUR')).toBe('€92');
  });
});

describe('UpcomingTripsStrip countdown', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('shows live departure message once December 20, 2026 passes', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-22T12:00:00+05:30'));

    render(<UpcomingTripsStrip />);
    expect(
      screen.getByText(/Departing Now — Manali Winter Trip Departure Is Live!/i)
    ).toBeInTheDocument();
  });
});

describe('TRAVELIK Application', () => {
  test('renders Home features, persists currency, handles modals & 4-page navigation', async () => {
    render(<App />);

    expect(document.title).toMatch(/TRAVELIK — Every Window Opens a New Adventure/i);

    // Upcoming Trips strip
    const upcomingRegion = screen.getByRole('region', { name: /Upcoming Trips/i });
    expect(within(upcomingRegion).getByText(/Manali Trip/i)).toBeInTheDocument();
    expect(within(upcomingRegion).getByRole('link', { name: /Book Now/i })).toHaveAttribute(
      'href',
      'https://wa.me/919999999999'
    );

    // Currency switcher persists to localStorage
    const currencySelect = screen.getByLabelText(/Select currency/i);
    fireEvent.change(currencySelect, { target: { value: 'INR' } });
    expect(window.localStorage.getItem('travelik_currency')).toBe('"INR"');
    expect(screen.getAllByText(/₹/).length).toBeGreaterThan(0);

    // Destination modal opens, calculates guests, and closes on Escape
    fireEvent.click(screen.getByRole('button', { name: /Inspect Vista/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Gallery lightbox open & close
    fireEvent.click(
      screen.getByRole('button', { name: /Open Manali Sunrise Peaks in lightbox/i })
    );
    expect(screen.getByRole('dialog', { name: /Gallery Lightbox/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close lightbox/i }));

    // FAQ Accordion toggle
    const faqBtn = screen.getByRole('button', {
      name: /Can I customize multi-destination packages/i
    });
    fireEvent.click(faqBtn);
    expect(faqBtn).toHaveAttribute('aria-expanded', 'true');

    // Mobile navbar toggle & page navigation
    const nav = screen.getByRole('navigation');
    const toggleBtn = within(nav).getByRole('button', { name: /Toggle navigation/i });
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(within(nav).getByRole('link', { name: /^Trips$/i }));
    expect(await screen.findByLabelText(/Maximum trip budget/i)).toBeInTheDocument();
    expect(document.title).toMatch(/TRAVELIK — Curated Trips/i);

    fireEvent.click(within(nav).getByRole('link', { name: /^About$/i }));
    expect(await screen.findByText(/Why Travelers/i)).toBeInTheDocument();
    expect(document.title).toMatch(/TRAVELIK — About/i);

    fireEvent.click(within(nav).getByRole('link', { name: /^Contact$/i }));
    expect(await screen.findByText(/Journey Type/i)).toBeInTheDocument();
    expect(document.title).toMatch(/TRAVELIK — Contact/i);

    // Contact Enquiry form submission + WhatsApp summary handoff
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Riya Sharma' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'riya@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: '+91 98765 43210' }
    });
    fireEvent.change(screen.getByLabelText(/Your Travel Vision/i), {
      target: { value: 'Manali December 20 group trip' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Enquiry/i }));

    expect(screen.getByText(/Enquiry Received/i)).toBeInTheDocument();
    const waSummaryLink = screen.getByRole('link', { name: /Send Summary on WhatsApp/i });
    expect(waSummaryLink.getAttribute('href')).toContain('https://wa.me/919999999999');
  }, 25000);
});
