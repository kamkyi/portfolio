/*
 * Single source of truth for portfolio content.
 *
 * Every claim here is traceable to the current CV
 * (public/resume/Wai_Hyn_Htun_CV.pdf) or to a public GitHub repository.
 * When the CV changes, update this file and replace the PDF; the UI reads
 * everything from here.
 */
import siteConfig from "./site.config.json";

export const SITE = {
  url: siteConfig.siteUrl,
  github: siteConfig.github,
};

export const PROFILE = {
  name: "Wai Hyn Htun",
  initials: "WH",
  title: "Senior Full-Stack Software Engineer",
  focus: "Python, Django, React and TypeScript",
  location: "Bangkok, Thailand",
  email: "waihynhtun90s@gmail.com",
  phone: "+66 94 712 4485",
  phoneHref: "tel:+66947124485",
  whatsapp: "https://wa.me/66947124485",
  linkedin: "https://www.linkedin.com/in/wai-hyn-htun",
  linkedinLabel: "linkedin.com/in/wai-hyn-htun",
  github: `https://github.com/${siteConfig.github.username}`,
  githubLabel: `github.com/${siteConfig.github.username}`,
  yearsExperience: "12+",
  availability: "Open to senior full-stack and senior software engineering roles",
};

export const RESUME = {
  file: "resume/Wai_Hyn_Htun_CV.pdf",
  downloadName: "Wai_Hyn_Htun_CV.pdf",
  label: "Download CV",
  format: "PDF",
  updated: "November 2026",
};

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "github", label: "GitHub" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const HERO = {
  intro:
    "I build Django REST APIs, React and TypeScript interfaces, and the sign-in and access rules that hold them together. Twelve years in, I still start performance work the same way: measure the slow path, change one thing, and prove the output did not move.",
  specializations: [
    "Python / Django / DRF",
    "React / TypeScript",
    "REST API design",
    "Authentication & RBAC",
    "Query performance",
    "PHP / Laravel",
  ],
};

/* Lines rendered by the hero terminal. Keep them short; they are decorative
   but also read by screen readers as plain text. */
export const TERMINAL_SCRIPT = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "wai-hyn-htun · senior full-stack software engineer" },
  { type: "cmd", text: "cat focus.txt" },
  { type: "out", text: "python  django  drf  react  typescript" },
  { type: "cmd", text: "git log --career --oneline" },
  { type: "log", hash: "2021", text: "issara-institute    engineer (level 3)" },
  { type: "log", hash: "2018", text: "yoma-strategic      full stack developer" },
  { type: "log", hash: "2017", text: "oway-travels        backend developer" },
  { type: "log", hash: "2014", text: "myanmar-digital     web application developer" },
  { type: "cmd", text: "./bench kpi-api --local" },
  { type: "metric", label: "queries/request", before: "269", after: "11" },
  { type: "metric", label: "history count", before: "183–208ms", after: "16–18ms" },
];

/* Verified readouts shown beneath the hero. */
export const READOUTS = [
  { value: "12+", label: "years building production web applications" },
  { value: "269 → 11", label: "DB queries per request on a KPI API (local benchmark)" },
  { value: "3", label: "backend systems moved onto one WorkOS AuthKit sign-in" },
  { value: "1,084", label: "cases compared to prove an optimization kept output identical" },
];

