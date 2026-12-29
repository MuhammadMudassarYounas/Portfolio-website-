import "./StagePath.css";

// Chevron stage path, after the Salesforce "Path" component.
// Each step: { label, href?, track?, current? }
const StagePath = ({ steps, label }) => (
  <ol className="path" aria-label={label}>
    {steps.map(({ label: text, href, track, current }) => (
      <li key={text} className="path__step" data-track={track} aria-current={current ? "step" : undefined}>
        {href ? <a href={href}>{text}</a> : <span>{text}</span>}
      </li>
    ))}
  </ol>
);

export default StagePath;
