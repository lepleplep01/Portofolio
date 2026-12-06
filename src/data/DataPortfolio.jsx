import portfolio1 from '../assets/portfolio1.png';
import portfolio2 from '../assets/portfolio2.png';
import portfolio3 from '../assets/portfolio3.png';
import profilePicture from '../assets/porfo.jpg';

export const ProfileInfo = {
  name: 'Ahmad Fahlepi',
  shortName: 'Fahlepi',
  wordmark: 'FAHLEPI',
  roles: 'Web Developer',
  roleDetail: 'Web Developer (Shopify & Front-End)',
  headline: 'Building Digital Experiences Through Code & Creativity.',
  availability: 'Web Developer @ PT Boleh Dicoba Digital • Open for Projects',
  shortAvailability: 'Available for Collaboration',
  location: 'Bandung, Indonesia',
  address: 'Jalan Ahmad Yani, Bandung, Jawa Barat, Indonesia',
  education: 'S1 Information Systems (Ongoing) & D3 Computer Technology',
  email: 'ahmadpahlevi16@gmail.com',
  whatsapp: '083164391815',
  whatsappLink: 'https://wa.me/6283164391815',
  avatar: profilePicture,
  socials: {
    linkedin: 'https://www.linkedin.com/in/ahmad-fahlepi-4a82a428a/',
    github: 'https://github.com/lepleplep01',
    instagram: 'https://www.instagram.com/inilepi_/',
    facebook: 'https://www.facebook.com/ahmadpahlevi22/?locale=id_ID',
  },
  heroSummary:
    'Web Developer experienced in building custom Shopify storefronts using Liquid, Dawn Theme, HTML, CSS, and JavaScript — alongside React.js front-end applications with REST API integration. Currently crafting e-commerce experiences at PT Boleh Dicoba Digital.',
  aboutParagraphs: [
    'I am Ahmad Fahlepi, a Web Developer currently working at PT Boleh Dicoba Digital (BDD), specializing in custom Shopify theme development, Dawn architecture, and responsive front-end engineering.',
    'My professional journey combines digital product development with strong field engineering discipline. Previously serving as a Technician / IT Support at PT Transtrack Indonesia supporting mining safety telemetry systems (PT Sapta Indra Sejati — Jobsite Admo), and holding a D3 in Computer Technology from Telkom University while pursuing my Bachelor’s in Information Systems at Universitas Terbuka.',
    'Whether building bespoke Shopify sections, integrating e-commerce cart & checkout flows, or engineering role-based React.js dashboards, I focus on clean code, responsive precision, and reliable user experiences.',
  ],
  highlights: [
    {
      label: 'Current Role',
      value: 'PT Boleh Dicoba Digital',
      sub: 'Web Developer (May 2026 – Present)',
    },
    {
      label: 'Specialization',
      value: 'Shopify & Front-End',
      sub: 'Liquid, Dawn Theme & React.js',
    },
    {
      label: 'Education',
      value: 'Telkom Univ. & UT',
      sub: 'D3 Computer Tech • S1 Info Systems',
    },
  ],
};

export const EducationList = [
  {
    id: 'edu-1',
    period: 'Ongoing',
    degree: 'Bachelor of Information Systems (Sistem Informasi)',
    institution: 'Universitas Terbuka',
    status: 'Currently Enrolled',
  },
  {
    id: 'edu-2',
    period: 'Graduated 2024',
    degree: 'Associate Degree (D3) in Computer Technology (Teknologi Komputer)',
    institution: 'Telkom University',
    status: 'Bandung, Indonesia',
  },
];

export const SkillCategories = [
  {
    id: 'all',
    label: 'All Capabilities',
  },
  {
    id: 'shopify',
    label: 'Shopify Development',
  },
  {
    id: 'frontend',
    label: 'Front-End & Web',
  },
  {
    id: 'tools-it',
    label: 'Tools, IT & Systems',
  },
];

