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
 * Calculates remaining Days, Hours, Minutes, and Seconds until startDate.
 */
export function getCountdownParts(startDate, nowMs = Date.now()) {
  const startMs = new Date(startDate).getTime();
  const diff = Math.max(0, startMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { totalMs: diff, days, hours, minutes, seconds };
}

/**
 * Formats an ISO date string into a clean human-readable label (e.g. "Dec 20, 2026").
 */
export function formatShortDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
