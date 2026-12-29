import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiFileText } from "react-icons/fi";

const ProjectLinks = ({ title, github, live, docs }) => {
  const links = [
    { url: live, label: "Live demo", Icon: FiExternalLink },
    { url: github, label: "Code", Icon: FaGithub },
    { url: docs, label: "Documentation", Icon: FiFileText },
  ].filter(({ url }) => url);

  return (
    <div className="project-links">
      {links.map(({ url, label, Icon }) => (
        <a key={label} className="text-link" href={url} target="_blank" rel="noreferrer" aria-label={`${title}: ${label}`}>
          <Icon aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  );
};

export default ProjectLinks;