export const SkillsList = [
  // Shopify
  {
    name: 'Shopify Theme Development',
    category: 'shopify',
    tag: 'Shopify',
    description: 'End-to-end custom theme development and storefront optimization for e-commerce brands.',
    iconKey: 'shopify',
  },
  {
    name: 'Shopify Liquid',
    category: 'shopify',
    tag: 'Templating',
    description: 'Dynamic Liquid logic, loops, product/collection rendering, and custom data objects.',
    iconKey: 'liquid',
  },
  {
    name: 'Dawn Theme Architecture',
    category: 'shopify',
    tag: 'OS 2.0 Base',
    description: 'Customizing and extending Shopify’s Dawn Online Store 2.0 reference architecture.',
    iconKey: 'theme',
  },
  {
    name: 'Custom Sections, Snippets & Templates',
    category: 'shopify',
    tag: 'Modular UI',
    description: 'Reusable schema-driven sections, modular snippets, and custom JSON templates.',
    iconKey: 'sections',
  },
  {
    name: 'E-Commerce Storefront Flows',
    category: 'shopify',
    tag: 'Conversion',
    description: 'Integrating product pages, collections, dynamic cart drawers, and checkout flows.',
    iconKey: 'os2',
  },

  // Front-End & Web
  {
    name: 'HTML5 & CSS3',
    category: 'frontend',
    tag: 'Core Web',
    description: 'Semantic markup, modern CSS Grid/Flexbox, and cross-browser styling.',
    iconKey: 'html',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    tag: 'Language',
    description: 'Interactive storefront behavior, asynchronous logic, and DOM manipulation.',
    iconKey: 'js',
  },
  {
    name: 'React.js',
    category: 'frontend',
    tag: 'Front-End',
    description: 'Component-based web apps, Role-Based Access Control (SRBAC), CRUD & dashboards.',
    iconKey: 'react',
  },
  {
    name: 'Responsive Web Design',
    category: 'frontend',
    tag: 'Multi-Device',
    description: 'Pixel-accurate responsive layouts across desktop, tablet, and mobile viewports.',
    iconKey: 'tailwind',
  },
  {
    name: 'PHP, Laravel & MySQL',
    category: 'frontend',
    tag: 'Fullstack Base',
    description: 'MVC web reporting dashboards, relational data structures, and telemetry portals.',
    iconKey: 'laravel',
  },

  // Tools, IT Support & Hardware
  {
    name: 'Git & Collaborative Workflow',
    category: 'tools-it',
    tag: 'Version Control',
    description: 'Source code management, feature branching, code reviews, and team collaboration.',
    iconKey: 'github',
  },
  {
    name: 'REST API Integration',
    category: 'tools-it',
    tag: 'Data Layer',
    description: 'Connecting front-end interfaces with backend endpoints for transactions & charts.',
    iconKey: 'api',
  },
  {
    name: 'IT Support & Networking',
    category: 'tools-it',
    tag: 'Infrastructure',
    description: 'Hardware/software troubleshooting, basic networking, and live system monitoring.',
    iconKey: 'network',
  },
  {
    name: 'Fleet Telemetry & AI Camera (MDVR)',
    category: 'tools-it',
    tag: 'IoT / Hardware',
    description: 'AI Camera Howen (MDVR), GPS real-time tracking, geofencing, and sensor commissioning.',
    iconKey: 'hardware',
  },
];

