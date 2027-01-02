import { createContext, useContext } from "react";

export const BookingContext = createContext(() => {});

// Returns a function that opens the booking calendar.
export const useBooking = () => useContext(BookingContext);
