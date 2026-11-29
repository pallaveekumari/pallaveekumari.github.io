export const PROFILE = {
  name: "Pallavee Kumari",
  role: "Software Engineer · SDE II",
  location: "Bengaluru, India",
  email: "pallaveeratnakar1714@gmail.com",
  github: "https://github.com/pallaveekumari",
  linkedin: "https://www.linkedin.com/in/pallavee-kumari-493338230/",
  // Resume lives on Google Drive: replace the file in Drive (Manage versions) and every link stays the same
  resume: "https://drive.google.com/file/d/1vAXwm1b65d_NxJrf6eyc4ifIh3abaodi/view?usp=sharing",
  photoDark: "/assets/portrait-dark.jpg",   // shown in dark mode
  photoLight: "/assets/portrait-light.jpg", // shown in light mode
};

export const STATS = [
  { value: 4, suffix: "+", label: "years building software" },
  { value: 20, suffix: "+", label: "repositories at YourDOST" },
  { value: 5, suffix: "", label: "apps with my AI summary feature" },
  { value: 3, suffix: "", label: "platforms: backend, web, mobile" },
];

export type Case = {
  id: string;
  index: string;
  kind: string;
  title: string;
  short: string;
  summary: string;
  built: string[];
  pipeline: [string, string][];
  stack: string[];
  hue: number; // used for the card's generative art
};

