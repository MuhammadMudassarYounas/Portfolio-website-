import { FiArrowRight, FiDownload } from "react-icons/fi";
import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import BookCallButton from "../booking/BookCallButton";
import StagePath from "../ui/StagePath";
import "./Hero.css";

const careerSteps = [...experience].reverse().map(({ id, company, track, current }) => ({
  label: company,
  href: `#${id}`,
  track,
  current,
}));

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__pattern" aria-hidden="true" />
    <div className="container hero__grid">
      <div className="hero__copy">
        <h1 aria-label={profile.name}>
          {profile.name.split(" ").map((word, i) => (
            <span key={word} className="enter" style={{ "--i": i }} aria-hidden="true">{word} </span>
          ))}
        </h1>
        <p className="hero__roles enter" style={{ "--i": 3 }}>
          {profile.roles.map((role) => <span key={role}>{role}</span>)}
        </p>
        <p className="hero__intro enter" style={{ "--i": 4 }}>{profile.intro}</p>
        <div className="hero__actions enter" style={{ "--i": 5 }}>
          <BookCallButton primary />
          <a className="btn" href="#projects">View my work <FiArrowRight className="nudge" aria-hidden="true" /></a>
          <a className="btn" href={profile.resume} download><FiDownload aria-hidden="true" /> Resume</a>
        </div>
      </div>

      {/* Laid out like a Salesforce record page: photo, highlights, then the path. */}
      <div className="record enter" style={{ "--i": 3 }}>
        <div className="record__top">
          <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="1000" height="1200" fetchpriority="high" />
          <dl className="record__facts">
            {profile.facts.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="record__path">
          <p>Career path</p>
          <StagePath steps={careerSteps} label="Career path, oldest to newest" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
