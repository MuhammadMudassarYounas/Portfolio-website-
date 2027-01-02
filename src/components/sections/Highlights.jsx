import { FiCheckSquare, FiFileText, FiGitPullRequest, FiShield } from "react-icons/fi";
import { SiExpress, SiFastapi, SiGithub, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiPython, SiReact, SiRedux, SiSalesforce, SiTailwindcss, SiTypescript } from "react-icons/si";
import { practices, stats } from "../../data/highlights";
import Reveal from "../ui/Reveal";
import "./Highlights.css";

const tools = [
  [SiSalesforce, "Salesforce"], [SiReact, "React.js"], [SiSalesforce, "Apex and LWC"], [SiNodedotjs, "Node.js"],
  [SiTypescript, "TypeScript"], [SiSalesforce, "Salesforce Flow"], [SiMongodb, "MongoDB"], [SiExpress, "Express.js"],
  [SiJavascript, "JavaScript"], [SiTailwindcss, "Tailwind CSS"], [SiRedux, "Redux Toolkit"], [SiPython, "Python"],
  [SiFastapi, "FastAPI"], [SiNextdotjs, "Next.js"], [SiGithub, "Git and GitHub"],
];
const practiceIcons = { docs: FiFileText, access: FiShield, tests: FiCheckSquare, review: FiGitPullRequest };

const ToolRow = ({ hidden = false }) => (
  <ul className="marquee__row" aria-hidden={hidden || undefined}>
    {tools.map(([Icon, name]) => <li key={name}><Icon aria-hidden="true" /> {name}</li>)}
  </ul>
);

const Highlights = () => (
  <section className="highlights" aria-label="At a glance">
    <div className="container">
      <dl className="stats">
        {stats.map(({ value, label, text }, i) => (
          <Reveal key={label} index={i}>
            <dt>{label}</dt>
            <dd className="stats__value">{value}</dd>
            <dd>{text}</dd>
          </Reveal>
        ))}
      </dl>
      <h2 className="highlights__title">Technologies I build with</h2>
      {/* The second row is a copy that makes the loop seamless. */}
      <div className="marquee"><ToolRow /><ToolRow hidden /></div>
      <Reveal as="ul" className="practices">
        {practices.map(({ id, label }) => {
          const Icon = practiceIcons[id];
          return <li key={id}><Icon aria-hidden="true" /> {label}</li>;
        })}
      </Reveal>
    </div>
  </section>
);

export default Highlights;
