const GH = "https://github.com/MuhammadMudassarYounas";
const shot = (name) => `/images/projects/${name}.webp`;

export const categories = [
  { id: "all", label: "All" },
  { id: "salesforce", label: "Salesforce" },
  { id: "crm", label: "CRM solutions" },
  { id: "web", label: "Full-stack web apps" },
  { id: "ai", label: "AI-powered apps" },
];

// Shown large at the top of the section.
export const flagship = {
  title: "FieldOps 360",
  track: "salesforce",
  categories: ["salesforce", "crm"],
  status: "In development",
  description:
    "A field service and facility maintenance platform built on Salesforce. It covers customers, properties, equipment and maintenance requests, and every component traces back to a documented requirement.",
  features: [
    "Request lifecycle with review, approve, reject and cancel actions in a Lightning Web Component",
    "One trigger per object, each calling a bulk-safe Apex handler with tests",
    "Access by persona, using permission set groups and sharing rules",
    "Error logging through platform events, so logs survive a rollback",
  ],
  tech: ["Apex", "LWC", "Flow", "Platform Events", "Custom Metadata", "Permission Sets"],
  github: `${GH}/fieldops-salesforce`,
  docs: `${GH}/fieldops-documentation`,
  schema: [
    { name: "Customer", api: "Account" },
    { name: "Property", api: "Property__c", relation: "Lookup to Account" },
    { name: "Service location", api: "Service_Location__c", relation: "Master-detail to Property" },
    { name: "Equipment", api: "Equipment__c", relation: "Lookup to Service location and Property" },
    { name: "Maintenance request", api: "Maintenance_Request__c", relation: "Lookup to Property and Equipment" },
  ],
  stages: ["New", "Under Review", "Approved", "In Progress", "Resolved", "Closed"],
};

// Use `image` for a screenshot. Without one, `modules` is shown in its place.
export const projects = [
  {
    title: "SalesFlow",
    track: "fullstack",
    categories: ["crm", "web"],
    description: "A CRM built from scratch in TypeScript, with a React dashboard and an Express API.",
    features: ["Customers, deals, activities and notes", "Role-based access with JWT", "Validated, documented API"],
    tech: ["TypeScript", "React", "Express.js", "MongoDB", "Tailwind CSS"],
    modules: ["Customers", "Deals", "Activities", "Notes", "Dashboard", "Search"],
    github: `${GH}/salesflow-ai`,
  },
  {
    title: "LabSync AI",
    track: "fullstack",
    categories: ["ai", "web"],
    status: "In development",
    description:
      "The website of UTechHub's AI lab, with two working demos: chat over PDFs and an agent that writes project scopes.",
    features: ["Answers cite the PDF page they came from", "Agent acts only through defined tools", "Uploads expire after 24 hours"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Groq"],
    image: shot("labsync-docsync"),
    github: `${GH}/labsync-ai`,
  },
  {
    title: "IT Exams",
    track: "fullstack",
    categories: ["web"],
    description: "An exam preparation platform with practice tests, study materials and an admin dashboard.",
    features: ["JWT authentication and role-based access", "Admin dashboard for exams and users", "Paid access to premium content"],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    image: shot("itexams"),
    github: `${GH}/ITExams`,
    live: "https://itexams.vercel.app/",
  },
  {
    title: "Weather Disease Detection",
    track: "fullstack",
    categories: ["ai", "web"],
    description: "Predicts weather-related health risks from live weather data with a machine learning service.",
    features: ["Scikit-learn prediction pipeline", "Live weather data", "Prediction history and health dashboard"],
    tech: ["React", "Node.js", "Python", "FastAPI", "Scikit-learn"],
    image: shot("weather-disease"),
    github: `${GH}/weather-disease-detection`,
    live: "https://weather-disease-detection.vercel.app/",
  },
  {
    title: "Revouge Virtual Try-On",
    track: "fullstack",
    categories: ["ai", "web"],
    description: "A virtual try-on platform where shoppers see how clothes look on them before buying.",
    features: ["AI-based clothing fit", "Color customization", "Brand catalog"],
    tech: ["React", "Node.js", "Tailwind CSS", "Python", "Three.js"],
    image: shot("revouge"),
    live: "https://revouge-project.netlify.app/",
  },
  {
    title: "Property Rental Platform",
    track: "fullstack",
    categories: ["web"],
    description: "An Airbnb-inspired rental site with property listings, reviews and maps.",
    features: ["Email, Google and Facebook sign-in", "Create, edit and review listings", "Image uploads and location maps"],
    tech: ["Node.js", "Express.js", "MongoDB", "EJS", "Mapbox"],
    modules: ["Listings", "Reviews", "Maps", "Image uploads", "Social sign-in", "Accounts"],
    github: `${GH}/Airbnb-Website`,
  },
  {
    title: "LearnX",
    track: "fullstack",
    categories: ["web"],
    description: "A learning platform for browsing courses and tracking them from a dashboard.",
    features: ["Course catalog", "Learner dashboard", "JWT authentication"],
    tech: ["React", "JavaScript", "REST API", "Material UI"],
    image: shot("learnx"),
    live: "https://learnx-platform-xi.vercel.app/",
  },
  {
    title: "Food Delivery App",
    track: "fullstack",
    categories: ["web"],
    description: "An online food ordering application with a menu, cart and user accounts.",
    features: ["Menu and cart", "JWT authentication", "Redux Toolkit state management"],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    image: shot("food-delivery"),
    github: `${GH}/Food-Delivery-App`,
    live: "https://food-delivery-app-mudassar.netlify.app/",
  },
];

// Shown as "Concept design" with a drawn preview. Add `image: shot("estateflow")` (a real
// screenshot in public/images/projects/) and the label and drawing are replaced by it.
export const concepts = [
  {
    title: "EstateFlow",
    subtitle: "Real estate CRM",
    categories: ["salesforce", "crm"],
    description: "Property listings, leads, agents, client follow-ups and site visits.",
    tabs: ["Listings", "Leads", "Agents", "Site visits"],
  },
  {
    title: "CareConnect 360",
    subtitle: "Healthcare CRM",
    categories: ["salesforce", "crm"],
    description: "Patient records, appointment scheduling, doctor management and service coordination.",
    tabs: ["Patients", "Appointments", "Doctors", "Services"],
  },
  {
    title: "ClientSphere",
    subtitle: "Sales and customer relationship CRM",
    categories: ["salesforce", "crm"],
    description: "Lead management, opportunity tracking, quotations and performance dashboards.",
    tabs: ["Leads", "Opportunities", "Quotes", "Dashboards"],
  },
];
