import { lazy, Suspense, useCallback, useState } from "react";
import { BookingContext } from "../../hooks/useBooking";

// Loaded only when someone opens the calendar.
const BookingDialog = lazy(() => import("./BookingDialog"));

const BookingProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  return (
    <BookingContext.Provider value={show}>
      {children}
      {open && <Suspense fallback={null}><BookingDialog onClose={hide} /></Suspense>}
    </BookingContext.Provider>
  );
};

export default BookingProvider;
