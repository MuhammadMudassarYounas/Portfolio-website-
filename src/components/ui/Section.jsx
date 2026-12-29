import Reveal from "./Reveal";

const Section = ({ id, title, lead, children, tinted = false }) => (
  <section id={id} className={`section ${tinted ? "section--tinted" : ""}`} aria-labelledby={`${id}-title`}>
    <div className="container">
      <Reveal as="header" className="section__head">
        <h2 id={`${id}-title`}>{title}</h2>
        {lead && <p>{lead}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
