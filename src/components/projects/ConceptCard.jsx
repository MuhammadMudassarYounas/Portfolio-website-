import { trackPointer } from "../../hooks/trackPointer";
import Reveal from "../ui/Reveal";
import ConceptPreview from "./ConceptPreview";

const ConceptCard = ({ concept, index }) => {
  const { title, subtitle, description, image, tabs } = concept;
  return (
    <Reveal as="li" index={index} className="concept spotlight" data-track="salesforce" onPointerMove={trackPointer}>
      <div className="concept__media">
        {image ? <img src={image} alt={`${title} screenshot`} loading="lazy" /> : <ConceptPreview title={title} tabs={tabs} />}
      </div>
      <div className="concept__body">
        {!image && <span className="status">Concept design</span>}
        <h4>{title}</h4>
        <p className="concept__sub">{subtitle}</p>
        <p>{description}</p>
      </div>
    </Reveal>
  );
};

export default ConceptCard;
