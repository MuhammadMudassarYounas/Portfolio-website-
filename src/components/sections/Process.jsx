import { process } from "../../data/highlights";
import BookCallButton from "../booking/BookCallButton";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import "./Process.css";

const Process = () => (
  <Section id="process" title="How we work together" lead="Four steps, the same for a Salesforce build or a web application.">
    <ol className="process">
      {process.map(({ title, tagline, text }, i) => (
        <Reveal as="li" key={title} index={i}>
          <div className="process__step"><span>{i + 1}</span><h3>{title}</h3></div>
          <p className="process__tagline">{tagline}</p>
          <p>{text}</p>
        </Reveal>
      ))}
    </ol>
    <div className="process__cta">
      <p>Have a project or a role in mind?</p>
      <BookCallButton primary />
    </div>
  </Section>
);

export default Process;
