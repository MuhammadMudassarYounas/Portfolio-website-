import { FiCalendar } from "react-icons/fi";
import { booking } from "../../data/booking";
import { useBooking } from "../../hooks/useBooking";

const BookCallButton = ({ primary = false }) => {
  const open = useBooking();
  const className = `btn ${primary ? "btn--primary" : ""}`;
  const content = <><FiCalendar aria-hidden="true" /> {booking.label}</>;

  return booking.externalUrl ? (
    <a className={className} href={booking.externalUrl} target="_blank" rel="noreferrer">{content}</a>
  ) : (
    <button type="button" className={className} onClick={open}>{content}</button>
  );
};

export default BookCallButton;
