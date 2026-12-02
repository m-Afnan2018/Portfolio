/**
 * projects.ts — the single source of truth for every project on the site.
 *
 * To add a project: append an object to `projects` below, drop a 16:10 image
 * at /public/projects/<slug>.webp (and optionally a short muted loop at
 * /public/projects/<slug>.mp4, plus a narrated walkthrough as `demoVideo`, which
 * plays on the case study) — nothing else needs to change.
 */

export type ProjectCategory =
  "Full Stack" | "Frontend" | "DevOps" | "Shopify" | "WordPress" | "Automation" | "Open Source";

export interface Project {
  slug: string;
  title: string;
  tagline: string; // one line
  description: string; // 2–4 sentences
  category: ProjectCategory[];
  stack: string[];
  highlights: string[]; // 2–4 bullet impact points
  image: string; // /projects/<slug>.webp (16:10)
  gallery?: string[]; // extra images for the modal
  video?: string; // optional short muted loop for hover preview
  demoVideo?: string; // optional narrated walkthrough, played in the case study's browser frame
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean; // featured projects get the large card treatment
  year: number | string;
  codeSnippet?: { lang: string; code: string }; // shown on the "view source" flip side
  /** true for the seeded placeholders — they render a small TODO badge */
  placeholder?: boolean;
  /* ── case-study page (/work/<slug>) — all optional, the page falls back to
        description + highlights when these are missing ── */
  role?: string; // e.g. "Solo — design & full-stack build"
  challenge?: string; // the problem, in one or two sentences
  approach?: { title: string; body: string }[]; // what you built, step by step
  outcome?: string; // the result
}

export const projectCategories: ProjectCategory[] = [
  "Full Stack",
  "Frontend",
  "DevOps",
  "Shopify",
  "WordPress",
  "Automation",
  "Open Source",
];