export const ABOUT = {
  paragraphs: [
    "I started in 2014 building PHP applications for client projects in Yangon, turning requirements into relational data models and responsive interfaces. Each role since has added more systems to connect: tour inventory and payment providers at Oway, fleet devices and card payments for a car-sharing platform at Yoma, and today, identity providers and organization-level access control at Issara Institute.",
    "At Issara I work across the whole stack: Django REST endpoints, React and TypeScript interfaces, and React Native features for multilingual worker services, on systems that handle worker feedback, case referrals and reporting. The problems I enjoy most sit at the seams, where a sign-in flow meets an authorization rule or a harmless-looking ORM call turns into hundreds of queries.",
    "I am looking for a senior engineering role where I can own systems end to end, raise the quality bar through review and testing, and keep growing toward technical leadership.",
  ],
  principles: [
    {
      key: "measure",
      title: "Measure, then optimize.",
      copy: "Trace the slow path to the query, change one thing, and compare outputs before and after. The KPI API work was checked against 1,084 cases before it shipped.",
    },
    {
      key: "authz",
      title: "Authorization lives in the API.",
      copy: "Access rules belong in API permissions and the data model, with the interface reflecting them, not replacing them.",
    },
    {
      key: "repro",
      title: "Reproduce before you fix.",
      copy: "Production issues are reproduced in staging first, and changes are tested before release so regressions stay out.",
    },
  ],
  facts: [
    { label: "Based in", value: "Bangkok, Thailand" },
    { label: "Experience", value: "12+ years · Thailand & Burma" },
    { label: "Education", value: "B.C.Sc., University of Computer Studies, Mandalay" },
    { label: "Languages", value: "Burmese (native) · English (professional working)" },
  ],
};

export const EXPERIENCES = [
  {
    id: "issara",
    company: "Issara Institute",
    role: "Engineer (Level 3)",
    period: "Nov 2021 — Present",
    start: "2021",
    location: "Bangkok, Thailand",
    current: true,
    url: "https://www.issarainstitute.org/",
    summary:
      "Full-stack engineering on Django and React systems for worker feedback, case management and reporting, shared across organizations with different access needs.",
    groups: [
      {
        label: "Performance",
        items: [
          "Reduced database queries for a multilingual KPI API from 269 to 11 per request in a local benchmark by eliminating repeated Django ORM lookups, then compared responses across 1,084 cases to confirm the output was unchanged.",
          "Optimized the count query behind KPI history pagination; local timings fell from 183–208 ms to 16–18 ms before the requested page is fetched.",
        ],
      },
      {
        label: "Identity & access",
        items: [
          "Integrated WorkOS AuthKit sign-in across 3 backend systems, connected a React application to the shared sign-in flow, and applied organization-level checks to supplier and worker-feedback records.",
          "Implemented 3 supplier access levels (administrator, contributor, basic user) in a shared case-management system, enforced in API permissions and reflected in frontend controls.",
        ],
      },
      {
        label: "Product delivery",
        items: [
          "Built React and TypeScript interfaces and Django REST endpoints for worker feedback, case referrals and reporting, connecting form validation, database migrations and API responses across the stack.",
          "Developed React Native features with the team building multilingual worker services, connecting sign-in and QR-based verification requests to existing backend APIs.",
        ],
      },
      {
        label: "Quality & delivery",
        items: [
          "Tested application changes and reproduced production issues in staging, with a formal quality-assurance focus from October 2026.",
          "Supported Docker deployments on AWS and mentored developers through code reviews.",
        ],
      },
    ],
    stack: ["Python", "Django", "DRF", "React", "TypeScript", "React Native", "Expo", "WorkOS AuthKit", "Docker", "AWS"],
  },
  {
    id: "yoma",
    company: "Yoma Strategic Holdings Ltd",
    role: "Full Stack Developer",
    period: "Jul 2018 — Oct 2021",
    start: "2018",
    location: "Yangon, Burma",
    url: "https://www.yomastrategic.com/",
    summary:
      "Built the services and interfaces behind a car-sharing platform: reservations, availability, payments, notifications and connected vehicles.",
    groups: [
      {
        label: "Platform",
        items: [
          "Built PHP/Laravel services and React features for vehicle reservations, availability, payments and notifications.",
          "Integrated fleet-device APIs for vehicle controls, GPS and mileage, using trip mileage to calculate rental charges, and integrated card payments supporting Visa and Mastercard.",
        ],
      },
      {
        label: "Quality",
        items: [
          "Documented REST APIs with OpenAPI and wrote unit, integration and end-to-end tests; used JMeter and New Relic to investigate performance issues.",
        ],
      },
    ],
    stack: ["PHP", "Laravel", "React", "REST APIs", "OpenAPI", "JMeter", "New Relic"],
  },
  {
    id: "oway",
    company: "Oway Travels and Tours",
    role: "Backend Developer",
    period: "Feb 2017 — Jun 2018",
    start: "2017",
    location: "Yangon, Burma",
    url: "https://www.owaytravel.com/content/about-us",
    summary: "Owned the Tours API for online tour bookings and ticketing, and the third-party integrations it depended on.",
    groups: [
      {
        label: "Integrations",
        items: [
          "Developed the Laravel Tours API for online tour bookings and ticketing, integrating BeMyGuest inventory and ticketing services and 2C2P payment processing.",
          "Diagnosed booking and payment integration failures with third-party providers and updated API clients when providers changed their interfaces.",
        ],
      },
    ],
    stack: ["PHP", "Laravel", "REST APIs", "BeMyGuest API", "2C2P"],
  },
  {
    id: "mds",
    company: "Myanmar Digital Solutions",
    role: "Web Application Developer",
    period: "Jan 2014 — Jan 2017",
    start: "2014",
    location: "Yangon, Burma",
    summary: "Client web applications from requirements through deployment.",
    groups: [
      {
        label: "Delivery",
        items: [
          "Built PHP applications with Laravel, CodeIgniter and MySQL, translating client requirements into relational data models and responsive web interfaces.",
          "Integrated Google Maps, social sign-in and payment services; added input validation, CSRF protection and session handling, and supported deployments.",
        ],
      },
    ],
    stack: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Google Maps API"],
  },
];

