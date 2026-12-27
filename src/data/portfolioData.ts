import {withBase} from '../utils/assetPath';

export type PageRoute =
  | 'overview'
  | 'projects'
  | 'experience'
  | 'notes'
  | 'about'
  | 'contact';

export interface FocusPillar {
  number: string;
  title: string;
  description: string;
  tools: string;
}

export interface TechnicalNote {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  codeSnippet: {
    language: string;
    label: string;
    content: string;
  };
  takeaways: string[];
}

export interface ProjectEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  access: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Full Stack' | 'Frontend' | 'Backend & Security' | 'Data & SQL';
  timeline: string;
  role: string;
  image?: string;
  imageAlt: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  architectureNotes: {
    label: string;
    detail: string;
  }[];
  endpoints?: ProjectEndpoint[];
  modules?: {
    name: string;
    detail: string;
  }[];
  repoUrl: string;
}

export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  image?: string;
  imageAlt?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface PortraitItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  context: string;
  objectClass: string;
  aspectClass: string;
}

export const RESUME_URL = withBase('/assets/aistudio/Nitin__Kumar__Resume_af2b949a.pdf');
export const RESUME_DOWNLOAD_NAME = 'Nitin_Kumar_Resume.pdf';

export const PROFILE = {
  name: 'Nitin Kumar',
  role: 'Full Stack Developer (Java)',
  location: 'Pune, Maharashtra, India',
  email: 'singhnitin46084@gmail.com',
  phone: '+91-7673800898',
  linkedinUrl: 'https://linkedin.com/in/nitin-kumar2805',
  linkedinHandle: 'linkedin.com/in/nitin-kumar2805',
  githubUrl: 'https://github.com/singhnitin46084',
  githubHandle: 'github.com/singhnitin46084',
  heroHeadline: 'Engineering reliable software from database to browser.',
  heroSummary:
    'Full Stack Developer focused on Java, Spring Boot, React.js, and SQL databases. B.Tech graduate from SRM Institute of Science and Technology (CGPA 8.15/10, Top 10 of cohort) with hands-on internship experience shipping modular client-server web applications.',
  aboutLead:
    'I bridge structured Java backend engineering with clean, responsive React interfaces—prioritizing database integrity, predictable APIs, and maintainable architecture.',
  aboutParagraphs: [
    'With a B.Tech in Electronics & Communication Engineering from SRM Institute of Science and Technology, Chennai (2022–2026), I developed strong foundations in Core Java, Object-Oriented Programming, Data Structures & Algorithms, and relational SQL modeling. Ranking in the Top 10 of my cohort and earning recognition as a Project Topper reinforced my habit of writing deliberate, well-tested code.',
    'During my 6-month Java Full Stack Developer Internship at QSpiders in Pune, I delivered two full-stack modules integrating Spring Boot REST services with responsive React.js front ends backed by Oracle SQL and MySQL. Much of my daily work centered on diagnosing application logic bottlenecks, optimizing SQL joins and indexes, and keeping version control clean across Git and GitHub.',
    'Outside project work, I regularly solve Core Java and Data Structures & Algorithms problems on LeetCode and hold three professional certifications—including Oracle PL/SQL Developer Certified Associate. In March 2025, I also helped organize TEXUS 125 Cicatrix Technical Event at SRMIST, coordinating teams and student participants.',
  ],
  heroPortrait: '/src/assets/images/hero_nitin_portrait_1798359437486.jpg',
  aboutPortrait: '/src/assets/images/about_nitin_studio_1798359436919.jpg',
  casualPortrait: '/src/assets/images/profile_nitin_casual_1798359437213.jpg',
};

export const KEY_METRICS = [
  {
    value: '8.15 / 10',
    label: 'B.Tech CGPA',
    sublabel: 'SRMIST · Top 10 of cohort',
  },
  {
    value: '6 Months',
    label: 'Internship Experience',
    sublabel: 'QSpiders · Pune, Maharashtra',
  },
  {
    value: '2 Modules',
    label: 'Full-Stack Applications',
    sublabel: 'Spring Boot, React & SQL',
  },
  {
    value: '3 Credentials',
    label: 'Professional Certifications',
    sublabel: 'Oracle · Cisco · NPTEL',
  },
];

