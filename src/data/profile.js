// Personal details used across the whole site. Edit here, not in the components.
export const profile = {
  name: "Muhammad Mudassar Younas",
  shortName: "Mudassar Younas",
  roles: ["Associate Software Engineer", "Salesforce Developer", "Full-Stack Developer"],
  intro:
    "I build on the Salesforce platform with Apex, Lightning Web Components and Flow, and I build web applications with React, Node.js and MongoDB.",
  portrait: "/images/portrait.webp",
  resume: "/images/Muhammad_Mudassar_CV.pdf",
  email: "mudassaryounas362@gmail.com",
  // Shown in the hero record card.
  facts: [
    { label: "Current company", value: "UTech Hub" },
    { label: "Salesforce experience", value: "2.5+ years" },
    { label: "Location", value: "Lahore, Pakistan (UTC+5)" },
    { label: "Open to", value: "Remote and international roles" },
  ],
};

export const about = {
  summary: [
    "I'm an Associate Software Engineer at UTech Hub, working as a Salesforce developer. Before that I spent a year and a half in the same role at Rolustech, and I started out in full-stack web development at UIDEX Warrior.",
    "That mix is useful in practice. I can model data and automate a process inside Salesforce, and I can also build the web application or API that has to talk to it.",
  ],
  services: [
    {
      track: "salesforce",
      title: "Salesforce development",
      text: "Custom objects, Apex, Lightning Web Components and Flows that fit how a team already works.",
    },
    {
      track: "salesforce",
      title: "CRM customization and reporting",
      text: "Data models, permission sets, reports and dashboards that give each role the right view.",
    },
    {
      track: "fullstack",
      title: "Web applications and APIs",
      text: "React front ends with Node.js and Express APIs, authentication and MongoDB behind them.",
    },
  ],
};

export const socials = [
  { id: "linkedin", label: "LinkedIn", value: "in/mudassar2026", url: "https://www.linkedin.com/in/mudassar2026/" },
  { id: "github", label: "GitHub", value: "MuhammadMudassarYounas", url: "https://github.com/MuhammadMudassarYounas" },
  { id: "whatsapp", label: "WhatsApp", value: "+92 317 426 8086", url: "https://wa.me/923174268086" },
  { id: "email", label: "Email", value: profile.email, url: `mailto:${profile.email}` },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