/* Employer work is described at the level of the CV only: no proprietary
   code, internal system names or client data. */
export const CASE_STUDIES = [
  {
    id: "kpi-api",
    org: "Issara Institute",
    title: "A KPI API that stopped asking the database the same question",
    problem:
      "A multilingual KPI endpoint repeated Django ORM lookups for every item it returned, and the count behind its history pagination was slow.",
    approach:
      "Eliminated the repeated lookups and optimized the pagination count, then compared responses across 1,084 cases to prove the output was unchanged.",
    readouts: [
      { label: "Queries / request", before: "269", after: "11" },
      { label: "History count", before: "183–208 ms", after: "16–18 ms" },
    ],
    note: "Local benchmark figures.",
    stack: ["Django", "Django ORM", "DRF", "SQL"],
  },
  {
    id: "authkit",
    org: "Issara Institute",
    title: "One sign-in across three backend systems",
    problem:
      "Separate backends and a React application needed a shared sign-in, and records had to stay visible only to the right organizations.",
    approach:
      "Integrated WorkOS AuthKit across 3 backend systems, connected the React application to the shared flow, and applied organization-level checks to supplier and worker-feedback records.",
    readouts: [{ label: "Backends on shared sign-in", value: "3" }],
    stack: ["WorkOS AuthKit", "OIDC", "JWT", "React", "Django"],
  },
  {
    id: "rbac",
    org: "Issara Institute",
    title: "Three supplier access levels in a shared case-management system",
    problem:
      "Administrators, contributors and basic users at supplier organizations needed different rights within the same case-management system.",
    approach:
      "Modeled 3 access levels and enforced them in API permissions, with frontend controls that reflect what each role may do.",
    readouts: [{ label: "Access levels", value: "3" }],
    stack: ["RBAC", "DRF permissions", "React", "TypeScript"],
  },
  {
    id: "car-sharing",
    org: "Yoma Strategic Holdings",
    title: "Billing a car-sharing trip from the vehicle itself",
    problem:
      "Rental charges depended on real trip distance, and vehicles had to be controlled and tracked remotely.",
    approach:
      "Integrated fleet-device APIs for vehicle controls, GPS and mileage, calculated rental charges from trip mileage, and added Visa and Mastercard card payments.",
    readouts: [{ label: "Card networks", value: "Visa · Mastercard" }],
    stack: ["Laravel", "React", "Fleet-device APIs", "Payments"],
  },
];

