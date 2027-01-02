// Booking settings.
// To use your own Cal.com or Calendly page, put its link in `externalUrl`
// (e.g. "https://cal.com/your-name/15min") and every booking button opens it in a new tab.
// While it is empty, the buttons open the calendar built into this site, which emails you the request.
export const booking = {
  externalUrl: "",
  label: "Book a 15-min call",
  minutes: 15,
  utcOffset: 5, // Pakistan time, no daylight saving
  workDays: [1, 2, 3, 4, 5], // 0 = Sunday
  startHour: 9,
  endHour: 17,
  slotStep: 30, // minutes between start times
  noticeHours: 12, // earliest booking from now
  daysAhead: 60,
};
