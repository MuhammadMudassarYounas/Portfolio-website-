// A testimonial appears on the site once its `quote` is filled in, in the person's own words.
// The section stays hidden while every quote is empty. `image` is optional.
const entries = [
  { name: "Derek", role: "", image: "", quote: "" },
  { name: "Jelious", role: "", image: "", quote: "" },
  { name: "Fem", role: "", image: "", quote: "" },
];

export const testimonials = entries.filter(({ quote }) => quote.trim());