export const OPEN_SOURCE = [
  {
    id: "drf-workos",
    title: "DRF + WorkOS AuthKit + React",
    copy: "Authentication example with WorkOS sign-in, a server-side authorization-code exchange, JWT issuance and a protected Django REST Framework view.",
    stack: ["Django REST Framework", "React", "WorkOS", "JWT"],
    repo: "https://github.com/kamkyi/DRF-WORK-OS-REACT-JS-CRA-",
    related: { label: "authkit-login (sign-in UI)", url: "https://github.com/kamkyi/authkit-login" },
  },
  {
    id: "mysql-schema",
    title: "mysql-schema-to-json",
    copy: "Python utility that reads MySQL dump files, extracts table definitions and exports columns and foreign-key relationships to JSON.",
    stack: ["Python", "MySQL", "JSON"],
    repo: "https://github.com/kamkyi/mysql-schema-to-json",
  },
];

/* Grouped strictly from technologies named in the CV. */
export const EXPERTISE = [
  {
    code: "FE",
    icon: "bi-window",
    title: "Frontend Engineering",
    items: ["React", "TypeScript", "JavaScript", "Redux", "Form validation", "Responsive interfaces"],
  },
  {
    code: "BE",
    icon: "bi-hdd-stack",
    title: "Backend Engineering",
    items: ["Python", "Django", "Django REST Framework", "PHP", "Laravel", "CodeIgniter", "REST APIs"],
  },
  {
    code: "MB",
    icon: "bi-phone",
    title: "Mobile Development",
    items: ["React Native", "Expo", "QR-based verification flows", "Mobile sign-in"],
  },
  {
    code: "DB",
    icon: "bi-database",
    title: "Database Engineering",
    items: ["SQL", "MySQL", "Django ORM", "Query optimization", "Database migrations", "Relational data modeling"],
  },
  {
    code: "OPS",
    icon: "bi-cloud",
    title: "Cloud & Infrastructure",
    items: ["Docker", "AWS", "CI/CD", "Staging environments", "Deployments"],
  },
  {
    code: "QA",
    icon: "bi-check2-square",
    title: "Testing & Quality",
    items: ["Automated testing", "Unit tests", "Integration tests", "End-to-end tests", "Regression comparison", "Staging reproduction"],
  },
  {
    code: "SEC",
    icon: "bi-shield-lock",
    title: "Architecture & Security",
    items: ["WorkOS AuthKit", "OpenID Connect", "JWT", "RBAC", "Organization-level authorization", "CSRF protection", "Input validation", "Session handling"],
  },
  {
    code: "DEV",
    icon: "bi-tools",
    title: "Tools & Practice",
    items: ["Git", "Code review", "OpenAPI", "JMeter", "New Relic", "Mentoring"],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Science (B.C.Sc.)",
  school: "University of Computer Studies, Mandalay",
  location: "Mandalay, Burma",
  period: "2010 — 2014",
  languages: [
    { name: "Burmese", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
};

/*
 * Credentials with scanned proof. `thumb` / `preview` are optimized copies of
 * the original scans (public/images/thumbs, public/images/large); `original`
 * links the untouched file. The `featured` entry is the Google credential and
 * is the only element allowed to use the --gold token.
 */
export const CREDENTIALS = [
  {
    id: "google-python",
    featured: true,
    issuer: "Google",
    issuerNote: "Offered through Coursera",
    type: "Verified credential",
    title: "Crash Course on Python",
    date: "Jul 29, 2026",
    copy: "Python data structures, object-oriented programming and automation scripting.",
    thumb: "images/thumbs/google-crash-course-on-python.jpg",
    preview: "images/large/google-crash-course-on-python.jpg",
    original: "certificates/google-crash-course-on-python.pdf",
    credentialId: "PVQAKZYZ10G4",
    credentialUrl: "https://coursera.org/verify/PVQAKZYZ10G4",
    alt: "Google Crash Course on Python certificate issued to Wai Hyn Htun via Coursera",
  },
  {
    id: "bcsc-en",
    issuer: "University of Computer Studies, Mandalay",
    type: "Academic degree",
    title: "Bachelor of Computer Science — English",
    thumb: "images/thumbs/img020.jpg",
    preview: "images/large/img020.jpg",
    original: "images/img020.jpg",
    alt: "Bachelor of Computer Science degree document in English",
  },
  {
    id: "bcsc-mm",
    issuer: "University of Computer Studies, Mandalay",
    type: "Academic degree",
    title: "Bachelor of Computer Science — Myanmar",
    thumb: "images/thumbs/img021.jpg",
    preview: "images/large/img021.jpg",
    original: "images/img021.jpg",
    alt: "Bachelor of Computer Science degree document in Myanmar",
  },
  {
    id: "php-mysql",
    issuer: "Gusto Higher Education Institute",
    type: "Professional training",
    title: "Dynamic Web Application Development with PHP & MySQL",
    date: "Jul 9, 2015",
    thumb: "images/thumbs/img014.jpg",
    preview: "images/large/img014.jpg",
    original: "images/img014.jpg",
    alt: "Certificate for Dynamic Web Application Development with PHP and MySQL",
  },
  {
    id: "web-java",
    issuer: "Gusto Higher Education Institute",
    type: "Professional training",
    title: "Web Java Course",
    date: "Nov 9, 2014",
    thumb: "images/thumbs/img018.jpg",
    preview: "images/large/img018.jpg",
    original: "images/img018.jpg",
    alt: "Certificate for Web Java Course",
  },
  {
    id: "java-solution",
    issuer: "Gusto Higher Education Institute",
    type: "Professional training",
    title: "Software Solution with Java",
    date: "Jul 9, 2014",
    thumb: "images/thumbs/img017.jpg",
    preview: "images/large/img017.jpg",
    original: "images/img017.jpg",
    alt: "Certificate for Software Solution with Java Course",
  },
  {
    id: "programming-fundamentals",
    issuer: "Gusto Higher Education Institute",
    type: "Professional training",
    title: "Programming Fundamental Course",
    date: "May 9, 2014",
    thumb: "images/thumbs/img016.jpg",
    preview: "images/large/img016.jpg",
    original: "images/img016.jpg",
    alt: "Certificate for Programming Fundamental Course",
  },
  {
    id: "kmd-it",
    issuer: "KMD",
    type: "Technical education",
    title: "Information Technology Certificate of Competence",
    date: "Apr 7, 2014",
    thumb: "images/thumbs/img019.jpg",
    preview: "images/large/img019.jpg",
    original: "images/img019.jpg",
    alt: "Certificate of competence in Information Technology",
  },
  {
    id: "matriculation-pass",
    issuer: "Myanmar Board of Examinations",
    type: "Academic record",
    title: "Matriculation Examination Pass Certificate",
    date: "Nov 17, 2010",
    thumb: "images/thumbs/img013.jpg",
    preview: "images/large/img013.jpg",
    original: "images/img013.jpg",
    alt: "Myanmar matriculation examination pass certificate",
  },
  {
    id: "matriculation-mark",
    issuer: "Myanmar Board of Examinations",
    type: "Academic record",
    title: "Matriculation Mark Record",
    thumb: "images/thumbs/matriculation-mark.jpg",
    preview: "images/large/matriculation-mark.jpg",
    original: "images/matriculation-mark.jpeg",
    alt: "Matriculation mark record document",
  },
];

export const CONTACT = {
  heading: "Hiring for a senior engineering role?",
  copy: "I am open to Senior Software Engineer and Senior Full-Stack Developer roles, based in Bangkok and open to remote work. Email is the most direct route; the form below reaches me just as quickly.",
  channels: [
    { icon: "bi-envelope", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: "bi-linkedin", label: "LinkedIn", value: PROFILE.linkedinLabel, href: PROFILE.linkedin, external: true },
    { icon: "bi-github", label: "GitHub", value: PROFILE.githubLabel, href: PROFILE.github, external: true },
    { icon: "bi-telephone", label: "Phone", value: PROFILE.phone, href: PROFILE.phoneHref },
    { icon: "bi-whatsapp", label: "WhatsApp", value: "Message on WhatsApp", href: PROFILE.whatsapp, external: true },
  ],
};

export const SOCIAL_LINKS = [
  { icon: "bi-github", label: "GitHub", href: PROFILE.github },
  { icon: "bi-linkedin", label: "LinkedIn", href: PROFILE.linkedin },
  { icon: "bi-envelope", label: "Email", href: `mailto:${PROFILE.email}`, internal: true },
];
