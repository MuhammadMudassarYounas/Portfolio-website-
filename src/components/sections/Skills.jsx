import { alsoUsed, skillTracks } from "../../data/skills";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import TagList from "../ui/TagList";
import "./Skills.css";

const Skills = () => (
  <Section id="skills" title="Technical skills" lead="Two stacks, grouped by the job each tool does.">
    <div className="skills">
      {skillTracks.map(({ track, title, groups }, i) => (
        <Reveal as="article" key={track} index={i} className="skills__track" data-track={track}>
          <h3>{title}</h3>
          <dl>
            {groups.map(({ name, items }, row) => (
              <div key={name} style={{ "--row": row }}>
                <dt>{name}</dt>
                {items.map((item) => <dd key={item}>{item}</dd>)}
              </div>
            ))}
          </dl>
        </Reveal>
      ))}
    </div>
    <div className="skills__also">
      <p>Also used in projects</p>
      <TagList items={alsoUsed} label="Also used in projects" />
    </div>
  </Section>
);

export default Skills;
