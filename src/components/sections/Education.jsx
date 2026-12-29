import { certifications, education, leadership } from "../../data/education";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import "./Education.css";

const Entries = ({ title, items, index }) => (
  <Reveal className="edu__group" index={index}>
    <h3>{title}</h3>
    <ul>
      {items.map(({ title: name, place, period, detail }) => (
        <li key={name}>
          <h4>{name}</h4>
          <p>{place}</p>
          <p>{[period, detail].filter(Boolean).join(", ")}</p>
        </li>
      ))}
    </ul>
  </Reveal>
);

const Certificate = ({ title, issuer, date, image, url, index }) => (
  <Reveal as="li" index={index}>
    <a className="cert" href={url || image} target="_blank" rel="noreferrer">
      {image && <img src={image} alt={`${title} certificate`} loading="lazy" />}
      <h4>{title}</h4>
      <p>{[issuer, date].filter(Boolean).join(", ")}</p>
    </a>
  </Reveal>
);

const Education = () => (
  <Section id="education" title={certifications.length ? "Education and certifications" : "Education and leadership"} tinted>
    <div className="edu">
      <Entries title="Education" items={education} index={0} />
      <Entries title="Leadership" items={leadership} index={1} />
    </div>
    {certifications.length > 0 && (
      <div className="certs">
        <h3>Certifications</h3>
        <ul>
          {certifications.map((certificate, i) => <Certificate key={certificate.title} {...certificate} index={i} />)}
        </ul>
      </div>
    )}
  </Section>
);

export default Education;
