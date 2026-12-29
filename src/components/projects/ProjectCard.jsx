import { trackPointer } from "../../hooks/trackPointer";
import Reveal from "../ui/Reveal";
import TagList from "../ui/TagList";
import TrackTag from "../ui/TrackTag";
import ProjectLinks from "./ProjectLinks";

const ProjectCard = ({ project, index }) => {
  const { title, track, status, description, features, tech, image, modules } = project;
  return (
    <Reveal as="article" index={index % 2} className="card spotlight" data-track={track} onPointerMove={trackPointer}>
      {image ? (
        <div className="card__media"><img src={image} alt={`${title} screenshot`} loading="lazy" width="1200" height="520" /></div>
      ) : (
        <ul className="card__media card__modules" aria-label={`${title} modules`}>
          {modules?.map((name) => <li key={name}>{name}</li>)}
        </ul>
      )}
      <div className="card__body">
        <div className="project-meta"><TrackTag track={track} />{status && <span className="status">{status}</span>}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="checks">{features.map((item) => <li key={item}>{item}</li>)}</ul>
        <TagList items={tech} label={`Technologies used in ${title}`} />
        <ProjectLinks {...project} />
      </div>
    </Reveal>
  );
};

export default ProjectCard;
