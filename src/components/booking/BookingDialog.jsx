import emailjs from "emailjs-com";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiCheckCircle, FiChevronLeft, FiChevronRight, FiClock, FiGlobe, FiMail, FiX } from "react-icons/fi";
import { booking } from "../../data/booking";
import { profile } from "../../data/profile";
import { dayKey, monthDays, slotsForDay } from "../../lib/slots";
import "./BookingDialog.css";

const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const longDate = (date, timeZone) => date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone });
const time = (date, timeZone) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone });

const BookingDialog = ({ onClose }) => {
  const dialog = useRef(null);
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      element.close();
    };
  }, []);

  const days = useMemo(
    () => monthDays(month.getFullYear(), month.getMonth()).map((date) => date && { date, open: slotsForDay(date).length > 0 }),
    [month],
  );
  const slots = useMemo(() => (day ? slotsForDay(day) : []), [day]);
  const now = new Date();
  const isFirstMonth = month.getFullYear() === now.getFullYear() && month.getMonth() === now.getMonth();
  const isLastMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1) > new Date(now.getTime() + booking.daysAhead * 86400000);
  const moveMonth = (step) => setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));

  // Uses the same EmailJS template fields as the contact form: name, email, message.
  const send = async (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: fields.get("name"),
          email: fields.get("email"),
          message: [
            `Call request: ${booking.minutes} minutes`,
            `Pakistan time: ${longDate(slot, "Asia/Karachi")}, ${time(slot, "Asia/Karachi")}`,
            `Visitor's time: ${longDate(slot)}, ${time(slot)} (${zone})`,
            `Topic: ${fields.get("topic") || "Not given"}`,
          ].join("\n"),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
    } catch (error) {
      console.error("Booking request failed:", error?.text || error);
      setStatus("error");
    }
  };

  return (
    <dialog
      ref={dialog}
      className="booking"
      aria-labelledby="booking-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onMouseDown={(event) => event.target === dialog.current && onClose()}
    >
      <div className="booking__grid">
        <button type="button" className="icon-btn booking__close" onClick={onClose} aria-label="Close booking"><FiX /></button>

        <div className="booking__info">
          <img src={profile.portrait} alt="" width="56" height="56" />
          <p>{profile.name}</p>
          <h2 id="booking-title">{booking.minutes}-minute call</h2>
          <ul>
            <li><FiClock aria-hidden="true" /> {booking.minutes} minutes</li>
            <li><FiMail aria-hidden="true" /> Confirmed by email</li>
            <li><FiGlobe aria-hidden="true" /> {zone.replaceAll("_", " ")}</li>
          </ul>
        </div>

        {status === "success" ? (
          <div className="booking__done" role="status">
            <FiCheckCircle aria-hidden="true" />
            <h3>Request sent</h3>
            <p>{longDate(slot)}, {time(slot)}</p>
            <p>I&apos;ll confirm by email with a meeting link.</p>
            <button type="button" className="btn btn--primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="booking__calendar">
              <div className="booking__month">
                <h3 aria-live="polite">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
                <button type="button" className="icon-btn" onClick={() => moveMonth(-1)} disabled={isFirstMonth} aria-label="Previous month"><FiChevronLeft /></button>
                <button type="button" className="icon-btn" onClick={() => moveMonth(1)} disabled={isLastMonth} aria-label="Next month"><FiChevronRight /></button>
              </div>
              <div className="booking__days">
                {weekdays.map((name) => <span key={name}>{name}</span>)}
                {days.map((entry, i) => entry ? (
                  <button
                    key={dayKey(entry.date)}
                    type="button"
                    disabled={!entry.open}
                    aria-pressed={Boolean(day) && dayKey(day) === dayKey(entry.date)}
                    aria-label={longDate(entry.date)}
                    onClick={() => { setDay(entry.date); setSlot(null); setStatus("idle"); }}
                  >
                    {entry.date.getDate()}
                  </button>
                ) : <i key={`blank-${i}`} />)}
              </div>
            </div>

            <div className="booking__side">
              {!day && <p className="booking__hint">Pick a day to see the available times.</p>}
              {day && !slot && (
                <>
                  <h3>{day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</h3>
                  <div className="booking__slots">
                    {slots.map((option) => <button key={option.getTime()} type="button" onClick={() => setSlot(option)}>{time(option)}</button>)}
                  </div>
                </>
              )}
              {slot && (
                <form className="booking__form" onSubmit={send}>
                  <h3>{day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}, {time(slot)}</h3>
                  <button type="button" className="text-link" onClick={() => { setSlot(null); setStatus("idle"); }}><FiChevronLeft aria-hidden="true" /> Change time</button>
                  <div className="field"><label htmlFor="booking-name">Full name</label><input id="booking-name" name="name" autoComplete="name" required /></div>
                  <div className="field"><label htmlFor="booking-email">Email address</label><input id="booking-email" name="email" type="email" autoComplete="email" required /></div>
                  <div className="field"><label htmlFor="booking-topic">What is the call about?</label><textarea id="booking-topic" name="topic" rows="3" /></div>
                  <button className="btn btn--primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request this time"}</button>
                  {status === "error" && <p className="booking__error" role="alert">The request didn&apos;t send. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>}
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};

export default BookingDialog;