export const CASES: Case[] = [
  {
    id: "magic-link",
    index: "01",
    kind: "Full Stack · Auth",
    title: "Magic Link Login",
    short: "Password-free login. Users click a link in their email and they're in.",
    summary:
      "A login with no password: the user gets a secure link by email and signs in with one click. I built it end to end, from the database to the login page.",
    built: [
      "Backend in Spring Boot that creates and validates signed JWT login links.",
      "Links expire after a set number of days and can be single-use, so a forwarded or old link stops working.",
      "Each company can set its own link validity, stored through a Flyway database migration.",
      "A Next.js page that validates the link and logs the user in.",
    ],
    pipeline: [
      ["Request", "Backend creates a signed JWT link"],
      ["Email", "User gets the link in their inbox"],
      ["Validate", "Signature, expiry and one-time use checked"],
      ["Session", "Next.js page logs the user in"],
    ],
    stack: ["Java", "Spring Boot", "JWT", "MySQL", "Flyway", "Next.js"],
    hue: 78,
  },
  {
    id: "ai-summary",
    index: "02",
    kind: "Full Stack + AI",
    title: "AI Session Summary",
    short: "AI writes a short summary after each counselling session, live in 5 apps.",
    summary:
      "After a counselling session, an AI writes a short summary. I integrated it across 5 apps: backend, web and mobile.",
    built: [
      "Extended the feedback API to return the AI summary, with integration tests.",
      "Added a user consent popup on web and in the mobile app before summaries are used.",
      "Built the summary view for counselors inside chat and feedback forms, so they don't start their notes from scratch.",
    ],
    pipeline: [
      ["Backend", "Feedback API + integration tests"],
      ["Web", "Next.js, React and Angular views"],
      ["Mobile", "Flutter consent popup + summary"],
      ["Counselor", "Summary in chat and feedback forms"],
    ],
    stack: ["Spring Boot", "JUnit", "Next.js", "React", "Angular", "Flutter"],
    hue: 265,
  },
  {
    id: "counselors-arena",
    index: "03",
    kind: "Mobile · Flutter",
    title: "Counselor's Arena",
    short: "The Flutter app counselors use to run audio, video and in-person sessions.",
    summary: "I'm the main developer of the Flutter app counselors use to manage their sessions.",
    built: [
      "Home screen, calendar and expert schedule views.",
      "In-person appointments: walk-in recording and check-in / check-out.",
      "Feedback forms after sessions, and push notifications with Firebase.",
    ],
    pipeline: [
      ["Plan", "Calendar and schedule"],
      ["Arrive", "Check-in, or record a walk-in"],
      ["Close", "Check-out and feedback form"],
    ],
    stack: ["Flutter", "Dart", "Provider", "GoRouter", "Firebase"],
    hue: 170,
  },
  {
    id: "feedback",
    index: "04",
    kind: "Backend · Product",
    title: "Post-Session Feedback & Ratings",
    short: "Ask for a rating right after an online session, and follow up if it's pending.",
    summary:
      "I built the flow that asks users for a rating right after an online session, and follows up by email if the feedback is still pending.",
    built: [
      "Feedback and rating prompt right after an online session ends.",
      "Improved the pending-feedback API and added default values for draft feedback.",
      "Fixed scheduled (cron) jobs that sometimes sent no email, or sent it twice.",
    ],
    pipeline: [
      ["Trigger", "Session ends → ask for rating"],
      ["Store", "Feedback + drafts in MySQL"],
      ["Follow up", "Cron job emails pending feedback once"],
    ],
    stack: ["Spring Boot", "MySQL", "Cron jobs", "Angular", "Flutter"],
    hue: 20,
  },
  {
    id: "fitness-menu",
    index: "05",
    kind: "Backend · APIs",
    title: "Fitness Apps & User Menu API",
    short: "Connect fitness apps for step challenges. A different menu per company and device.",
    summary:
      "Two backend features: fitness app connections for company step challenges, and a menu API that shows each company the right options.",
    built: [
      "APIs and tables so users can connect fitness apps for company step challenges, with the allowed apps set per company.",
      "A user menu API that returns a different menu for each company and device, with Flyway migrations, caching and unit tests.",
      "Fixed bugs in the Red Flag (high-risk user) email service.",
    ],
    pipeline: [
      ["Connect", "User links a fitness app"],
      ["Rules", "Allowed apps per company"],
      ["Menu", "Menu per company + device, cached"],
    ],
    stack: ["Java", "Spring Boot", "MySQL", "Flyway", "JUnit", "Caching"],
    hue: 200,
  },
  {
    id: "web",
    index: "06",
    kind: "Web · Next.js",
    title: "Book Me, Dashboards & CSM Meetings",
    short: "In-person booking with OTP, user dashboard, meeting-notes emails and admin charts.",
    summary: "Several web features for users, company admins and the customer success team.",
    built: [
      "Book Me: in-person booking on web and app. Pick a counselor and slot, verify with OTP, confirm.",
      "User Dashboard: appointments, referral program, profile and notifications; new onboarding with phone login.",
      "CSM Meetings (built from scratch): meeting-notes emails from templates in a rich-text editor. The code pulls key points out of the email text and saves them as structured data.",
      "Wellness Dashboard: added session-breakdown and usage charts with Chart.js for company admins.",
    ],
    pipeline: [
      ["Users", "Book Me + User Dashboard"],
      ["CS team", "Meetings + notes emails"],
      ["Admins", "Wellness Dashboard charts"],
    ],
    stack: ["Next.js", "React", "Material UI", "React Quill", "Chart.js"],
    hue: 320,
  },
  {
    id: "user-app",
    index: "07",
    kind: "Mobile · Flutter",
    title: "YourDOST User App",
    short: "Booking, AI summary popups, premium chat and international phone numbers.",
    summary:
      "The Flutter app people use to book sessions and talk to counselors. I built several of its user-facing flows.",
    built: [
      "Book Me screens and booking confirmation for in-person sessions.",
      "AI session summary and consent popups.",
      "Premium chat features: mark-as-read, routing and premium access.",
      "International phone number support at login and signup.",
    ],
    pipeline: [
      ["Join", "Phone login, incl. international numbers"],
      ["Book", "Book Me flow + confirmation"],
      ["Talk", "Chat with premium features"],
      ["After", "AI summary + consent"],
    ],
    stack: ["Flutter", "Dart", "Provider", "GoRouter", "Firebase"],
    hue: 140,
  },
];

