import { useEffect } from "react";

const clamp = (value) => Math.min(1, Math.max(0, value));

// Writes scroll progress (0 to 1) to the element's --progress variable, without re-rendering.
// By default it tracks the whole page; with `within` it tracks the element passing mid-screen.
export const useScrollProgress = (ref, { within = false } = {}) => {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      let progress;
      if (within) {
        const { top, height } = element.getBoundingClientRect();
        progress = (window.innerHeight * 0.6 - top) / height;
      } else {
        const page = document.documentElement;
        progress = page.scrollTop / Math.max(1, page.scrollHeight - page.clientHeight);
      }
      element.style.setProperty("--progress", clamp(progress).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, within]);
};
