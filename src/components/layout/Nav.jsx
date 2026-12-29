import { useEffect, useRef, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navLinks, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useTheme } from "../../hooks/useTheme";
import "./Nav.css";

const sectionIds = navLinks.map((link) => link.id);

const Nav = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { theme, toggle } = useTheme();
  const progress = useRef(null);
  useScrollProgress(progress);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="nav">
      <div className="container nav__bar">
        <a href="#home" className="nav__brand" onClick={close}>
          <img src="/favicon.svg" alt="" width="30" height="30" />
          {profile.shortName}
        </a>
        <nav id="site-menu" className={`nav__links ${open ? "is-open" : ""}`} aria-label="Main">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={close} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button type="button" className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button type="button" className="icon-btn nav__toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      <div ref={progress} className="nav__progress" aria-hidden="true" />
    </header>
  );
};

export default Nav;
