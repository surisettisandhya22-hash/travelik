/**
 * Determines trip lifecycle status from startDate and endDate timestamps.
 * - now < startDate => 'upcoming'
 * - startDate <= now <= endDate => 'ongoing'
 * - now > endDate => 'completed'
 */
export function getTripStatus(trip, nowMs = Date.now()) {
  const startMs = new Date(trip.startDate).getTime();
  const endMs = new Date(trip.endDate).getTime();

  if (nowMs < startMs) return 'upcoming';
  if (nowMs <= endMs) return 'ongoing';
  return 'completed';
}

/**
 * Resolves a trip's booking closing timestamp in milliseconds from configurable
 * Admin Panel fields (bookingClosingIso/bookingClosingDateTime OR bookingClosingDate + bookingClosingTime).
 * Kept strictly independent of trip startDate.
 */
export function getBookingClosingMs(trip) {
  if (!trip) return NaN;
  const directIso = trip.bookingClosingIso || trip.bookingClosingDateTime;
  if (directIso) {
    return new Date(directIso).getTime();
  }
  if (trip.bookingClosingDate) {
    const rawDate = String(trip.bookingClosingDate).trim();
    if (rawDate.includes('T')) {
      return new Date(rawDate).getTime();
    }
    const rawTime = (trip.bookingClosingTime || '23:59:59').trim();
    return new Date(`${rawDate}T${rawTime}`).getTime();
  }
  return NaN;
}

/**
 * Determines whether bookings are 'open' or 'closed' using ONLY the booking closing deadline.
 */
export function getBookingStatus(trip, nowMs = Date.now()) {
  const closingMs = getBookingClosingMs(trip);
  if (!Number.isFinite(closingMs)) return 'closed';
  return nowMs < closingMs ? 'open' : 'closed';
}

/**
 * Calculates remaining Days, Hours, Minutes, and Seconds until a target timestamp.
 * Never returns negative values.
 */
export function getCountdownParts(targetDateOrMs, nowMs = Date.now()) {
  const targetMs =
    typeof targetDateOrMs === 'number'
      ? targetDateOrMs
      : new Date(targetDateOrMs).getTime();
  const diff = Number.isFinite(targetMs) ? Math.max(0, targetMs - nowMs) : 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { totalMs: diff, days, hours, minutes, seconds };
}

/**
 * Adds a whole number of calendar months to a timestamp while clamping
 * day-of-month to the target month's length (handles 28/29/30/31-day months).
 */
function addCalendarMonths(baseMs, monthsToAdd) {
  const base = new Date(baseMs);
  const targetYear = base.getFullYear();
  const targetMonthIndex = base.getMonth() + monthsToAdd;

  const normalized = new Date(targetYear, targetMonthIndex, 1);
  const maxDayInMonth = new Date(
    normalized.getFullYear(),
    normalized.getMonth() + 1,
    0
  ).getDate();
  const clampedDay = Math.min(base.getDate(), maxDayInMonth);

  return new Date(
    normalized.getFullYear(),
    normalized.getMonth(),
    clampedDay,
    base.getHours(),
    base.getMinutes(),
    base.getSeconds(),
    base.getMilliseconds()
  ).getTime();
}

/**
 * Calculates accurate remaining Months, Days, Hours, Minutes, and Seconds until startDate.
 * Never returns negative values.
 */
export function getCalendarCountdownParts(startDate, nowMs = Date.now()) {
  const startMs = new Date(startDate).getTime();
  if (!Number.isFinite(startMs) || nowMs >= startMs) {
    return { totalMs: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let months = 0;
  while (addCalendarMonths(nowMs, months + 1) <= startMs) {
    months += 1;
  }

  const anchorMs = addCalendarMonths(nowMs, months);
  const remainderMs = Math.max(0, startMs - anchorMs);

  const days = Math.floor(remainderMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainderMs / (1000 * 60 * 60)) % 24);
  const totalRemainingHours = Math.floor(remainderMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainderMs / (1000 * 60)) % 60);
  const seconds = Math.floor((remainderMs / 1000) % 60);

  return {
    totalMs: Math.max(0, startMs - nowMs),
    months,
    days,
    hours,
    totalRemainingHours,
    minutes,
    seconds
  };
}

/**
 * Calculates remaining time split into 4 units only: Months, Hours, Minutes, Seconds.
 * Remaining days after subtracting whole calendar months are expressed accurately in Hours.
 */
export function getFourUnitCountdownParts(startDate, nowMs = Date.now()) {
  const parts = getCalendarCountdownParts(startDate, nowMs);
  return {
    totalMs: parts.totalMs,
    months: parts.months,
    hours: parts.totalRemainingHours ?? parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds
  };
}

/**
 * Formats an ISO date string into a long human-readable label (e.g. "December 20, 2026").
 */
export function formatLongDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Formats an ISO date string into a clean short label (e.g. "Dec 20, 2026").
 */
export function formatShortDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