export const PortfolioList = [
  {
    id: '1',
    number: '01',
    visualType: 'shopify-preview',
    title: 'Custom Shopify Storefronts & Dawn Theme Modules',
    subtitle: 'PT Boleh Dicoba Digital — E-Commerce Storefront Engineering',
    category: 'Shopify Development • E-Commerce',
    year: '2026',
    Image: null,
    gallery: [],
    skill: 'Shopify, Liquid, Dawn Theme, HTML5, CSS3, JavaScript, Git',
    technologies: ['Shopify', 'Liquid', 'Dawn Theme', 'HTML5 & CSS3', 'JavaScript', 'Git'],
    summary:
      'Custom e-commerce theme engineering and bespoke storefront sections built on Shopify Online Store 2.0 (Dawn) to align merchant brand aesthetics with smooth shopping conversion flows.',
    contribution:
      'Developed modular sections, snippets, and templates using Liquid, HTML, CSS, and JavaScript; integrated product, collection, cart, and checkout features; and optimized multi-device responsiveness with Git team workflows.',
    highlights: [
      'Engineered reusable Dawn-based custom sections, snippets, and JSON templates tailored to client designs and business rules.',
      'Integrated core Shopify e-commerce journeys across Product Detail Pages (PDP), Collections, Cart, and Checkout.',
      'Implemented responsive layouts across desktop, tablet, and mobile while conducting continuous theme debugging and optimization.',
      'Collaborated in multi-developer Git workflows using structured branching and iterative client feedback cycles.',
    ],
    previewMetrics: [
      { label: 'Architecture', value: 'Dawn OS 2.0' },
      { label: 'Templating', value: 'Shopify Liquid' },
      { label: 'Core Flows', value: 'PDP • Cart • Checkout' },
    ],
    repoUrl: 'https://github.com/lepleplep01',
  },
  {
    id: '2',
    number: '02',
    visualType: 'react-preview',
    title: 'Enterprise Operations & SRBAC Dashboard',
    subtitle: 'React.js Front-End Application — Role-Based CRUD & Analytics',
    category: 'Front-End Engineering • React.js',
    year: '2025',
    Image: null,
    gallery: [],
    skill: 'React.js, JavaScript, REST API Integration, SRBAC, Charting UI, Git',
    technologies: ['React.js', 'REST API', 'SRBAC Auth', 'CRUD Modules', 'Data Charts', 'Git'],
    summary:
      'A structured React.js front-end web application featuring Role-Based Access Control (SRBAC), master data CRUD management, transactional workflows, and API-driven analytical reporting.',
    contribution:
      'Built the front-end architecture in React.js, implemented role-gated navigation and permissions (SRBAC), connected REST APIs for master/transaction modules, and rendered interactive system charts.',
    highlights: [
      'Implemented Role-Based Access Control (SRBAC) to secure routes, views, and operational actions per user role.',
      'Developed end-to-end CRUD master data modules and transactional input workflows with clean form validation.',
      'Integrated RESTful APIs and transformed raw backend payloads into structured dashboard KPIs.',
      'Presented system reports and visual data charts for clear operational decision-making.',
    ],
    previewMetrics: [
      { label: 'Framework', value: 'React.js SPA' },
      { label: 'Security', value: 'SRBAC Permissions' },
      { label: 'Data Layer', value: 'REST API + Charts' },
    ],
    repoUrl: 'https://github.com/lepleplep01',
  },
  {
    id: '3',
    number: '03',
    visualType: 'image',
    title: 'Battery Management System (BMS) Reporting',
    subtitle: 'Real-Time IoT Battery Telemetry, Sensor Charts & Operator Portal',
    category: 'Fullstack Web App • Telemetry Dashboard',
    year: '2024',
    Image: portfolio2,
    gallery: [portfolio2, portfolio3, portfolio1],
    skill: 'Laravel, PHP, JavaScript, Bootstrap, HTML5, CSS3, MySQL',
    technologies: ['Laravel', 'PHP', 'JavaScript', 'Bootstrap', 'MySQL', 'Charting UI'],
    summary:
      'A web-based Battery Management System (BMS) monitoring platform engineered at Telkom University to track real-time battery pack Voltage, Current, State of Charge (SoC %), and historical sensor curves.',
    contribution:
      'Designed and built the complete Laravel MVC web application, including real-time telemetry KPI cards, multi-channel sensor area charts, and operator profile management.',
    highlights: [
      'Live telemetry dashboard displaying real-time Voltage (4V), Current (22,273mA), and State of Charge (90%).',
      'Synchronized time-series graphical reporting for Sensor Voltage, Current fluctuations, and SoC stability.',
      'Operator identity & profile management portal with Overview, Edit Profile, and Settings tabs.',
    ],
    repoUrl: 'https://github.com/lepleplep01',
  },
];