export const projects: Project[] = [
  {
    slug: "nimbus-works",
    title: "Nimbus Works",
    tagline: "An operations suite for running a digital agency, end to end.",
    description:
      "A workspace where an agency runs its projects and people: Kanban tasks with time tracking, SOPs that generate whole task chains across departments, attendance, real-time team chat, notes and an encrypted credentials vault. The public demo is seeded with fake data, resets every night and blocks destructive actions.",
    category: ["Full Stack", "DevOps"],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Docker",
      "Nginx",
    ],
    highlights: [
      "Visual SOP builder (React Flow) that turns a process into dependent tasks",
      "Real-time chat over Socket.IO with replies, reactions, pins and read receipts",
      "Four roles with JWT access and refresh-token rotation",
      "Whole stack runs in ~175 MB on a 512 MB VPS",
    ],
    image: "/projects/nimbus-works.webp",
    gallery: [
      "/projects/nimbus-works-1.webp",
      "/projects/nimbus-works-2.webp",
      "/projects/nimbus-works-3.webp",
      "/projects/nimbus-works-4.webp",
    ],
    video: "/projects/nimbus-works.mp4",
    demoVideo: "/projects/nimbus-works-demo.mp4",
    liveUrl: "https://nimbus.dexploit.space",
    repoUrl: "https://github.com/m-Afnan2018/nimbus-works",
    featured: true,
    year: 2026,
    role: "Solo — design, full-stack build and deployment",
    challenge:
      "An agency's work lives in too many places: tasks in one tool, processes in documents, chat in another app and attendance in a spreadsheet. The goal was one workspace where a repeatable process becomes real, tracked work.",
    approach: [
      {
        title: "Processes that create the work",
        body: "SOPs are drawn as a node graph. Starting one on a project generates the dependent task chain across departments, and each task stays blocked until the one before it is done.",
      },
      {
        title: "Tasks you can actually track",
        body: "Kanban and list views, checklists, delegation, group tasks with per-member contributions, and a start / pause / hold / finish timer on every task.",
      },
      {
        title: "The team in the same place",
        body: "Real-time direct, group and department chat, check-in and check-out with remote and hybrid modes, a team calendar, and in-app plus Web Push notifications.",
      },
      {
        title: "Small enough for a 512 MB server",
        body: "Both frontends are static exports served by nginx, so no Next.js server runs in production. Node heaps are capped and every container has a memory limit; the whole stack idles at about 175 MB.",
      },
    ],
    outcome:
      "A complete agency workspace, live as a public demo with four role-based accounts and a nightly reset to fresh seed data.",
  },
  {
    slug: "nimbus-finance",
    title: "Nimbus Finance",
    tagline: "A CFO dashboard for billing, payroll and GST — on the same data as the workspace.",
    description:
      "The finance half of the Nimbus suite: clients and monthly billing, GST-ready invoices with a custom designer, expenses, payroll with salary slips, GST and TDS compliance tracking, cash flow and reports. It reads the workspace's data directly, so projects become billable clients and team members become employees.",
    category: ["Full Stack"],
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Docker"],
    highlights: [
      "Shares one database with the workspace: projects become clients, users become employees",
      "GST invoices (intra and interstate) with TDS sections and a live invoice designer",
      "Payroll with HRA, PF, ESI, PT and TDS, leave deductions and printable slips",
      "Monthly GST and quarterly TDS filing trackers with reminders",
    ],
    image: "/projects/nimbus-finance.webp",
    gallery: [
      "/projects/nimbus-finance-1.webp",
      "/projects/nimbus-finance-2.webp",
      "/projects/nimbus-finance-3.webp",
      "/projects/nimbus-finance-4.webp",
    ],
    video: "/projects/nimbus-finance.mp4",
    demoVideo: "/projects/nimbus-finance-demo.mp4",
    liveUrl: "https://nimbus-finance.dexploit.space",
    repoUrl: "https://github.com/m-Afnan2018/nimbus-works",
    featured: true,
    year: 2026,
    role: "Solo — design and full-stack build",
    challenge:
      "Finance usually runs in a separate system that drifts from the operations data. Clients, staff and services were already in the workspace, so the finance side had to use that data instead of copying it.",
    approach: [
      {
        title: "One source of truth",
        body: "Bridge models read the workspace's projects and users directly as clients and employees. Creating or editing a client in Finance creates or updates the matching workspace project, so the two apps always agree.",
      },
      {
        title: "Invoices built for Indian tax",
        body: "Intra-state and interstate GST, TDS sections, and an invoice designer with branding and a live preview of the final document.",
      },
      {
        title: "Payroll and compliance",
        body: "Salary components (HRA, PF, ESI, PT, TDS), leave deductions and printable salary slips, plus GST and TDS trackers that flag what's due.",
      },
      {
        title: "Numbers you can act on",
        body: "Revenue, profit and margin, receivables, overdue payments, cash flow, per-client profitability and exportable reports, across sister companies with their own ledgers.",
      },
    ],
    outcome:
      "A working finance back-office for the agency, live as a demo alongside the workspace it shares data with.",
  },
  {
    slug: "studynotion",
    title: "StudyNotion",
    tagline: "An ed-tech marketplace where instructors sell courses and students learn.",
    description:
      "A full-stack MERN platform where instructors create, publish and manage courses and students buy them and learn from a personal dashboard. Access is split cleanly between students, instructors and admins, and payments run through Razorpay with webhook verification.",
    category: ["Full Stack"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    highlights: [
      "Instructors create and manage courses; students buy and track them",
      "Role-based access across students, instructors and admins",
      "Razorpay payments verified via API + webhooks",
    ],
    image: "/projects/studynotion.webp",
    gallery: [
      "/projects/studynotion-1.webp",
      "/projects/studynotion-2.webp",
      "/projects/studynotion-3.webp",
      "/projects/studynotion-4.webp",
    ],
    liveUrl: "https://studynotion-edtech-project.vercel.app",
    // repos (StudyNotion-Frontend / -Backend) are private — make public to add repoUrl
    featured: true,
    year: 2024,
    role: "Solo — full-stack build",
    challenge:
      "Selling courses online means two very different users in one product: instructors who need to build and manage content, and students who need to pay for it and pick up where they left off.",
    approach: [
      {
        title: "Two dashboards, one platform",
        body: "Instructors get course builders with sections and lectures; students get their enrolled courses, progress and cart. Each role only ever sees what it's allowed to.",
      },
      {
        title: "Payments that can be trusted",
        body: "Razorpay checkout on the client, with the order confirmed server-side through the API and a webhook before a student is enrolled.",
      },
      {
        title: "A catalogue that scales",
        body: "Courses are grouped by category with ratings and pricing, so the catalogue stays browsable as instructors keep adding content.",
      },
    ],
    outcome:
      "A complete marketplace — auth, roles, payments and content management — built end to end on the MERN stack.",
  },
  {
    slug: "dynamic-gif-generator",
    title: "Dynamic GIF Generator",
    tagline: "Build, customise and share GIFs from templates — with real-time chat.",
    description:
      "A React app for creating and customising GIFs from templates and effects pulled from a public API. Users sign in with Google through Firebase Auth, and a real-time in-app chat lets them share creations while they build.",
    category: ["Full Stack", "Frontend"],
    stack: ["React", "Firebase", "Node.js", "Public API"],
    highlights: [
      "Template + effects pipeline for generating custom GIFs",
      "Firebase Authentication with Google sign-in",
      "Real-time in-app chat backed by Firebase",
    ],
    image: "/projects/dynamic-gif-generator.webp",
    gallery: [
      "/projects/dynamic-gif-generator-1.webp",
      "/projects/dynamic-gif-generator-2.webp",
      "/projects/dynamic-gif-generator-3.webp",
      "/projects/dynamic-gif-generator-4.webp",
    ],
    liveUrl: "https://dynamicgifgenerator.vercel.app",
    repoUrl: "https://github.com/m-Afnan2018/College-Minor-Project",
    featured: true,
    year: 2023,
    role: "Solo — design & full-stack build",
    challenge:
      "Making GIFs is usually lonely: build it, export it, send it somewhere else. The goal was a tool where people create from templates and share while they're still tweaking.",
    approach: [
      {
        title: "Template + effects pipeline",
        body: "Templates and effects come from a public API and are layered in the browser, so the preview updates the moment an option changes.",
      },
      {
        title: "One-click sign-in",
        body: "Firebase Authentication with Google: no passwords to manage, and every creation belongs to a real account.",
      },
      {
        title: "Chat beside the canvas",
        body: "A Firestore-backed room streams messages in real time, so friends can react while a GIF is still being made.",
      },
    ],
    outcome:
      "A small, complete product where auth, real-time data and a creative tool work together in one React app.",
    codeSnippet: {
      lang: "tsx",
      code: `// realtime chat — subscribe to the room
useEffect(() => {
  const q = query(
    collection(db, "rooms", roomId, "messages"),
    orderBy("createdAt", "asc"),
    limit(50),
  );
  return onSnapshot(q, (snap) =>
    setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
  );
}, [roomId]);`,
    },
  },
  {
    slug: "weather-app",
    title: "Weather App",
    tagline: "Real-time weather by location or search, installable as a PWA.",
    description:
      "A dependency-free weather app in vanilla JavaScript. It resolves the visitor's location (or a searched city), pulls live conditions from a public weather API and renders a responsive dashboard. A service worker and manifest make it installable as a Progressive Web App.",
    category: ["Frontend"],
    stack: ["HTML/CSS", "Vanilla JS", "Public API", "PWA"],
    highlights: [
      "Geolocation + city search with live conditions",
      "Fully responsive, zero frameworks",
      "Installable PWA with service-worker caching",
    ],
    image: "/projects/weather-app.webp",
    liveUrl: "https://afnan-weather-app.netlify.app",
    repoUrl: "https://github.com/m-Afnan2018/WeatherApp",
    featured: true,
    year: "2023–24",
    role: "Solo — design & build",
    challenge:
      "A weather app that opens instantly, works from where you are and installs like a native app — with zero frameworks and zero dependencies.",
    approach: [
      {
        title: "Location first",
        body: "The browser's geolocation finds you; a city search covers everyone else. Both feed the same fetch → render path.",
      },
      {
        title: "A dashboard without a framework",
        body: "Plain HTML, CSS and JavaScript render a responsive dashboard that feels at home on a phone or a 27-inch screen.",
      },
      {
        title: "Installable PWA",
        body: "A service worker caches the shell and a manifest makes it installable, so it launches like an app from the home screen.",
      },
    ],
    outcome: "Lightweight, installable and fast — proof that the platform alone goes a long way.",
    codeSnippet: {
      lang: "js",
      code: `// geolocate → fetch → render
navigator.geolocation.getCurrentPosition(async ({ coords }) => {
  const url = \`\${API}?lat=\${coords.latitude}&lon=\${coords.longitude}&units=metric\`;
  const res = await fetch(url);
  if (!res.ok) return showError(res.status);
  render(await res.json());
});`,
    },
  },
  {
    slug: "flawsome",
    title: "Flawsome",
    tagline: "E-commerce store for handloom and designer sarees.",
    description:
      "A full-stack e-commerce site for a saree brand: a catalogue of handloom, Madhubani, Kantha and wedding sarees with detailed product pages, search and filters by category, colour and price. Customers get accounts, wishlists, a cart and order history, with product imagery served through Cloudinary.",
    category: ["Full Stack"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    highlights: [
      "Catalogue with search and filters by category, colour and price",
      "Accounts with addresses, wishlist, cart and order history",
      "Product media optimised and served through Cloudinary",
    ],
    image: "/projects/flawsome.webp",
    gallery: [
      "/projects/flawsome-1.webp",
      "/projects/flawsome-2.webp",
      "/projects/flawsome-3.webp",
      "/projects/flawsome-4.webp",
    ],
    // flawsome.in no longer resolves — add liveUrl back if the store comes online again
    repoUrl: "https://github.com/m-Afnan2018/Flawsome",
    featured: true,
    year: 2025,
    role: "Client project — full-stack build",
    challenge:
      "Sarees sell on detail — weave, fabric, colour — so the store had to show a large, image-heavy catalogue clearly and still feel fast.",
    approach: [
      {
        title: "Browse the way shoppers think",
        body: "Collections, a most-popular rail and filters by category, colour and price, so customers narrow hundreds of sarees down quickly.",
      },
      {
        title: "Images without the weight",
        body: "Product photos live on Cloudinary and are delivered resized and compressed, keeping product pages sharp and quick.",
      },
      {
        title: "A real customer account",
        body: "Profiles, saved addresses, wishlist, cart and orders — everything a returning shopper expects.",
      },
    ],
    outcome: "A complete storefront for the brand, from catalogue to checkout-ready cart.",
  },
  {
    slug: "om-tara-foundation",
    title: "Om Tara Foundation",
    tagline: "Website for an NGO working with underprivileged communities.",
    description:
      "The website for Om Tara Foundation, an NGO based in Samastipur, Bihar. It presents the foundation's mission, initiatives and events, shows its impact in numbers, and gives visitors a way to get in touch, volunteer or donate.",
    category: ["Frontend"],
    stack: ["HTML", "CSS", "JavaScript", "Express"],
    highlights: [
      "Mission, initiatives and events in one clear story",
      "Impact counters, contact form and newsletter sign-up",
      "Donation flow so supporters can give directly",
    ],
    image: "/projects/om-tara-foundation.webp",
    gallery: [
      "/projects/om-tara-foundation-1.webp",
      "/projects/om-tara-foundation-2.webp",
      "/projects/om-tara-foundation-3.webp",
      "/projects/om-tara-foundation-4.webp",
    ],
    liveUrl: "https://client-omega-cyan.vercel.app",
    repoUrl: "https://github.com/m-Afnan2018/client",
    year: 2025,
    role: "Client project at Namaste Tech Solutions",
    outcome:
      "A trustworthy online home for the foundation that turns visitors into volunteers and donors.",
  },
  /* ── Placeholders, hidden until the real projects are ready (one per type:
        SaaS dashboard, infra pipeline, Shopify theme, n8n automation).
        To restore, remove this comment wrapper and fill in the TODOs.

  {
    // TODO: replace with a real project
    slug: "todo-saas-dashboard",
    title: "TODO: SaaS Dashboard",
    tagline: "TODO: one-line tagline for a production Next.js app.",
    description:
      "TODO: describe a production Next.js + MongoDB app with auth, role-based access and payments. Two to four sentences on the problem, your role and the result.",
    category: ["Full Stack", "DevOps"],
    stack: ["Next.js", "MongoDB", "Docker", "Nginx"],
    highlights: ["TODO: impact point one", "TODO: impact point two"],
    image: "/projects/todo-saas-dashboard.webp",
    year: 2025,
    placeholder: true,
    codeSnippet: {
      lang: "ts",
      code: `// TODO: paste a snippet you're proud of
export const requireRole =
  (...roles: Role[]) => (req: Req, res: Res, next: Next) =>
    roles.includes(req.user.role) ? next() : res.status(403).end();`,
    },
  },
  {
    // TODO: replace with a real project
    slug: "todo-infra-pipeline",
    title: "TODO: Multi-site Infra",
    tagline: "TODO: Docker + Nginx + CI/CD for 20+ client sites.",
    description:
      "TODO: describe the infrastructure — how sites are containerised, routed through Nginx with Certbot SSL, and deployed by GitHub Actions to EC2/Lightsail/VPS.",
    category: ["DevOps"],
    stack: ["Docker Compose", "Nginx", "Certbot", "GitHub Actions", "AWS"],
    highlights: ["TODO: deploy time / uptime number", "TODO: sites managed"],
    image: "/projects/todo-infra-pipeline.webp",
    year: 2025,
    placeholder: true,
    codeSnippet: {
      lang: "yaml",
      code: `# TODO: your real workflow
on: { push: { branches: [main] } }
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t app:\${{ github.sha }} .`,
    },
  },
  {
    // TODO: replace with a real project
    slug: "todo-shopify-theme",
    title: "TODO: Shopify Theme",
    tagline: "TODO: custom Online Store 2.0 theme.",
    description: "TODO: describe the store, the custom sections you built and the outcome.",
    category: ["Shopify", "Frontend"],
    stack: ["Shopify Liquid", "JavaScript", "CSS"],
    highlights: ["TODO: impact point one", "TODO: impact point two"],
    image: "/projects/todo-shopify-theme.webp",
    year: 2025,
    placeholder: true,
  },
  {
    // TODO: replace with a real project
    slug: "todo-n8n-automation",
    title: "TODO: n8n Automation",
    tagline: "TODO: workflow automation for a client.",
    description: "TODO: describe what the workflow automates and the time it saves.",
    category: ["Automation"],
    stack: ["n8n", "Node.js", "Webhooks"],
    highlights: ["TODO: impact point one", "TODO: impact point two"],
    image: "/projects/todo-n8n-automation.webp",
    year: 2025,
    placeholder: true,
  },
  ── end placeholders ── */
  {
    slug: "kontest",
    title: "Kontest",
    tagline: "Open-source Chrome extension for programming-contest reminders.",
    description:
      "Kontest is an open-source Chrome extension that reminds competitive programmers about upcoming contests. I contributed API updates so contest data kept flowing after upstream changes.",
    category: ["Open Source"],
    stack: ["JavaScript", "Chrome Extension", "REST API"],
    highlights: ["Contributed API updates to keep contest data accurate"],
    image: "/projects/kontest.webp",
    // the merged contribution itself — the clearest proof for an OSS entry
    repoUrl: "https://github.com/AliOsm/kontests-browser-extension/pull/2",
    year: 2023,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
