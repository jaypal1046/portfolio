export const navigation = [
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  name: "Jayprakash Pal",
  role: "Mobile Developer",
  kicker: "Flutter & Dart Specialist | 4.4+ Years | Immediate Joiner in 15 Days",
  headline:
    "I build Flutter products that feel native, stay reliable in production, and scale cleanly with the team.",
  summary:
    "Result-oriented mobile developer with 4.4+ years of experience shipping cross-platform products for brands such as Axis Bank and ICICI Lombard. My work centers on Clean Architecture, MVVM, BLoC, Firebase integration, and dependable release quality across Android, iOS, and Web.",
  quickNotes: [
    "Experienced across fintech, health-tech, and internal platforms",
    "Comfortable leading end-to-end Flutter delivery from architecture to release",
    "Open to permanent or contract opportunities across India and remote teams",
  ],
  coreStack: [
    "Flutter",
    "Dart",
    "Clean Architecture",
    "BLoC",
    "MVVM",
    "Firebase",
    "Firestore",
    "REST APIs",
    "Crashlytics",
    "SQLite",
  ],
  currentExplorations: [
    {
      name: "dead_code_analyzer",
      description:
        "CLI tooling for Dart and Flutter projects that highlights unused code and cleanup opportunities.",
    },
    {
      name: "Flutterjs",
      description:
        "A Dart-first web experiment focused on small bundles, SEO, and direct DOM rendering.",
    },
  ],
  primaryLinks: [
    {
      label: "Download resume",
      detail: "PDF",
      href: "/Jayprakash_Pal_flutter.pdf",
      download: true,
      emphasis: "primary" as const,
    },
    {
      label: "LinkedIn",
      detail: "Professional profile",
      href: "https://www.linkedin.com/in/jayprakash-pal-7712b42a1/",
      emphasis: "secondary" as const,
    },
    {
      label: "GitHub",
      detail: "Code and experiments",
      href: "https://github.com/jaypal1046",
      emphasis: "secondary" as const,
    },
  ],
};

export const metrics = [
  {
    value: "4.4+ yrs",
    label: "Flutter delivery",
    description:
      "Hands-on experience building mobile products with Dart, Flutter, and production-focused architecture.",
  },
  {
    value: "10M+",
    label: "Users served",
    description:
      "Scalable Flutter applications built for high-traffic usage with resilience and platform consistency in mind.",
  },
  {
    value: "99.9%",
    label: "Crash-free sessions",
    description:
      "Maintained through disciplined state management, error handling, analytics, and release-quality checks.",
  },
  {
    value: "1,000+",
    label: "Organic downloads",
    description:
      "ImmunOmate suite launched successfully across app and provider experiences with real user adoption.",
  },
] as const;

export const experience = [
  {
    company: "Idealake Information Technologies Pvt. Ltd.",
    role: "Mobile Developer",
    tenure: "Dec 2023 - Feb 2026",
    type: "Full-time",
    summary:
      "Delivered large-scale Flutter products across insurance, fintech, and internal collaboration use cases.",
    highlights: [
      "Spearheaded scalable Flutter applications serving 10M+ users while holding crash-free sessions near 99.9%.",
      "Contributed to Axis Neo for RM with API-driven business banking workflows and consistent multi-platform UX.",
      "Shipped ILTakecare and Ripples across Android, iOS, and Web with Firebase Analytics and Crashlytics in the loop.",
    ],
    stack: [
      "Flutter",
      "Firebase",
      "Crashlytics",
      "REST APIs",
      "BLoC",
      "Cross-platform delivery",
    ],
  },
  {
    company: "Bizzfinity Technology Pvt. Ltd.",
    role: "Flutter Developer",
    tenure: "Aug 2021 - Nov 2023",
    type: "Full-time",
    summary:
      "Built health-tech and wealth-tech products from concept to launch, focusing on maintainable code and polished UX.",
    highlights: [
      "Led end-to-end development of the ImmunOmate suite across customer and service-provider surfaces.",
      "Helped launch products on both platforms and supported 1,000+ organic downloads through reliable cross-platform delivery.",
      "Developed real-time product flows for Gally Banking and Moolaah while improving architecture and UI consistency.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "MVVM",
      "Clean Architecture",
      "Realtime data",
      "UI engineering",
    ],
  },
] as const;

