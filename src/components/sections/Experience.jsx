import { useRef } from "react";
import { experience } from "../../data/experience";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import TagList from "../ui/TagList";
import TrackTag from "../ui/TrackTag";
import "./Experience.css";

const Experience = () => {
  const timeline = useRef(null);
  useScrollProgress(timeline, { within: true });

  return (
    <Section id="experience" title="Professional experience" tinted>
      <div ref={timeline} className="timeline">
        <span className="timeline__fill" aria-hidden="true" />
        <ol>
          {experience.map(({ id, company, position, duration, current, track, summary, responsibilities, skills }) => (
            <Reveal as="li" key={id} id={id} className="job" data-track={track} data-current={current || undefined}>
              <div className="job__meta">
                <h3>{company}</h3>
                {duration && <p>{duration}</p>}
                <TrackTag track={track} />
              </div>
              <div className="job__body">
                <h4>{position}</h4>
                <p>{summary}</p>
                <ul className="checks">
                  {responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <TagList items={skills} label={`Skills used at ${company}`} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Experience;