export const EXPERIENCE = [
  {
    period: "02/2025 — Now",
    role: "Software Development Engineer II",
    org: "YourDOST Health Solutions",
    place: "Bengaluru",
    points: [
      "Main developer of Counselor's Arena, a Flutter app counselors use for audio, video and in-person sessions.",
      "Built Spring Boot features: Magic Link login, fitness app APIs, a user menu API and post-session feedback APIs, with Flyway migrations, caching and JUnit tests.",
      "Built the web User Dashboard and the CSM Meeting & Events module; added new charts to the Wellness Dashboard.",
      "Review and merge pull requests and ship releases through CI/CD in Agile sprints.",
    ],
    tags: ["Spring Boot", "MySQL", "Next.js", "Angular", "Flutter", "Firebase"],
  },
  {
    period: "09/2022 — 01/2025",
    role: "Software Development Engineer I",
    org: "Trydan",
    place: "Remote",
    points: [
      "Built a MERN platform where users book electronics repair services and sellers sell products.",
      "Built REST APIs for bookings, orders and payments, with JWT login and role-based access.",
      "Worked with the founders on the product and reviewed interns' code.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
  },
  {
    period: "05/2022 — 07/2022",
    role: "SDE Intern",
    org: "Razorpay",
    place: "Remote",
    points: [
      "Worked on an internal full-stack tool with React, Node.js and MongoDB. Helped add one-way and two-way SSL for secure data transfer.",
      "Helped set up monitoring and alerts using Datadog, Grafana and Prometheus.",
    ],
    tags: ["React", "Node.js", "SSL", "Grafana", "Prometheus"],
  },
  {
    period: "03/2021 — 08/2022",
    role: "Freelance Developer",
    org: "Independent",
    place: "Remote · Part-time",
    points: ["Built websites and Flutter apps for small clients: admin dashboards, appointment booking and payments."],
    tags: ["Flutter", "React", "Dashboards"],
  },
];

export const EARLIER = [
  { name: "Agumentik", desc: "My solo project: login/signup and an admin panel to edit content and images and make other users admin.", live: "https://aumntik.netlify.app/", code: "https://github.com/pallaveekumari/Agumentik_Landing_Page", img: null, tag: "Solo" },
  { name: "WayToGlobe", desc: "Travel booking site for flights, cars and hotels.", live: "https://waytoglobe.vercel.app/", code: "https://github.com/Mohammadzaki0027/hurried-hospital-4011", img: "waytoglobe", tag: "Team" },
  { name: "Zoomcar clone", desc: "Car rental platform clone.", live: "https://jazzy-yeot-106d56.netlify.app/", code: "https://github.com/pallaveekumari/zoomcar", img: "zoomcar", tag: "Clone" },
  { name: "Bellavita Organic", desc: "E-commerce clone with product pages, login/signup and purchase flow.", live: "https://bellavitaaorganiccloneproject.netlify.app/", code: "https://github.com/pallaveekumari/BellavitaOrganic-Clone", img: "bellavita", tag: "Clone" },
  { name: "Nature's Basket", desc: "Gourmet grocery store clone.", live: "https://nature-basket-clone-488ad1.netlify.app/", code: "https://github.com/premsg1610/Nature-s-Basket-Clone", img: "naturesbasket", tag: "Team" },
  { name: "Best Buy clone", desc: "Electronics retailer clone.", live: "https://fanciful-unicorn-61bc77.netlify.app/", code: "https://github.com/rajashree27/bestbuy_Clone", img: "bestbuy", tag: "Team" },
  { name: "DNA India clone", desc: "News website clone.", live: "https://dnaindiaproject.vercel.app/", code: "https://github.com/pallaveekumari/DNA-India-Clone", img: "dnaindia", tag: "Clone" },
  { name: "TechEagle", desc: "Website for a drone delivery company (assignment).", live: "https://techeagleassignmentproject.netlify.app/", code: "https://github.com/pallaveekumari/techEagle", img: "techeagle", tag: "Assignment" },
];

export const SKILLS = [
  { group: "Backend", items: ["Java", "Spring Boot", "Node.js", "Express", "REST APIs", "JWT", "Caching", "Cron Jobs"] },
  { group: "Data", items: ["MySQL", "MongoDB", "Flyway", "Schema Design"] },
  { group: "Web", items: ["React", "Next.js", "Angular", "TypeScript", "Redux", "Material UI", "Chakra UI", "Chart.js"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Provider", "GoRouter", "Firebase", "Push Notifications"] },
  { group: "Quality & Ops", items: ["JUnit", "Git", "CI/CD", "Postman", "Jira", "Datadog", "Grafana", "Prometheus"] },
  { group: "Foundations", items: ["DSA", "OOP", "SOLID", "System Design (HLD/LLD)", "Claude Code", "Cursor", "Copilot"] },
];

export const EDUCATION = [
  { period: "2026 — Now", title: "Master of Computer Applications", place: "Jain University, Bengaluru" },
  { period: "2021 — 2022", title: "Full Stack Web Development", place: "Masai School, Bengaluru" },
  { period: "2016 — 2019", title: "Bachelor of Computer Applications", place: "Magadh University, Bihar" },
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
