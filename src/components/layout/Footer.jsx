import { FiArrowUp } from "react-icons/fi";
import { navLinks, profile, socials } from "../../data/profile";
import SocialIcon from "../ui/SocialIcon";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div>
        <p className="footer__name">{profile.name}</p>
        <p className="footer__roles">{profile.roles.join(" | ")}</p>
      </div>
      <nav className="footer__links" aria-label="Footer">
        {navLinks.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        <a href={profile.resume} download>Resume</a>
      </nav>
      <div className="footer__base">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <div className="footer__socials">
          {socials.map(({ id, label, url }) => (
            <a key={id} className="icon-btn" href={url} target="_blank" rel="noreferrer" aria-label={label}>
              <SocialIcon id={id} />
            </a>
          ))}
          <a className="icon-btn" href="#home" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
