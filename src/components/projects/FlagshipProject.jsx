import Reveal from "../ui/Reveal";
import StagePath from "../ui/StagePath";
import TagList from "../ui/TagList";
import TrackTag from "../ui/TrackTag";
import { DispatchPreview } from "./ConceptPreview";
import ProjectLinks from "./ProjectLinks";

const FlagshipProject = ({ project }) => {
  const { title, track, status, description, features, tech, schema, stages } = project;
  return (
    <Reveal as="article" className="flagship" data-track={track}>
      <div className="flagship__copy">
        <div className="project-meta"><TrackTag track={track} /><span className="status">{status}</span></div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="checks">{features.map((item) => <li key={item}>{item}</li>)}</ul>
        <TagList items={tech} label={`Technologies used in ${title}`} />
        <ProjectLinks {...project} />
      </div>
      <div className="flagship__model">
        <h4>Data model</h4>
        <ol className="schema">
          {schema.map(({ name, api, relation }, i) => (
            <li key={api} style={{ "--row": i }}>
              <div><strong>{name}</strong><code>{api}</code></div>
              {relation && <p>{relation}</p>}
            </li>
          ))}
        </ol>
        <h4>Maintenance request status</h4>
        <StagePath steps={stages.map((label) => ({ label, track }))} label="Maintenance request status path" />
      </div>
      <figure className="dispatch">
        <div className="dispatch__scroll" tabIndex="0" role="group" aria-label="Dispatch board concept"><DispatchPreview /></div>
        <figcaption>Dispatch board concept design with sample data. Not built yet.</figcaption>
      </figure>
    </Reveal>
  );
};

export default FlagshipProject;