export const ExperienceList = [
  {
    id: 'exp-bdd',
    period: 'May 2026 — Present',
    role: 'Web Developer',
    company: 'PT Boleh Dicoba Digital',
    type: 'Current Position • E-Commerce & Web',
    location: 'Indonesia',
    description:
      'Developing and customizing high-converting Shopify e-commerce storefronts using Liquid, Dawn Theme architecture, HTML, CSS, and JavaScript in a collaborative agency engineering team.',
    responsibilities: [
      'Develop and customize bespoke Shopify themes using Liquid, HTML, CSS, and JavaScript.',
      'Build modular sections, snippets, and templates based on Dawn Theme tailored to store design and business requirements.',
      'Implement responsive, user-friendly interfaces across desktop, tablet, and mobile viewports.',
      'Integrate end-to-end e-commerce features across Shopify storefronts (products, collections, cart, and checkout).',
      'Manage source code with Git, including structured branching strategies and team collaboration.',
      'Perform theme debugging and performance/UX optimization based on internal QA and client feedback.',
    ],
    technologies: [
      'Shopify',
      'Liquid',
      'Dawn Theme',
      'Custom Sections & Snippets',
      'JavaScript',
      'HTML5 & CSS3',
      'Git',
    ],
  },
  {
    id: 'exp-transtrack',
    period: 'Nov 2024 — Feb 2026',
    role: 'Technician / IT Support',
    company: 'PT Transtrack Indonesia',
    type: 'Full-Time • Fleet Telemetry & Mining Safety IT',
    location: 'Indonesia (Incl. PT Sapta Indra Sejati — Jobsite Admo)',
    description:
      'Delivered end-to-end installation, configuration, commissioning, and IT data validation for AI-powered fleet safety cameras (MDVR) and real-time GPS monitoring systems across industrial and mining operations.',
    responsibilities: [
      'Installed and configured Howen AI Cameras (MDVR) on heavy mining units for fatigue and distraction monitoring.',
      'Executed full hardware installation of MDVR, GPS trackers, vehicle wiring, power systems, and onboard storage.',
      'Configured GPS telemetry features: real-time tracking, geofencing, speed alerts, ignition detection, and history playback.',
      'Performed testing, commissioning, and hardware/software troubleshooting for camera and GPS monitoring systems (vehicle & indoor).',
      'Supported mining safety operations at PT Sapta Indra Sejati — Jobsite Admo and assisted the IT team in device data validation and user support.',
    ],
    technologies: [
      'System Monitoring',
      'AI Camera Howen (MDVR)',
      'GPS Telemetry',
      'Hardware & Software Troubleshooting',
      'Data Validation',
      'IT User Support',
    ],
  },
  {
    id: 'exp-bms',
    period: '2023 — 2024',
    role: 'Laravel Web Developer',
    company: 'Final Course Project — Telkom University',
    type: 'Academic Engineering Project',
    location: 'Bandung, Indonesia',
    description:
      'Engineered a web-based Battery Management System (BMS) Reporting platform to monitor, log, and visualize real-time battery health parameters through an interactive web dashboard.',
    responsibilities: [
      'Built responsive dashboard views monitoring battery Voltage, Current, and State of Charge (SoC).',
      'Implemented multi-channel sensor trend charts and operator profile management modules.',
      'Structured relational MySQL tables and MVC routing using PHP, Laravel, and Bootstrap.',
    ],
    technologies: ['Laravel', 'PHP', 'JavaScript', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'exp-quadra',
    period: '2023 — 2024',
    role: 'Internship Staff Accounting',
    company: 'LLC Quadra Karya Santosa',
    type: 'Corporate Internship',
    location: 'Indonesia',
    description:
      'Supported daily financial transaction recording, ledger verification, and structured administrative reporting workflows.',
    responsibilities: [
      'Recorded daily financial transactions and maintained organized administrative documentation.',
      'Assisted in compiling periodic financial reports with high attention to data accuracy.',
    ],
    technologies: ['Transaction Recording', 'Financial Reporting', 'Administration'],
  },
];
