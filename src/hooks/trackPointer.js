// Pointer handler for elements with the `spotlight` class (styles/motion.css).
export const trackPointer = (event) => {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
};
