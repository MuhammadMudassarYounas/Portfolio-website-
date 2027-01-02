import { experience } from "./experience";
import { flagship, projects } from "./projects";

// Every number is either counted from the other data files or comes from work history,
// so the strip stays true when projects or jobs are added.
export const stats = [
  { value: "2.5+", label: "Years in Salesforce", text: "As a Salesforce developer at Rolustech and UTech Hub" },
  { value: String(experience.length), label: "Companies", text: "Across Salesforce and full-stack roles" },
  { value: String([flagship, ...projects].length), label: "Projects to explore", text: "Salesforce, CRM, web and AI applications" },
  { value: String(projects.filter((project) => project.live).length), label: "Live demos", text: "Working applications you can open and try" },
];

// Practices visible in the FieldOps 360 repository.
export const practices = [
  { id: "docs", label: "Requirements documented before code" },
  { id: "access", label: "Access designed by role" },
  { id: "tests", label: "Apex and LWC covered by tests" },
  { id: "review", label: "Changes checked through pull requests" },
];

export const process = [
  { title: "Understand", tagline: "The problem before the tool", text: "We go through your process, your data and who uses it, then agree on the scope and what counts as done." },
  { title: "Design", tagline: "Data model and access first", text: "I map the objects, relationships and permissions, and sketch the screens so you can correct them early." },
  { title: "Build", tagline: "Small steps you can see", text: "I build with Apex, LWC and Flow, or React and Node.js, and show working pieces as they are ready." },
  { title: "Deliver", tagline: "Tested and handed over", text: "I test, deploy and hand over the source code with documentation your team can follow." },
];
