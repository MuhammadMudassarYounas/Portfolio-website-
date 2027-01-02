import { booking } from "../data/booking";

const HOUR = 3600000;
const pad = (value) => String(value).padStart(2, "0");

export const dayKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// Free start times that fall on the visitor's calendar day. Working hours are set in the
// host's time zone, so neighbouring host days are included and then filtered.
export const slotsForDay = (day, now = new Date()) => {
  const earliest = now.getTime() + booking.noticeHours * HOUR;
  const latest = now.getTime() + booking.daysAhead * 24 * HOUR;
  const slots = [];
  for (let shift = -1; shift <= 1; shift += 1) {
    const midnight = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate() + shift);
    if (!booking.workDays.includes(new Date(midnight).getUTCDay())) continue;
    for (let minute = booking.startHour * 60; minute + booking.minutes <= booking.endHour * 60; minute += booking.slotStep) {
      const slot = new Date(midnight - booking.utcOffset * HOUR + minute * 60000);
      if (slot >= earliest && slot <= latest && dayKey(slot) === dayKey(day)) slots.push(slot);
    }
  }
  return slots;
};

// Leading nulls align the 1st of the month with its weekday (Sunday first).
export const monthDays = (year, month) => [
  ...Array(new Date(year, month, 1).getDay()).fill(null),
  ...Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => new Date(year, month, i + 1)),
];
