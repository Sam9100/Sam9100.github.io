/**
 * Single Source of Truth for Muhammad Haitsam Izzuddin Azman (SmZ) Portfolio.
 * Synced with uploaded CV Sam.pdf. Edit this file to update profile copy, links,
 * experience, organizations, projects, skills, or authored books.
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "SmZ // Muhammad Haitsam Izzuddin Azman — Backend & AI Software Engineer",
    description:
      "Portfolio and interactive CV of Muhammad Haitsam Izzuddin Azman (SmZ), Informatics student at ULBI Bandung focused on Backend Engineering, AI Engineering, Go (Golang), Google Cloud Platform, Gemini API, MongoDB, QA automation with Katalon Studio, and two published Go books.",
    version: "v1.1.0",
    updated: "2026-12",
    apiEndpoint: "GET /api/v1/profile",
    // Public Cloudflare Worker proxy URL (safe to commit — Gemini API key stays as a Worker Secret).
    aiEndpoint: "https://smz-portfolio-ai.kisame-ichiro.workers.dev",
  },

  profile: {
    fullName: "Muhammad Haitsam Izzuddin Azman",
    handle: "SmZ",
    role: "Backend & AI Software Engineer · Informatics Student",
    location: "Bandung, West Java, Indonesia",
    status: "Open for Backend / AI / Cloud / Full-Stack Opportunities",
    statusAvailable: true,
    pitch:
      "Informatics student at Universitas Logistik dan Bisnis Internasional (ULBI) with a 3.78 GPA focused on Backend Engineering and AI Engineering, and published author of two Go programming books. Experienced in building gamified WebAR LMS modules at Anak Ceria Foundation, production-ready AI systems partnered with PT Pos Indonesia, cloud automation on Google Cloud Platform, and international student leadership as Chairman of PPI Bartin in Turkey.",
    education: {
      degree: "Sarjana Terapan (D4 / S1) Teknik Informatika",
      institution: "Universitas Logistik dan Bisnis Internasional (ULBI)",
      period: "2023 - Present",
      semester: "Through Semester 6",
      gpa: "3.78 / 4.00",
      location: "Bandung, Indonesia",
      coursework: [
        "Artificial Intelligence",
        "Data Mining",
        "Software Quality",
        "Data Structures",
        "API Design & Architecture",
        "Object-Oriented Programming",
        "Databases",
        "Web & Mobile App Development",
      ],
    },
    links: {
      githubUrl: "https://github.com/Sam9100",
      email: "mhaitsamia@gmail.com",
      phone: "+62 81776374595",
      linkedinUrl: "https://www.linkedin.com/in/muhammad-haitsam-izzuddin-azman-60165a2a7/",
      cvUrl: "assets/docs/CV%20Sam.pdf",
      cvDownloadName: "CV-Muhammad-Haitsam-Izzuddin-Azman.pdf",
    },
  },

  metrics: [
    {
      key: "ACADEMIC_GPA",
      value: "3.78 / 4.00",
      sub: "ULBI Teknik Informatika · 2023 - Present",
      accent: "emerald",
    },
    {
      key: "CORE_FOCUS",
      value: "Backend & AI",
      sub: "Go · GCP · Gemini API · MongoDB",
      accent: "cyan",
    },
    {
      key: "AUTHORED_BOOKS",
      value: "2 Published Books",
      sub: "ISBN & QRCBN · Go Engineering Guides",
      accent: "emerald",
    },
    {
      key: "QA_&_LEADERSHIP",
      value: "SDLC · QA · Lead",
      sub: "Katalon Studio · UAT · PPI Bartin",
      accent: "cyan",
    },
  ],

  experience: [
    {
      id: "exp-acf",
      role: "Full Stack Web Developer Intern (Program Internship 1)",
      organization: "Anak Ceria Foundation",
      period: "21 Sep 2026 - 20 Jan 2027",
      location: "Bandung, Indonesia",
      type: "Internship",
      summary:
        "Built gamification modules, interactive browser-based WebAR learning experiences, and cross-device performance benchmarking for equivalency education at PKBM Sekolah Daya Setara.",
      tags: ["LMS", "Gamification", "MindAR.js", "@google/model-viewer", "WebAR", "Benchmarking"],
      highlights: [
        "Designed and implemented a Reward-Risk-Pace gamification module (XP, levels, and badges) on a web-based LMS for equivalency education at PKBM Sekolah Daya Setara.",
        "Developed and integrated interactive browser-based WebAR features using MindAR.js and @google/model-viewer to support visual learning.",
        "Authored semi-automated test scripts and conducted experimental cross-device benchmarking of WebAR tracking and rendering metrics for stability, performance, and compatibility.",
      ],
    },
    {
      id: "exp-pt-pos",
      role: "Backend, Cloud & AI Engineer",
      organization: "PT Pos Indonesia (Industry Partnership)",
      period: "November 2025 - January 2026",
      location: "Bandung, Indonesia",
      type: "Industry Partnership",
      summary:
        "Architected and deployed an internal and external production AI system using Go, Gemini API, MongoDB, and cloud-native Google Cloud Platform services.",
      tags: ["Go (Golang)", "Gemini API", "MongoDB", "Google Cloud Platform (GCP)", "RESTful API"],
      highlights: [
        "Designed and developed a production-ready backend architecture using Go (Golang).",
        "Integrated the Gemini API to power AI features for internal company workflows and external customer services.",
        "Managed and optimized large-scale non-relational data storage using MongoDB.",
        "Deployed and configured cloud-native application infrastructure on Google Cloud Platform (GCP).",
      ],
    },
    {
      id: "org-himatif",
      role: "Academic Division Member",
      organization: "Himpunan Mahasiswa Teknik Informatika (HIMATIF) - ULBI",
      period: "2025 - 2026",
      location: "Bandung, Indonesia",
      type: "Organization",
      summary:
        "Supported student academic growth through technical mentoring, curriculum guidance, and hands-on debugging for major practicum projects.",
      tags: ["Mentoring", "System Architecture", "Debugging", "Informatics"],
      highlights: [
        "Served as academic and technical mentor guiding new members and junior students through the Informatics curriculum.",
        "Assisted and debugged technical solutions (coding and system architecture) for junior students building major practicum projects.",
      ],
    },
    {
      id: "org-ppi-bartin",
      role: "Chairman (Ketua)",
      organization: "Persatuan Pelajar Indonesia (PPI) Bartin - Turkey",
      period: "2020 - 2021",
      location: "Bartin, Turkey",
      type: "Organization",
      summary:
        "Led an international Indonesian student association, overseeing annual programs and external diplomatic and partner relations.",
      tags: ["Leadership", "Stakeholder Management", "International Org"],
      highlights: [
        "Led an international student organization, coordinated annual work programs, and served as primary liaison with the Indonesian Embassy and external partners.",
      ],
    },
  ],

  projectCategories: ["All", "Backend & Cloud", "AI & ML", "Web & Mobile", "QA & PM"],

  projects: [
    {
      id: "pt-pos-ai",
      name: "Internal & External AI System",
      badge: "PT Pos Indonesia Partnership",
      role: "Backend, Cloud Engineer, AI Engineer",
      categories: ["Backend & Cloud", "AI & ML"],
      year: "November 2025 - January 2026",
      shortDescription:
        "Production-ready Go backend integrating Gemini API, optimized MongoDB storage, and cloud-native GCP deployment for internal enterprise and external services.",
      problem:
        "Enterprise operations and external customer channels needed reliable, scalable AI capabilities capable of running smoothly inside cloud-native infrastructure.",
      solution:
        "Architected a production-ready Go (Golang) backend integrated with the Gemini API for both internal and external workflows, backed by optimized MongoDB non-relational storage and deployed on Google Cloud Platform (GCP).",
      techStack: ["Go (Golang)", "Gemini API", "MongoDB", "Google Cloud Platform (GCP)", "RESTful API"],
      architecture: {
        protocol: "HTTPS API -> Go Backend (GCP) -> Gemini API + MongoDB",
        nodes: [
          {
            id: "client",
            title: "Internal & External",
            sub: "Enterprise & Public Users",
            layer: "client",
          },
          {
            id: "api",
            title: "Go Backend (GCP)",
            sub: "Production API Services",
            layer: "backend",
          },
          {
            id: "ai",
            title: "Gemini API",
            sub: "LLM Reasoning Layer",
            layer: "service",
          },
          {
            id: "db",
            title: "MongoDB",
            sub: "Optimized NoSQL Store",
            layer: "data",
          },
        ],
        highlights: [
          "Production-ready Go service architecture handles both internal company tools and external service endpoints.",
          "Gemini API powers intelligent automation across enterprise workflows.",
          "Cloud-native deployment on GCP paired with tuned MongoDB document storage.",
        ],
      },
    },
    {
      id: "geofencing-sma-attendance",
      name: "Geofencing High School Attendance System",
      badge: "Academic Project",
      role: "Backend & Cloud Developer",
      categories: ["Backend & Cloud"],
      year: "Academic Project",
      shortDescription:
        "Automated high school attendance system using a WhatsApp Bot interface, Longitude/Latitude geofencing validation, time-window limits, and real-time GCP services.",
      problem:
        "High school attendance tracking needed automation with strict location and time verification to prevent off-site or late submissions.",
      solution:
        "Built a WhatsApp Bot attendance automation flow connected to a GCP-hosted Go backend validating precise Longitude/Latitude coordinates and active attendance time windows in real time.",
      techStack: ["Go (Golang)", "WhatsApp Bot", "Geofencing", "Google Cloud Platform (GCP)"],
      architecture: {
        protocol: "WhatsApp Bot -> GCP Backend (Geofence + Time Check) -> Storage",
        nodes: [
          {
            id: "client",
            title: "WhatsApp Bot",
            sub: "Student Check-In Interface",
            layer: "client",
          },
          {
            id: "api",
            title: "Go Validator (GCP)",
            sub: "Lat/Lng & Time Rules",
            layer: "backend",
          },
          {
            id: "db",
            title: "Attendance Store",
            sub: "Real-Time Verified Logs",
            layer: "data",
          },
        ],
        highlights: [
          "WhatsApp Bot removes friction by turning check-in into a familiar messaging flow.",
          "Precision Longitude/Latitude geofencing paired with strict access time windows.",
          "Deployed on Google Cloud Platform (GCP) for responsive real-time processing.",
        ],
      },
    },
    {
      id: "web-pdf-merger",
      name: "Web PDF Merger & Document Tool",
      badge: "Academic Project",
      role: "Full Stack Developer",
      categories: ["Backend & Cloud", "Web & Mobile"],
      year: "Academic Project",
      shortDescription:
        "Full-stack web application for PDF compilation and merging with an optimized document-processing engine supporting stable unlimited merges.",
      problem:
        "Standard browser PDF utilities often fail or cap file counts when users attempt to compile large batches of documents into one output.",
      solution:
        "Designed and built a web-based PDF compilation application featuring a performance-optimized document engine tuned to execute unlimited PDF merges stably.",
      techStack: ["Go (Golang)", "HTML5", "CSS3", "JavaScript", "PDF Engine"],
      architecture: {
        protocol: "Multipart Upload -> Optimized PDF Merge Engine -> Merged PDF",
        nodes: [
          {
            id: "client",
            title: "Web Interface",
            sub: "Multi-File PDF Upload",
            layer: "client",
          },
          {
            id: "api",
            title: "PDF Merge Engine",
            sub: "Streamlined Compilation",
            layer: "backend",
          },
          {
            id: "data",
            title: "Output Stream",
            sub: "Unlimited Stable Merge",
            layer: "data",
          },
        ],
        highlights: [
          "Purpose-built document processing pipeline avoids arbitrary merge count limits.",
          "Optimized memory and processing flow keeps multi-document compilation stable.",
          "Simple full-stack web UX streamlines compilation and download.",
        ],
      },
    },
    {
      id: "political-sentiment-analysis",
      name: "Political Sentiment Analysis",
      badge: "Academic Project",
      role: "Machine Learning Developer",
      categories: ["AI & ML"],
      year: "Academic Project",
      shortDescription:
        "Python Logistic Regression classifier analyzing public political statements across positive, negative, and neutral sentiment classes.",
      problem:
        "Unstructured public political statements contain noisy text that makes manual tracking of emotional trends and public perception slow and inconsistent.",
      solution:
        "Built a Python NLP preprocessing pipeline to extract, clean, and normalize unstructured text, trained a Logistic Regression classifier, and evaluated precision across positive, negative, and neutral sentiments.",
      techStack: ["Python", "Logistic Regression", "NLP Preprocessing", "Data Mining"],
      architecture: {
        protocol: "Raw Text -> Python Cleaning Pipeline -> Logistic Regression -> Metrics",
        nodes: [
          {
            id: "client",
            title: "Raw Text Dataset",
            sub: "Public Political Statements",
            layer: "client",
          },
          {
            id: "api",
            title: "Text Preprocessing",
            sub: "Extract & Clean (Python)",
            layer: "backend",
          },
          {
            id: "ai",
            title: "Logistic Regression",
            sub: "Pos / Neg / Neutral Model",
            layer: "service",
          },
          {
            id: "data",
            title: "Evaluation Report",
            sub: "Accuracy & Precision",
            layer: "data",
          },
        ],
        highlights: [
          "Structured text extraction and cleaning remove noise before feature modeling.",
          "Logistic Regression classifies statements into positive, negative, and neutral categories.",
          "Strict accuracy evaluation validates high precision for sentiment trend tracking.",
        ],
      },
    },
    {
      id: "sdlc-simulation-qa",
      name: "SDLC Simulation & Automated QA",
      badge: "Academic Project",
      role: "Project Manager & QA Tester",
      categories: ["QA & PM"],
      year: "Academic Project",
      shortDescription:
        "End-to-end SDLC simulation combining project management, workflow governance, and comprehensive automated testing via Katalon Studio.",
      problem:
        "Software projects risk missed deadlines and post-deployment regressions when task workflows, user requirements, and regression checks are loosely enforced.",
      solution:
        "Led scope, scheduling, and team coordination across the full SDLC while building comprehensive automated test suites in Katalon Studio to verify requirements and bug-free deployment.",
      techStack: ["SDLC", "Katalon Studio", "Quality Assurance", "UAT", "Workflow Management"],
      architecture: {
        protocol: "Requirements -> Task Workflow -> Katalon Automated Tests -> Release Gate",
        nodes: [
          {
            id: "client",
            title: "User Requirements",
            sub: "Scope & Acceptance Criteria",
            layer: "client",
          },
          {
            id: "api",
            title: "SDLC Management",
            sub: "Timelines & Task Workflow",
            layer: "backend",
          },
          {
            id: "ai",
            title: "Katalon Studio",
            sub: "Automated QA Suites",
            layer: "service",
          },
          {
            id: "data",
            title: "Release Quality",
            sub: "Bug-Free Deployment Gate",
            layer: "data",
          },
        ],
        highlights: [
          "Managed project scope, schedules, and cross-team coordination end to end.",
          "Automated test execution with Katalon Studio strengthened software reliability.",
          "Strict requirement verification maintained consistent quality standards.",
        ],
      },
    },
  ],

  techStack: [
    {
      id: "ai-ml-data",
      group: "AI, ML & Data",
      summary: "LLM integration, text classification, and data mining workflows.",
      items: ["LLM Integration", "Sentiment Analysis", "Data Mining", "Logistic Regression"],
    },
    {
      id: "languages",
      group: "Programming Languages",
      summary: "Backend systems, scripting, mobile, and general-purpose languages.",
      items: ["Go (Golang)", "Python", "Java", "JavaScript", "PHP", "C++", "Dart"],
    },
    {
      id: "frameworks",
      group: "Frameworks & Runtimes",
      summary: "Web backends, modern frontends, and cross-platform mobile apps.",
      items: ["Node.js", "React", "React Native", "Flutter", "Laravel"],
    },
    {
      id: "databases",
      group: "Databases",
      summary: "NoSQL document stores and relational SQL persistence.",
      items: ["MongoDB", "MySQL", "PostgreSQL"],
    },
    {
      id: "tools-cloud-webar",
      group: "Tools, Cloud & WebAR",
      summary: "Cloud infrastructure, auth tokens, media hosting, and browser AR.",
      items: [
        "Google Cloud Platform (GCP)",
        "Gemini API",
        "Git / GitHub",
        "RESTful API",
        "PASETO Token",
        "Cloudinary",
        "MindAR.js",
        "@google/model-viewer",
        "HTML5",
        "CSS3",
      ],
    },
    {
      id: "pm-qa",
      group: "Project Management & QA",
      summary: "Full-cycle delivery governance and automated software verification.",
      items: [
        "SDLC",
        "Quality Assurance",
        "User Acceptance Testing (UAT)",
        "Workflow Management",
        "Bug Reporting",
        "Katalon Studio",
      ],
    },
  ],

  publications: [
    {
      id: "pub-jago-go",
      type: "Book",
      venue: "ISBN: 9786340501995",
      identifier: "ISBN: 9786340501995",
      role: "Author",
      year: "Published Book",
      title: "JAGO GO TANPA PUSING: Panduan Santai Belajar Golang dari Nol Sampai Mahir",
      summary:
        "Practical interactive guide covering Go (Golang) programming fundamentals from beginner basics through advanced concepts.",
    },
    {
      id: "pub-go-web-modern",
      type: "Book",
      venue: "QRCBN: 62-6185-7984-144",
      identifier: "QRCBN: 62-6185-7984-144",
      role: "Author",
      year: "Published Book",
      title:
        "Membangun Aplikasi Web Modern Dengan Go: Otentikasi Paseto, Database Mongodb dan File Hosting Cloudinary",
      summary:
        "In-depth technical book on modern Go web architecture, PASETO token security, MongoDB NoSQL integration, and Cloudinary media hosting.",
    },
  ],
};