export const projects = [
  {
    name: "ILTakecare",
    category: "Health management",
    period: "ICICI Lombard | Jun 2024 - Mar 2026",
    image: "/projects/il-takecare.png",
    summary:
      "A comprehensive health management app that gives users easier access to medical services, records, and health journeys.",
    impact:
      "Integrated REST APIs and secure authentication to keep healthcare flows smooth, trustworthy, and easy to navigate.",
    stack: ["Flutter", "REST APIs", "Auth", "Health-tech"],
  },
  {
    name: "Axis Neo App",
    category: "Fintech platform",
    period: "Axis Neo | Feb 2024 - Apr 2024",
    image: "/projects/axis-neo.png",
    summary:
      "A platform connecting transaction-banking products with business users and relationship manager workflows.",
    impact:
      "Focused on cross-platform consistency and dependable API integration for finance-facing user journeys.",
    stack: ["Flutter", "APIs", "Fintech", "Cross-platform UX"],
  },
  {
    name: "ImmunOmate",
    category: "Telehealth suite",
    period: "Healthmate Tech | Aug 2021 - Nov 2023",
    image: "/projects/immunomate.png",
    summary:
      "A 24/7 digital consultation experience spanning video, chat, and audio across 35+ specialties with multilingual support.",
    impact:
      "Delivered patient and provider experiences designed for accessibility, trust, and day-to-day product usability.",
    stack: ["Flutter", "Firebase", "Multilingual UX", "Realtime"],
  },
  {
    name: "Ripples",
    category: "Internal social platform",
    period: "Idealake | May 2024 - Jun 2024",
    image: "/projects/ripples.png",
    summary:
      "An internal social network intended to strengthen communication and connection across the workforce.",
    impact:
      "Used Firebase Analytics and Crashlytics to monitor usage quality across Android, iOS, and Web.",
    stack: ["Flutter", "Firebase", "Crashlytics", "Analytics"],
  },
  {
    name: "dead_code_analyzer",
    category: "Developer tooling",
    period: "Side project | May 2025 - Present",
    image: "/projects/dead-code.png",
    summary:
      "A command-line tool for Dart and Flutter projects that surfaces unused code and cleanup opportunities.",
    impact:
      "Helps teams reduce technical debt, simplify maintenance, and make refactoring decisions with better signal.",
    stack: ["Dart", "CLI", "Static analysis", "Tooling"],
  },
  {
    name: "Flutterjs",
    category: "Web experiment",
    period: "Self work | Oct 2025 - Present",
    image: "/projects/flutterjs.png",
    summary:
      "An exploration into Dart-powered web apps with tiny bundles, SEO support, and direct DOM rendering.",
    impact:
      "Explores how Flutter-like developer ergonomics can meet native web performance expectations.",
    stack: ["Dart", "Web", "Performance", "Rendering"],
  },
] as const;

export const skillGroups = [
  {
    title: "Architecture & quality",
    description:
      "The patterns I lean on to keep products maintainable as complexity grows.",
    items: [
      "Clean Architecture",
      "MVVM",
      "BLoC",
      "Static Analysis",
      "Error Handling",
      "Modular Code Design",
    ],
  },
  {
    title: "Flutter engineering",
    description:
      "The stack I use to build and ship strong cross-platform user experiences.",
    items: [
      "Flutter",
      "Dart",
      "Android",
      "iOS",
      "Web",
      "Firebase",
      "Firestore",
      "SQLite",
      "WebSocket",
    ],
  },
  {
    title: "Tooling & delivery",
    description:
      "The tools and workflows I use to move from idea to release without losing clarity.",
    items: [
      "Android Studio",
      "Xcode",
      "VS Code",
      "CLI",
      "FlutterFlow",
      "Node.js",
      "Python",
      "Application Monitoring",
    ],
  },
] as const;

export const buildPrinciples = [
  {
    title: "Architecture before acceleration",
    description:
      "I prefer systems that stay readable and adaptable, so new features do not become future drag.",
  },
  {
    title: "Reliability is a product feature",
    description:
      "Crash monitoring, analytics, and clear state management matter as much as the UI when teams are shipping for real users.",
  },
  {
    title: "Cross-platform should still feel intentional",
    description:
      "Android, iOS, and Web can share code without feeling generic when interaction details are treated with care.",
  },
  {
    title: "Business impact stays visible",
    description:
      "I connect technical choices back to the user journey, release quality, and the outcomes the product team is chasing.",
  },
] as const;

export const availability = {
  status: "Immediate joiner in 15 days",
  lookingFor: "Mobile / App Developer roles",
  employment: "Contractual or permanent",
  workModes: "Full-time, part-time, remote, or onsite",
  openTo: "Mumbai, Bengaluru, Pune, Chennai, Hyderabad, and remote teams",
  productFootprint: [
    "Axis Neo",
    "ILTakecare",
    "Ripples",
    "ImmunOmate",
    "Gally Banking",
    "Moolaah",
  ],
} as const;

export const education = {
  degree: "B.Sc. in Computer Science and Technology",
  school: "Nagindas Khamdwal College of Arts and Commerce, Mumbai",
  period: "2018 - 2021",
} as const;