export const MARQUEE_ITEMS = [
  'Java (Core & Advanced)',
  'Spring Boot',
  'Spring Security',
  'React.js',
  'MySQL',
  'Oracle PL/SQL',
  'RESTful APIs',
  'Role-Based Access Control',
  'Data Structures & Algorithms',
  'Schema Optimization',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crm-web-app',
    title: 'Customer Relationship Manager (CRM) Web Application',
    shortTitle: 'Enterprise CRM Platform',
    category: 'Full Stack',
    timeline: 'Jan 2026 – Mar 2026',
    role: 'Full Stack Java Developer',
    image: '/src/assets/images/project_crm_showcase_1798359437923.jpg',
    imageAlt:
      'Dark-mode laptop displaying the Customer Relationship Manager web application dashboard interface',
    summary:
      'Enterprise CRM covering user onboarding, Spring Boot REST integration, normalized MySQL schemas, and Spring Security RBAC authorization.',
    description:
      'Designed and built an enterprise Customer Relationship Manager application focused on reliable record lifecycle management, secure endpoint access, and low-latency SQL retrieval. Every backend endpoint adheres to strict Role-Based Access Control (RBAC) policies enforced via Spring Security.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'Thymeleaf', 'MySQL'],
    highlights: [
      'Developed an enterprise CRM covering user onboarding, back-end API integration, and full database record lifecycle management.',
      'Built 4 RESTful CRUD operations (create, read, update, delete) with multi-criteria search filtering to optimize data retrieval and reduce query latency.',
      'Designed normalized MySQL schemas with indexing and foreign key constraints to enforce referential integrity and efficient joins.',
      'Implemented Spring Security with Role-Based Access Control (RBAC) alongside Hibernate ORM and Thymeleaf server-side rendering.',
    ],
    architectureNotes: [
      {
        label: 'Database Layer',
        detail: 'Normalized relational MySQL tables with foreign key constraints and composite indexes for multi-criteria filtering.',
      },
      {
        label: 'Security Model',
        detail: 'Spring Security filter chain applying role checks across customer record mutations and administrative actions.',
      },
      {
        label: 'API Design',
        detail: 'Modular controller-service-repository layering separating request validation, business rules, and persistence.',
      },
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/api/customers?query=&status=',
        access: 'ADMIN / AGENT',
        summary: 'Multi-criteria filtered listing backed by indexed SQL lookups.',
      },
      {
        method: 'POST',
        path: '/api/customers',
        access: 'ADMIN / AGENT',
        summary: 'Creates a validated customer record with onboarding metadata.',
      },
      {
        method: 'PUT',
        path: '/api/customers/{id}',
        access: 'ADMIN / OWNER',
        summary: 'Updates customer lifecycle stage and contact information.',
      },
      {
        method: 'DELETE',
        path: '/api/customers/{id}',
        access: 'ADMIN ONLY',
        summary: 'Enforces RBAC authorization before removing linked records.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084/Enterprise-CRM-Web-Application',
  },
  {
    id: 'ecommerce-web-app',
    title: 'Responsive E-Commerce Web Application',
    shortTitle: 'Responsive E-Commerce Storefront',
    category: 'Frontend',
    timeline: 'Sep 2026 – Oct 2026',
    role: 'Frontend Engineer',
    image: '/src/assets/images/project_ecommerce_showcase_1798359438703.jpg',
    imageAlt:
      'Dark laptop and smartphone showing the Responsive E-Commerce storefront interface across desktop and mobile viewports',
    summary:
      'Mobile-responsive React.js storefront with real-time product search, category filtering, instant cart calculation, and validated checkout flow.',
    description:
      'Engineered a clean, responsive e-commerce web front end designed to adapt seamlessly across desktop and mobile screens. Emphasizes rapid client-side filtering, instant cart price updates, and reliable form validation before checkout submission.',
    stack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design'],
    highlights: [
      'Built a mobile-responsive web interface with real-time product search, category filtering, and dynamic DOM rendering.',
      'Developed cart and checkout modules featuring instant price calculation and quantity management.',
      'Implemented client-side form validation to ensure clean, complete data submission across checkout steps.',
      'Structured reusable React components with predictable state updates and accessible layout hierarchy.',
    ],
    architectureNotes: [
      {
        label: 'Search & Filtering',
        detail: 'Instant client-side query matching combined with active category filtering without full page reloads.',
      },
      {
        label: 'Cart Calculations',
        detail: 'Derived subtotal, quantity adjustments, and line-item totals computed deterministically from cart state.',
      },
      {
        label: 'Checkout Validation',
        detail: 'Field-level verification covering required fields, contact formats, and clean submission feedback.',
      },
    ],
    modules: [
      {
        name: 'Catalog Grid & Search',
        detail: 'Dynamic product listing responsive from narrow mobile displays up to widescreen desktops.',
      },
      {
        name: 'Category Filter Engine',
        detail: 'Single-click filtering synchronized cleanly with text search input.',
      },
      {
        name: 'Cart & Price Engine',
        detail: 'Instant subtotal updates as items are added, adjusted, or removed.',
      },
      {
        name: 'Validated Checkout Flow',
        detail: 'Client-side validation rules preventing malformed or incomplete order submissions.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084/responsive-ecommerce-platform',
  },
  {
    id: 'qspiders-fullstack-modules',
    title: 'QSpiders Full Stack Engineering Modules',
    shortTitle: 'Client-Server Backend & SQL Modules',
    category: 'Full Stack',
    timeline: 'Jul 2026 – Dec 2026',
    role: 'Java Full Stack Developer Intern',
    image: '/src/assets/images/project_qspiders_api_1798360851583.jpg',
    imageAlt:
      'Dark-mode laptop showing REST API endpoint workbench and JSON payload testing for Spring Boot services',
    summary:
      'Two production-style client-server modules built during a 6-month internship connecting Spring Boot REST APIs, React UIs, Oracle SQL, and MySQL.',
    description:
      'During the 6-month internship at QSpiders (Pune), I built and tuned end-to-end modules across Core Java, Advanced Java, Spring Boot, React.js, Oracle SQL, and MySQL—focusing on debugging Java logic bottlenecks, optimizing complex SQL queries, and maintaining clean modular repositories on GitHub.',
    stack: ['Core & Advanced Java', 'Spring Boot', 'React.js', 'Oracle SQL', 'MySQL', 'Postman'],
    highlights: [
      'Delivered 2 full-stack modules integrating Spring Boot REST backend services with responsive React front ends.',
      'Debugged and resolved performance bottlenecks in Java application logic and SQL queries to improve responsiveness.',
      'Applied clean code standards, exception handling, and modular backend architecture tracked via Git and GitHub.',
      'Verified JSON request and response contracts systematically across HTTP verbs using Postman.',
    ],
    architectureNotes: [
      {
        label: 'Client-Server Flow',
        detail: 'Stateless JSON REST endpoints consuming HTTP requests from modular React front-end views.',
      },
      {
        label: 'Query Tuning',
        detail: 'Reviewed execution behavior, joins, and schema indexing across both Oracle SQL and MySQL.',
      },
      {
        label: 'Version Control',
        detail: 'Disciplined branching, commit hygiene, and code reviews using Git and GitHub.',
      },
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/api/v1/services',
        access: 'AUTHENTICATED',
        summary: 'Lists active backend module entries with filtered query parameters.',
      },
      {
        method: 'POST',
        path: '/api/v1/users',
        access: 'ADMIN / SERVICE',
        summary: 'Validates payload schema and persists new account records.',
      },
      {
        method: 'PUT',
        path: '/api/v1/users/{id}',
        access: 'OWNER / ADMIN',
        summary: 'Updates user profile details while preserving referential integrity.',
      },
      {
        method: 'DELETE',
        path: '/api/v1/config/{id}',
        access: 'ADMIN ONLY',
        summary: 'Removes deprecated configuration rows inside a transaction.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084',
  },
  {
    id: 'oracle-plsql-schema-lab',
    title: 'Oracle PL/SQL Schema & Query Optimization Lab',
    shortTitle: 'Relational Schema & PL/SQL Console',
    category: 'Data & SQL',
    timeline: 'Certified · Oracle Associate',
    role: 'Oracle PL/SQL Developer Certified Associate',
    image: '/src/assets/images/project_oracle_sql_1798360851646.jpg',
    imageAlt:
      'Dark-mode laptop displaying connected ER relational database schema diagrams and Oracle PL/SQL query output',
    summary:
      'Normalized entity-relationship schemas, indexed multi-table joins, and reusable PL/SQL logic built around Oracle PL/SQL Developer Certified Associate fundamentals.',
    description:
      'Focused relational database workbench applying normalization, primary and foreign key constraints, composite B-tree indexing, and structured PL/SQL query routines across Oracle SQL and MySQL environments to keep complex lookups fast and consistent.',
    stack: ['Oracle SQL', 'PL/SQL', 'MySQL', 'Schema Design', 'Joins', 'Indexing'],
    highlights: [
      'Designed normalized ER schemas linking users, orders, products, and payments with strict foreign key constraints.',
      'Authored multi-table INNER/LEFT joins and grouped aggregations tuned with selective composite indexes.',
      'Built exception-safe PL/SQL blocks enforcing clean validation rules directly at the database tier.',
      'Backed by official Oracle PL/SQL Developer Certified Associate credential.',
    ],
    architectureNotes: [
      {
        label: 'Normalization',
        detail: 'Eliminated redundant columns across related entities to prevent update and delete anomalies.',
      },
      {
        label: 'Indexing Strategy',
        detail: 'Ordered equality predicates ahead of range and sort columns for efficient range scans.',
      },
      {
        label: 'Data Integrity',
        detail: 'Enforced NOT NULL, UNIQUE, and foreign key rules natively inside Oracle SQL and MySQL.',
      },
    ],
    modules: [
      {
        name: 'ER Schema Designer',
        detail: 'Connected entity tables modeling one-to-many and many-to-many relationships clearly.',
      },
      {
        name: 'Multi-Join Query Library',
        detail: 'Reusable SELECT templates combining customer, order, and payment records.',
      },
      {
        name: 'PL/SQL Validation Routines',
        detail: 'Structured exception handling blocks safeguarding transactional record changes.',
      },
      {
        name: 'Index Tuning Notes',
        detail: 'Practical comparisons of indexed vs. full-table lookup execution patterns.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084',
  },
  {
    id: 'java-dsa-leetcode-archive',
    title: 'Core Java & DSA Problem-Solving Workspace',
    shortTitle: 'Java Algorithms & Complexity Archive',
    category: 'Backend & Security',
    timeline: 'Ongoing Practice',
    role: 'Java Programmer · NPTEL Certified',
    image: '/src/assets/images/project_dsa_tracker_1798360851396.jpg',
    imageAlt:
      'Dark aluminum laptop showing Java code, binary tree and graph visualizations, and time complexity bars',
    summary:
      'Structured collection of Core Java and Data Structures & Algorithms solutions practiced on LeetCode, emphasizing OOP clarity and time/space complexity.',
    description:
      'A disciplined Java problem-solving repository developed through daily hands-on practice on LeetCode and coursework from NPTEL Java Programming—covering arrays, strings, hashing, recursion, trees, graphs, and clean exception-safe object-oriented design.',
    stack: ['Core Java', 'OOP', 'Data Structures', 'Algorithms', 'Eclipse IDE', 'LeetCode'],
    highlights: [
      'Solved Core Java and Data Structures & Algorithms problems consistently on LeetCode.',
      'Documented optimal time and space complexity trade-offs across brute-force and refined solutions.',
      'Practiced clean OOP encapsulation, interfaces, collections framework usage, and exception handling.',
      'Reinforced through NPTEL Java Programming certification and SRMIST computer science coursework.',
    ],
    architectureNotes: [
      {
        label: 'Core Structures',
        detail: 'Hands-on mastery of HashMaps, stacks, queues, linked lists, binary trees, and graph traversals.',
      },
      {
        label: 'Algorithmic Patterns',
        detail: 'Sliding window, two pointers, binary search, recursion, and dynamic programming approaches.',
      },
      {
        label: 'Code Discipline',
        detail: 'Readable method signatures, boundary-case checks, and modular helper extraction in Core Java.',
      },
    ],
    modules: [
      {
        name: 'Arrays & Hashing',
        detail: 'Linear-time lookup solutions leveraging Java HashMap and HashSet collections.',
      },
      {
        name: 'Trees & Graph Traversal',
        detail: 'Recursive and iterative DFS/BFS implementations for hierarchical data.',
      },
      {
        name: 'Complexity Breakdowns',
        detail: 'Side-by-side O(1), O(log n), O(n), and O(n log n) analysis notes.',
      },
      {
        name: 'OOP Fundamentals',
        detail: 'Clean class hierarchies applying inheritance, polymorphism, and abstraction.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084',
  },
  {
    id: 'texus-event-portal',
    title: 'TEXUS 125 Cicatrix Event Coordination Concept',
    shortTitle: 'Technical Event & Team Portal',
    category: 'Full Stack',
    timeline: 'Mar 2025',
    role: 'Event Organizer · SRMIST',
    image: '/src/assets/images/project_texus_event_1798360852039.jpg',
    imageAlt:
      'Dark laptop and tablet displaying a university technical event schedule and team coordination interface',
    summary:
      'Technical festival workflow concept inspired by organizing TEXUS 125 Cicatrix at SRMIST—covering schedules, participant tracking, and team coordination.',
    description:
      'Modeled after my real experience as an Event Organizer for the TEXUS 125 Cicatrix Technical Event at SRMIST (Mar 2025), where I coordinated teams and student participants. Demonstrates responsive schedule timelines, registration counters, and team role directories across laptop and tablet viewports.',
    stack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design', 'Coordination'],
    highlights: [
      'Grounded in real organizational experience coordinating teams and participants for TEXUS 125 Cicatrix at SRMIST (Mar 2025).',
      'Clean responsive layout uniting event schedules, live slot visibility, and team group cards across desktop and tablet screens.',
      'Highlights organizational planning, clear verbal communication, and collaborative delivery under event deadlines.',
    ],
    architectureNotes: [
      {
        label: 'Event Timeline',
        detail: 'Chronological session blocks designed for rapid scanning by organizers and attendees.',
      },
      {
        label: 'Team Coordination',
        detail: 'Structured role cards mapping organizing groups and responsibilities cleanly.',
      },
      {
        label: 'Cross-Device Layout',
        detail: 'Fluid grid shifting effortlessly from desktop control desks to on-floor tablets.',
      },
    ],
    modules: [
      {
        name: 'Schedule Timeline',
        detail: 'Clear start times, track labels, and workshop descriptions at a glance.',
      },
      {
        name: 'Participant Overview',
        detail: 'Compact summary cards tracking registration counts and event readiness.',
      },
      {
        name: 'Team Directory',
        detail: 'Group-level breakdown covering technical tracks and student coordinators.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084',
  },
  {
    id: 'sql-data-analytics-dashboard',
    title: 'Data Analytics & SQL Reporting Dashboard',
    shortTitle: 'SQL Reporting & Trends Workbench',
    category: 'Data & SQL',
    timeline: 'Certified · Cisco Analytics',
    role: 'Data Analytics Trainee (Cisco)',
    image: '/src/assets/images/project_data_analytics_1798360853281.jpg',
    imageAlt:
      'Dark-mode laptop displaying SQL query trend charts, grouped bar visuals, and tabular query summaries',
    summary:
      'Analytical reporting layout combining structured SQL aggregations, trend visualizations, and latency inspection inspired by Cisco Data Analytics training.',
    description:
      'Combines practical concepts from my Cisco Data Analytics certification with relational SQL query optimization—translating raw query logs and tabular records into readable trend lines, category volume comparisons, and concise summary tables.',
    stack: ['SQL', 'Data Analytics', 'MySQL', 'Oracle SQL', 'Query Optimization', 'Reporting'],
    highlights: [
      'Applied structured data interpretation and aggregation concepts from the Cisco Data Analytics certification.',
      'Visualizes execution performance trends, category volumes, and compact tabular summaries side by side.',
      'Supports identifying slow-running SQL lookups and tracking query efficiency over time.',
    ],
    architectureNotes: [
      {
        label: 'Aggregation Queries',
        detail: 'GROUP BY, ORDER BY, and conditional summaries transforming transactional rows into chart-ready series.',
      },
      {
        label: 'Performance Review',
        detail: 'Latency-focused summary rows highlighting high-cost queries for index refinement.',
      },
      {
        label: 'Readable Hierarchy',
        detail: 'Tabular numerals and restrained cobalt accents keeping dense reporting easy to scan.',
      },
    ],
    modules: [
      {
        name: 'Trend Line Panel',
        detail: 'Tracks query response patterns and execution consistency across periods.',
      },
      {
        name: 'Category Volume Bars',
        detail: 'Compares workload distribution cleanly across database operations.',
      },
      {
        name: 'Execution Summary Table',
        detail: 'Compact tabular listing showing run times, statuses, and data sources.',
      },
    ],
    repoUrl: 'https://github.com/singhnitin46084',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'qspiders-intern',
    role: 'Java Full Stack Developer Intern',
    company: 'QSpiders',
    location: 'Pune, Maharashtra',
    period: 'Jul 2026 – Dec 2026',
    duration: '6 Months',
    summary:
      'Hands-on full-stack development internship centered on Java backend architecture, relational SQL databases, and responsive React.js web interfaces.',
    highlights: [
      'Completed a 6-month full stack internship, delivering 2 full stack modules working with Core Java, Advanced Java, HTML, CSS, JavaScript, React, Oracle SQL, MySQL, and Spring Boot.',
      'Developed full stack modules for 2 applications by connecting Spring Boot REST backend services with responsive React front-end interfaces (client-server architecture).',
      'Debugged and resolved performance bottlenecks in Java application logic and SQL queries, improving application responsiveness.',
      'Strengthened OOP, Data Structures & Algorithms, and advanced SQL query skills through daily hands-on problem solving.',
      'Used Git and GitHub for version control, following clean code standards and modular back-end architecture.',
    ],
    technologies: [
      'Core Java',
      'Advanced Java',
      'Spring Boot',
      'React.js',
      'JavaScript',
      'Oracle SQL',
      'MySQL',
      'Git & GitHub',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'srmist',
    institution: 'SRM Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu',
    degree: 'B.Tech, Electronics & Communication Engineering',
    period: '2022 – 2026',
    score: 'CGPA: 8.15 / 10.0',
    details: [
      'Ranked in the Top 10 of the graduating engineering cohort.',
      'Recognized as Project Topper for applied engineering delivery.',
      'Relevant coursework: programming, data structures, and computer science fundamentals.',
    ],
  },
  {
    id: 'spn-patna',
    institution: 'SPN High School, Patna (BSEB)',
    location: 'Patna, Bihar',
    degree: 'Class XII (Science)',
    period: '2022',
    score: '67.89%',
    details: [
      'Completed senior secondary education with focus on Physics, Chemistry, and Mathematics.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'oracle-plsql',
    title: 'Oracle PL/SQL Developer Certified Associate',
    issuer: 'Oracle',
    focus: 'Stored procedures, schema modeling, query optimization, and relational integrity.',
  },
  {
    id: 'cisco-data-analytics',
    title: 'Data Analytics',
    issuer: 'Cisco',
    focus: 'Structured data interpretation, reporting workflows, and analytical problem solving.',
  },
  {
    id: 'nptel-java',
    title: 'Java Programming',
    issuer: 'NPTEL',
    focus: 'Object-oriented principles, Core Java language mechanics, and exception handling.',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Top 10 Cohort Ranking & Project Topper',
    period: '2022 – 2026',
    detail: 'Achieved a CGPA of 8.15 out of 10 in B.Tech ECE at SRM Institute of Science and Technology alongside 3 professional certifications.',
  },
  {
    title: 'Consistent DSA Problem Solving on LeetCode',
    period: 'Ongoing',
    detail: 'Regularly solves Core Java and Data Structures & Algorithms problems focusing on time/space complexity and clean implementation.',
  },
  {
    title: 'Event Organizer — TEXUS 125 Cicatrix Technical Event',
    period: 'Mar 2025',
    detail: 'Coordinated organizing teams and student participants during the technical festival at SRMIST, Chennai.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: ['Java (Core & Advanced)', 'JavaScript (ES6+)', 'SQL', 'PL/SQL'],
  },
  {
    category: 'Front End & Web Design',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Web Design'],
  },
  {
    category: 'Databases',
    skills: ['MySQL', 'Oracle SQL / PL-SQL', 'Schema Design', 'Joins', 'Indexing', 'Query Optimization'],
  },
  {
    category: 'CS Fundamentals',
    skills: [
      'OOP',
      'Data Structures & Algorithms',
      'Exception Handling',
      'Debugging',
      'Clean Code',
      'Modular Architecture',
      'RBAC',
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Postman', 'Eclipse IDE', 'VS Code', 'Linux & AWS Fundamentals'],
  },
  {
    category: 'Professional Strengths',
    skills: [
      'Problem Solving',
      'Organizational Skills',
      'Verbal Communication',
      'Teamwork',
      'Collaboration',
      'Quick Learner',
    ],
  },
];

export const PORTRAITS: PortraitItem[] = [
  {
    id: 'formal-studio',
    src: '/src/assets/images/hero_nitin_portrait_1798359437486.jpg',
    alt: 'Studio portrait of Nitin Kumar in a navy formal blazer against a dark obsidian backdrop',
    title: 'Executive Studio Portrait',
    context: 'Navy blazer · Dark obsidian studio backdrop',
    objectClass: 'object-cover object-top',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'architectural-studio',
    src: '/src/assets/images/about_nitin_studio_1798359436919.jpg',
    alt: 'Portrait of Nitin Kumar in a dark green polo inside a modern charcoal concrete studio',
    title: 'Studio Architectural Portrait',
    context: 'Green polo · Smoked glass & concrete studio',
    objectClass: 'object-cover object-[50%_18%]',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'minimal-casual',
    src: '/src/assets/images/profile_nitin_casual_1798359437213.jpg',
    alt: 'Portrait of Nitin Kumar in a white patterned shirt against a dark minimal studio shadow background',
    title: 'Smart Casual Portrait',
    context: 'Patterned white shirt · Minimal dark studio shadows',
    objectClass: 'object-cover object-[66%_14%] scale-[1.16] origin-right',
    aspectClass: 'aspect-[3/4]',
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    number: '01.',
    title: 'Backend APIs & Security',
    description:
      'Modular Spring Boot REST services with clean controller-service-repository layering, exception handling, and Spring Security Role-Based Access Control.',
    tools: 'Core Java · Spring Boot · Spring Security · Postman',
  },
  {
    number: '02.',
    title: 'Relational Database Engineering',
    description:
      'Normalized MySQL and Oracle SQL/PL-SQL schemas designed with foreign key integrity, composite indexes, and query optimization for low-latency retrieval.',
    tools: 'MySQL · Oracle PL/SQL · Indexing · Joins',
  },
  {
    number: '03.',
    title: 'Responsive React Interfaces',
    description:
      'Clean, mobile-responsive front ends built with reusable React components, real-time filtering, instant derived calculations, and validated form flows.',
    tools: 'React.js · JavaScript ES6+ · HTML5 · CSS3',
  },
];

export const TECHNICAL_NOTES: TechnicalNote[] = [
  {
    id: 'mysql-schema-indexing',
    title: 'Designing Normalized MySQL Schemas for Multi-Criteria CRM Search',
    category: 'Databases & SQL',
    date: 'Mar 2026',
    readTime: '4 min read',
    summary:
      'How foreign key constraints, composite indexes, and predictable column ordering cut lookup latency across customer lifecycle queries.',
    paragraphs: [
      'When building a Customer Relationship Manager covering onboarding, status tracking, and multi-criteria filtering, schema design quickly becomes the difference between responsive lists and slow full-table scans.',
      'Start by normalizing recurring entities—such as customer accounts, assigned owners, and interaction stages—using strict foreign keys so updates never leave orphaned records behind. Once referential integrity is enforced at the database layer, examine which filter combinations users actually execute.',
      'Aligning a composite B-tree index with equality predicates first (such as account status or owner ID) followed by sort or range columns (like created_at) allows MySQL to narrow candidate rows immediately before assembling the response payload.',
    ],
    codeSnippet: {
      language: 'sql',
      label: 'Indexed multi-criteria customer lookup',
      content: `CREATE INDEX idx_customers_status_created
  ON customers (status, owner_id, created_at DESC);

SELECT c.id, c.full_name, c.email, c.status
FROM customers c
WHERE c.status = 'ACTIVE'
  AND c.owner_id = ?
ORDER BY c.created_at DESC
LIMIT 25;`,
    },
    takeaways: [
      'Enforce referential integrity with explicit foreign keys instead of relying solely on application checks.',
      'Place high-selectivity equality columns before range or ordering columns inside composite indexes.',
      'Inspect query execution plans early to catch unintended full-table scans before production data grows.',
    ],
  },
  {
    id: 'spring-security-rbac',
    title: 'Enforcing Endpoint Authorization with Spring Security RBAC',
    category: 'Java & Spring Boot',
    date: 'Feb 2026',
    readTime: '5 min read',
    summary:
      'Structuring role-based authorization rules across RESTful CRUD routes so destructive operations remain strictly restricted to authorized roles.',
    paragraphs: [
      'Authentication verifies who sent a request, while Role-Based Access Control (RBAC) defines which HTTP methods and resources that caller may modify. Mixing authorization checks manually inside every controller leads to duplication and easy oversights.',
      'Centralizing access rules inside a Spring Security filter chain makes permissions immediately auditable in one file. Read and onboarding routes can be granted to standard agents, while permanent deletions remain restricted exclusively to administrators.',
      'Pairing URL-level method rules with clean exception handling ensures unauthorized requests fail safely with explicit HTTP status codes rather than leaking stack traces.',
    ],
    codeSnippet: {
      language: 'java',
      label: 'Spring Security filter chain configuration',
      content: `@Bean
SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
  return http
    .csrf(AbstractHttpConfigurer::disable)
    .authorizeHttpRequests(auth -> auth
      .requestMatchers(HttpMethod.GET, "/api/customers/**").hasAnyRole("ADMIN", "AGENT")
      .requestMatchers(HttpMethod.POST, "/api/customers").hasAnyRole("ADMIN", "AGENT")
      .requestMatchers(HttpMethod.PUT, "/api/customers/**").hasAnyRole("ADMIN", "AGENT")
      .requestMatchers(HttpMethod.DELETE, "/api/customers/**").hasRole("ADMIN")
      .anyRequest().authenticated()
    )
    .build();
}`,
    },
    takeaways: [
      'Keep authorization policies declarative in one SecurityFilterChain bean for clear security auditing.',
      'Match explicit HTTP verbs with resource patterns so GET access never accidentally grants DELETE rights.',
      'Test forbidden (403) and unauthenticated (401) responses alongside happy-path CRUD calls in Postman.',
    ],
  },
  {
    id: 'react-cart-filter-state',
    title: 'Structuring Predictable Search & Cart State in React.js Storefronts',
    category: 'React & Frontend',
    date: 'Oct 2026',
    readTime: '3 min read',
    summary:
      'Why deriving filtered product lists and cart totals directly from minimal source state prevents out-of-sync UI bugs.',
    paragraphs: [
      'A common pitfall in e-commerce front ends is duplicating state: storing the master catalog, a separate filtered array, and a separate subtotal number in useState. Whenever a user searches, switches categories, and removes a cart item rapidly, those mirrored values drift apart.',
      'A cleaner pattern stores only the minimal inputs—search query, active category, and cart line-item quantities—and computes filtered products and pricing totals deterministically during render using pure functions.',
      'When checkout validation runs on submit, every displayed line item, discount, and total is guaranteed to reflect the exact cart contents.',
    ],
    codeSnippet: {
      language: 'typescript',
      label: 'Derived product filtering and cart subtotal',
      content: `const visibleProducts = products.filter((item) => {
  const matchesCategory = category === 'All' || item.category === category;
  const matchesQuery = item.name.toLowerCase().includes(query.trim().toLowerCase());
  return matchesCategory && matchesQuery;
});

const subtotal = cartItems.reduce(
  (sum, item) => sum + item.unitPrice * item.quantity,
  0
);`,
    },
    takeaways: [
      'Store minimal source state and compute filtered views and subtotals dynamically.',
      'Normalize search input with trim() and case-folding for consistent matching across mobile keyboards.',
      'Validate checkout fields clearly with accessible inline feedback before submission.',
    ],
  },
];
