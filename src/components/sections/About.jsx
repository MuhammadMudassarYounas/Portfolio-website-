import { about } from "../../data/profile";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import TrackTag from "../ui/TrackTag";
import "./About.css";

const About = () => (
  <Section id="about" title="One developer for the CRM and the web app around it" tinted>
    <div className="about">
      <Reveal className="about__summary">
        {about.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </Reveal>
      <ul className="about__services">
        {about.services.map(({ track, title, text }, i) => (
          <Reveal as="li" key={title} index={i} data-track={track}>
            <div><h3>{title}</h3><TrackTag track={track} /></div>
            <p>{text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  </Section>
);

export default About;
