import { testimonials } from "../../data/testimonials";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import "./Testimonials.css";

const Testimonials = () => {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title="What people say">
      <div className="quotes">
        {testimonials.map(({ name, role, image, quote }, i) => (
          <Reveal as="figure" key={name} index={i}>
            <blockquote>{quote}</blockquote>
            <figcaption>
              {image ? <img src={image} alt="" width="48" height="48" loading="lazy" /> : <span className="quotes__initial" aria-hidden="true">{name[0]}</span>}
              <div><strong>{name}</strong>{role && <span>{role}</span>}</div>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
