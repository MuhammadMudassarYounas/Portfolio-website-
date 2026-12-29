import { useEffect, useRef, useState } from "react";

// Fades and lifts its content the first time it scrolls into view.
// `index` staggers siblings. Styles are in styles/motion.css.
const Reveal = ({ as: Tag = "div", index = 0, className = "", style, children, ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${shown ? "is-in" : ""} ${className}`} style={{ "--i": index, ...style }} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
