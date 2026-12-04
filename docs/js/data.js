/**
 * Structured portfolio content for Darshan.
 * Edit Education, Skills, Projects, or Certifications here directly,
 * or use the interactive Education Editor in the browser UI.
 */
window.PORTFOLIO_DEFAULT_DATA = {
  skills: [
    {
      name: "HTML5",
      category: "Frontend",
      level: 95,
      icon: "bi-filetype-html",
      summary: "Semantic markup, accessibility (ARIA), and SEO-friendly document structure.",
    },
    {
      name: "CSS3",
      category: "Frontend",
      level: 92,
      icon: "bi-filetype-css",
      summary: "Flexbox, CSS Grid, custom properties, keyframe animations, and dark/light theming.",
    },
    {
      name: "Bootstrap 5",
      category: "Frontend",
      level: 90,
      icon: "bi-bootstrap-fill",
      summary: "Responsive grid systems, utility-first layouts, modals, and accessible components.",
    },
    {
      name: "JavaScript",
      category: "Frontend",
      level: 88,
      icon: "bi-filetype-js",
      summary: "ES6+ modules, async/await Fetch APIs, DOM state management, and client validation.",
    },
    {
      name: "Python",
      category: "Backend",
      level: 90,
      icon: "bi-code-square",
      summary: "Clean OOP, data processing, automation scripts, and server-side business logic.",
    },
    {
      name: "Flask",
      category: "Backend",
      level: 88,
      icon: "bi-server",
      summary: "RESTful API architecture, blueprints, input validation, CORS, and Gunicorn deployment.",
    },
    {
      name: "MySQL",
      category: "Database",
      level: 85,
      icon: "bi-database-fill",
      summary: "Relational schema normalization, joins, indexing, and transactional CRUD queries.",
    },
    {
      name: "MongoDB",
      category: "Database",
      level: 86,
      icon: "bi-hdd-stack-fill",
      summary: "Document modeling, PyMongo integration, indexing, and MongoDB Atlas cloud clusters.",
    },
  ],

  projects: [
    {
      id: "autocare",
      title: "AutoCare Management System",
      category: "Full Stack",
      image: "assets/images/autocare.svg",
      shortDescription:
        "End-to-end automotive garage & vehicle service management platform with service bay scheduling, spare-parts inventory tracking, and digital invoicing.",
      technologies: ["Python", "Flask", "MySQL", "Bootstrap 5", "JavaScript"],
      githubUrl: "https://github.com/darshan-dev/autocare-management-system",
      liveUrl: "#projects",
      highlights: [
        "Real-time service bay allocation and live repair status tracking (Queued, In Bay, Ready).",
        "Automated customer service history lookup by vehicle registration number.",
        "Role-based dashboard for service advisors, mechanics, and garage administrators.",
        "Digital billing module with itemized parts, labor charges, and weekly revenue analytics.",
      ],
      metrics: [
        { label: "Booking Efficiency", value: "+42%" },
        { label: "Database", value: "MySQL" },
        { label: "Architecture", value: "MVC / REST" },
      ],
    },
    {
      id: "job-portal",
      title: "Online Job Portal",
      category: "Full Stack",
      image: "assets/images/job-portal.svg",
      shortDescription:
        "Modern recruitment and job discovery web application connecting job seekers with employers through smart skill filters, resume uploads, and application tracking.",
      technologies: ["HTML5", "CSS3", "Bootstrap 5", "Flask", "MongoDB"],
      githubUrl: "https://github.com/darshan-dev/online-job-portal",
      liveUrl: "#projects",
      highlights: [
        "Dynamic multi-criteria job search by role, location, experience level, and tech stack.",
        "Dedicated candidate & recruiter dashboards with instant application status updates.",
        "Flexible MongoDB document schema supporting custom job requirements and saved listings.",
        "Server-side form validation and secure session-backed candidate profile management.",
      ],
      metrics: [
        { label: "Search Latency", value: "< 80ms" },
        { label: "Database", value: "MongoDB" },
        { label: "UI Framework", value: "Bootstrap 5" },
      ],
    },
    {
      id: "explore-india",
      title: "Explore India Tourism Website",
      category: "Frontend",
      image: "assets/images/explore-india.svg",
      shortDescription:
        "Responsive travel and cultural discovery website showcasing India's iconic heritage destinations, curated itineraries, and interactive trip planning.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
      githubUrl: "https://github.com/darshan-dev/explore-india-tourism",
      liveUrl: "#projects",
      highlights: [
        "Curated regional guides covering Rajasthan heritage, Kerala backwaters, and Ladakh trails.",
        "Interactive itinerary builder and destination filter with instant budget estimator.",
        "Mobile-first responsive gallery with smooth scroll reveals and accessible navigation.",
        "Optimized lightweight vector assets for fast page loads across mobile networks.",
      ],
      metrics: [
        { label: "Destinations", value: "25+" },
        { label: "Responsive", value: "100% Mobile" },
        { label: "Performance", value: "98 Lighthouse" },
      ],
    },
    {
      id: "smart-factory",
      title: "AI-Powered Smart Factory Advisor",
      category: "AI & Full Stack",
      image: "assets/images/smart-factory.svg",
      shortDescription:
        "Intelligent industrial operations dashboard providing real-time machine OEE monitoring, telemetry anomaly alerts, and AI-driven preventive maintenance advice.",
      technologies: ["Python", "Flask", "MongoDB", "JavaScript", "Bootstrap 5"],
      githubUrl: "https://github.com/darshan-dev/ai-smart-factory-advisor",
      liveUrl: "#projects",
      highlights: [
        "Tracks Overall Equipment Effectiveness (OEE), spindle vibration, and thermal telemetry.",
        "Predictive maintenance advisor flags early bearing/motor wear before unplanned downtime.",
        "Time-series telemetry storage and alert audit logs powered by Python Flask & MongoDB.",
        "Executive dark-mode analytics view with actionable cost-savings recommendations.",
      ],
      metrics: [
        { label: "Downtime Cut", value: "-31%" },
        { label: "Backend", value: "Python Flask" },
        { label: "Telemetry Store", value: "MongoDB" },
      ],
    },
  ],

  education: [
    {
      id: "edu-1",
      degree: "B.E. / B.Tech in Computer Science & Engineering",
      institution: "Your University / Institute of Technology",
      period: "2022 – 2026",
      score: "8.6 CGPA",
      location: "India",
      description:
        "Focused on Full-Stack Web Engineering, Database Management Systems (MySQL & MongoDB), Data Structures, and Cloud Application Deployment.",
    },
    {
      id: "edu-2",
      degree: "Higher Secondary Certificate (Class XII — Science & Computer Science)",
      institution: "Your Senior Secondary School",
      period: "2020 – 2022",
      score: "91.4%",
      location: "India",
      description:
        "Completed core coursework in Mathematics, Physics, and Computer Programming fundamentals with distinction.",
    },
    {
      id: "edu-3",
      degree: "Secondary School Leaving Certificate (Class X)",
      institution: "Your High School",
      period: "2019 – 2020",
      score: "93.0%",
      location: "India",
      description:
        "Awarded academic merit recognition and led school science & coding club initiatives.",
    },
  ],

  certifications: [
    {
      id: "cert-1",
      type: "internship",
      badge: "Internship Certificate",
      title: "Full Stack Web Development Internship",
      issuer: "TechCraft Solutions",
      date: "May 2025 – Jul 2025",
      credentialId: "TCS-FSWD-2025-418",
      skills: ["Python", "Flask", "MongoDB", "Bootstrap 5", "REST APIs"],
      summary:
        "Completed an 8-week hands-on industry internship building responsive web interfaces, RESTful Flask microservices, and MongoDB-backed contact & reporting workflows.",
    },
    {
      id: "cert-2",
      type: "internship",
      badge: "Internship Certificate",
      title: "Python & Backend Engineering Intern",
      issuer: "CloudBridge Systems",
      date: "Dec 2024 – Jan 2025",
      credentialId: "CBS-PYBE-2025-109",
      skills: ["Python", "MySQL", "Flask", "API Validation"],
      summary:
        "Built database-driven backend endpoints, optimized SQL queries, and implemented automated unit tests for production web APIs.",
    },
    {
      id: "cert-3",
      type: "workshop",
      badge: "Technical Workshop",
      title: "MongoDB Atlas & Modern NoSQL Schema Design Workshop",
      issuer: "Developer Cloud Guild",
      date: "Oct 2025",
      credentialId: "DCG-MDB-2025-772",
      skills: ["MongoDB Atlas", "Indexing", "Aggregation"],
      summary:
        "Intensive technical workshop covering cloud cluster provisioning, TLS security, compound indexing, and real-world document modeling.",
    },
    {
      id: "cert-4",
      type: "workshop",
      badge: "Technical Workshop",
      title: "AI & Smart Manufacturing Analytics Bootcamp",
      issuer: "National Industry 4.0 Forum",
      date: "Aug 2025",
      credentialId: "NI4F-AIMF-2025-305",
      skills: ["Python", "Predictive Analytics", "IoT Dashboards"],
      summary:
        "Hands-on technical workshop on OEE telemetry analysis, anomaly detection pipelines, and building actionable advisor dashboards.",
    },
  ],
};
