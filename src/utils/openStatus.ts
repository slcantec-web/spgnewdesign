import { STUDIO_INFO } from '../data/tailoringData';

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * Whether the shop is open right now, based on Sri Lanka time (UTC+5:30),
 * using the hours defined in STUDIO_INFO.
 */
export function getOpenStatus() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const sl = new Date(utc + 5.5 * 3600000);
  const today = DAY_NAMES[sl.getDay()];
  const hour = sl.getHours() + sl.getMinutes() / 60;
  const entry = STUDIO_INFO.hours.find((h) => h.day === today);
  const isOpen = !!entry && hour >= entry.openHour && hour < entry.closeHour;
  return { isOpen, today };
}
