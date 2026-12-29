// ============================================================
// SARBJEET SINGH — Portfolio Configuration
// ============================================================

export const portfolioData = {
  profile: {
    firstName: "Sarbjeet",
    lastName: "Singh",
    fullName: "Sarbjeet Singh",
    greeting: "Hi, Sarbjeet Singh Here",
    role: "Lead Frontend Engineer | Senior Full Stack Developer",
    location: "India",
    locationShort: "India",
    timezone: "Asia/Kolkata",
    availability: "Senior Frontend Manager @ Artificio",
    email: "sarbjeet6706@gmail.com",
    linkedin: "https://www.linkedin.com/in/sarbjeet6706/",
    linkedinLabel: "linkedin.com/in/sarbjeet6706",
    yearsLabel: "2011 → Present",
    languages: "English",
    portraitSrc: "./assets/sarbjeet.png",
    heroHeadline: [
      { text: "A ", muted: false },
      { text: "lead frontend engineer", muted: true },
      { text: " building web apps from interface to API.", muted: false },
    ],
    heroBio:
      "Full stack engineer and frontend technical leader with 12+ years of experience building scalable web applications and guiding the teams behind them—delivering React.js, TypeScript, and Node.js products including SAP integrations, AI chatbots, and production healthcare platforms.",
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sarbjeet6706/", external: true },
      { label: "Email", href: "mailto:sarbjeet6706@gmail.com", external: false },
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  ],

  heroHighlights: [
    {
      title: "Artificio.ai",
      subtitle: "May 2023 – Present",
      summary:
        "Delivering SAP integration, AI chatbot plugins & full-stack features for an AI document platform.",
      variant: "light",
      initials: "AI",
      avatarColor: "#141518",
    },
    {
      title: "Kulcare",
      subtitle: "Healthcare Architecture",
      summary:
        "Architected the production React & Redux frontend from the very first line of code.",
      variant: "yellow",
      initials: "KC",
      avatarColor: "#3B6BE8",
    },
  ],

  stats: [
    {
      value: 12,
      suffix: "+",
      label: "Years of full stack & frontend experience",
      animate: true,
    },
    {
      value: 5,
      suffix: "",
      label: "Developers led across Artificio & Addvalsolutions",
      animate: true,
    },
    {
      value: 2011,
      suffix: "",
      label: "Shipping production web apps since 2011",
      animate: false,
    },
  ],

  about: {
    headline: [
      { text: "Combining hands-on full stack craft with ", muted: true },
      { text: "steady mentoring and clear technical direction", muted: false },
      { text: " to meet every deadline.", muted: true },
    ],
    paragraphs: [
      "I build end-to-end features across interface, API, and data layers using React.js, TypeScript, and Node.js. At Artificio, I lead frontend engineering while delivering SAP integrations, AI chatbot integrations, and an embeddable AI chatbot plugin.",
      "Previously over ten years at Addvalsolutions, I stepped into frontend technical leadership for nearly all projects—architecting Kulcare's React and Redux frontend from scratch, owning project setup, build configuration, state management, and third-party integrations.",
    ],
    ctaLabel: "Get In Touch",
  },

  skillFocus: [
    {
      id: "frontend",
      name: "Frontend & UI",
      percent: 42,
      color: "#B7F031",
      badgeText: "</>",
      description:
        "React.js, Redux, TypeScript, JavaScript, Next.js, Vue.js, HTML5, CSS3, SCSS, SASS & Tailwind CSS.",
    },
    {
      id: "backend",
      name: "Backend & APIs",
      percent: 26,
      color: "#F6EB2E",
      badgeText: "API",
      description:
        "Node.js, REST APIs, API Integration, MongoDB, PostgreSQL, MySQL & RabbitMQ workflows.",
    },
    {
      id: "architecture",
      name: "Architecture",
      percent: 20,
      color: "#F7B733",
      badgeText: "AR",
      description:
        "Component Architecture, State Management, Build Config, Plugin & Third-party Integrations, Perf & Accessibility.",
    },
    {
      id: "leadership",
      name: "Tools & Lead",
      percent: 12,
      color: "#EE7832",
      badgeText: "LD",
      description:
        "Git, Webpack, Vite, AWS, Amazon S3, Agile, Technical Direction & Engineering Mentorship.",
    },
  ],

  skillsSection: {
    headline: [
      { text: "Full stack depth built for ", muted: true },
      { text: "production architecture and delivery", muted: false },
      { text: " at every layer.", muted: true },
    ],
    aside:
      "Every skill category listed below comes directly from shipping, architecting, and leading production web platforms.",
    tabs: [
      {
        id: "frontend",
        title: "Frontend Engineering",
        short:
          "Modern React, Redux, TypeScript, Next.js, and Vue.js interfaces engineered for responsiveness and accessibility.",
        badge: "Frontend",
        badgeTone: "yellow",
        meta: "11 core technologies",
        description:
          "Owning everything from pixel-accurate layouts and responsive UI/UX to scalable component architectures, complex state management, and cross-browser accessibility.",
        items: [
          "React.js & Redux",
          "TypeScript & JavaScript",
          "Next.js & Vue.js",
          "HTML5 & CSS3",
          "SCSS & SASS",
          "Tailwind CSS",
        ],
      },
      {
        id: "backend",
        title: "Backend & Integrations",
        short:
          "Node.js services, REST APIs, enterprise SAP data bridges, databases, and message queues.",
        badge: "Backend",
        badgeTone: "dark",
        meta: "7 core technologies",
        description:
          "Building reliable backend services and third-party API integrations—connecting web platforms cleanly to enterprise systems like SAP and AI services.",
        items: [
          "Node.js Services",
          "REST APIs",
          "API & SAP Integration",
          "MongoDB",
          "PostgreSQL & MySQL",
          "RabbitMQ",
        ],
      },
      {
        id: "architecture",
        title: "Architecture & Leadership",
        short:
          "Project setup, build tooling, performance tuning, AWS deployment, and guiding frontend teams.",
        badge: "Lead",
        badgeTone: "gradient",
        meta: "Architecture · Tools · Mentoring",
        description:
          "Setting clear technical foundations from the first line of code—establishing component standards, build pipelines, and steady engineering mentorship across delivery sprints.",
        items: [
          "Frontend & Component Architecture",
          "Build Config (Webpack, Vite)",
          "State & Plugin Integration",
          "Performance & Accessibility",
          "Git, AWS, Amazon S3 & Agile",
          "Mentorship & Project Delivery",
        ],
      },
    ],
  },

  companies: {
    count: "3",
    label: "companies over 12+ years",
    meta: "B.E. · Information Technology",
    list: [
      {
        name: "Artificio",
        role: "Senior Frontend Manager",
        period: "May 2023 – Present",
        location: "India",
        style: "spark",
      },
      {
        name: "Addvalsolutions",
        role: "Lead – Front End Engineer",
        period: "May 2013 – May 2023",
        location: "Chandigarh, India",
        style: "grid",
      },
      {
        name: "Threebrackets",
        role: "Web Designer & Developer",
        period: "Jul 2011 – Apr 2013",
        location: "India",
        style: "wave",
      },
    ],
  },

  experience: {
    headline: [
      { text: "Career journey across ", muted: true },
      { text: "leadership, architecture & delivery", muted: false },
      { text: " since 2011.", muted: true },
    ],
    aside:
      "Hands-on engineering roles progressing from web design & ASP.NET development to leading frontend teams and full stack platforms.",
    roles: [
      {
        title: "Senior Frontend Manager / Full Stack Developer",
        company: "Artificio",
        location: "India",
        period: "May 2023 – Present",
        current: true,
        highlights: [
          "Lead frontend engineering while staying hands-on across the full stack, building product features end to end with React.js, TypeScript and Node.js.",
          "Develop Node.js backend services and REST APIs that power web application features and third-party integrations.",
          "Built a full-stack application that integrates with SAP, connecting the platform to enterprise back-office data.",
          "Created AI chatbot integrations and an embeddable AI chatbot plugin that can be added to any platform.",
          "Deliver complex features across frontend and backend for an AI-based document processing platform.",
          "Mentor developers, guide frontend and full stack technical decisions and support engineering quality across the team.",
        ],
      },
      {
        title: "Lead – Front End Engineer",
        company: "Addvalsolutions Pvt. Ltd.",
        location: "Chandigarh, India",
        period: "May 2013 – May 2023",
        current: false,
        highlights: [
          "Led frontend engineering across multiple web applications over ten years, taking technical leadership responsibility for nearly all projects after the first five.",
          "Architected and built Kulcare's React and Redux frontend from scratch, owning project initialization, application architecture, build configuration, state management, plugin selection and third-party integrations.",
          "Defined component organization and API integration approaches for Kulcare, giving the team a consistent structure to build on.",
          "Developed responsive web applications using React.js, Redux, Vue.js, JavaScript, HTML and CSS.",
          "Guided developers on technical implementation and supported on-time project delivery.",
          "Contributed backend functionality and application workflows using Node.js.",
        ],
      },
      {
        title: "Web Designer & Developer",
        company: "Threebrackets",
        location: "India",
        period: "Jul 2011 – Apr 2013",
        current: false,
        highlights: [
          "Designed and developed websites using HTML, CSS and JavaScript.",
          "Built dynamic, database-driven applications using ASP.NET and C#.",
        ],
      },
    ],
  },

  credentials: {
    headline: [
      { text: "Education, ", muted: false },
      { text: "key achievements & direct contact", muted: true },
      { text: ".", muted: false },
    ],
    aside:
      "Academic foundation in Information Technology paired with 12+ years of practical delivery and team leadership.",
    education: {
      badge: "Education & Achievements",
      degree: "Bachelor of Engineering, Information Technology",
      institution: "Engineering Degree",
      years: "2006 – 2010",
      language: "English",
      achievements: [
        "Led a team of approximately 5 developers across Addvalsolutions and Artificio.",
        "Led 5 projects across two companies and met delivery deadlines.",
        "Took on frontend technical leadership for nearly all projects at Addvalsolutions after about five years.",
        "Architected a production healthcare frontend (Kulcare) in React and Redux from the first line of code.",
      ],
    },
    contactCard: {
      badge: "Direct Contact",
      title: "Available for senior leadership & full stack roles",
      description:
        "Reach out directly via LinkedIn or email to discuss engineering leadership, frontend architecture, or full stack product work.",
      details: [
        { label: "Location", value: "India" },
        { label: "Email", value: "sarbjeet6706@gmail.com", href: "mailto:sarbjeet6706@gmail.com" },
        {
          label: "LinkedIn",
          value: "in/sarbjeet6706",
          href: "https://www.linkedin.com/in/sarbjeet6706/",
          external: true,
        },
        { label: "Languages", value: "English" },
      ],
    },
  },

  footer: {
    headline: [
      { text: "Ready to build something ", muted: true },
      { text: "resilient and scalable together?", muted: false },
    ],
    note: "Senior Frontend Manager / Full Stack Developer based in India. Let’s connect on your next product or engineering challenge.",
    copyright: "© 2026 Sarbjeet Singh. All rights reserved.",
  },
};
