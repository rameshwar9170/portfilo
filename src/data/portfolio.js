/**
 * Portfolio Content & Configuration
 * ---------------------------------
 * Central file to update personal info, skills, services, experience, education, and contact settings.
 */

export function getExperienceDuration(startDateStr = '2025-04-01') {
  const start = new Date(startDateStr);
  const now = new Date();
  const months =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const years = Math.max(0.1, months / 12);
  const rounded = Math.floor(years * 10) / 10;
  return `${rounded}+ Years`;
}

export const personalInfo = {
  name: 'Rameshwar Chate',
  initials: 'RC',
  role: 'Full Stack Developer',
  rolesTyping: [
    'Full Stack Developer',
    'React.js Specialist',
    'React Native Developer',
    'Node.js & API Architect',
  ],
  location: 'Maharashtra, India',
  email: 'rameshwarsc07@gmail.com',
  linkedin: 'https://linkedin.com/in/rameshwarchate',
  github: 'https://github.com/rameshwar9170',
  tagline: 'I build scalable web and mobile products, from idea to deployment.',
  profileImage: '/profile.jpg',
  resumeUrl: '/resume.pdf', // Replace public/resume.pdf with your actual resume PDF
  employmentStartDate: '2025-04-01',
  aboutSummary: [
    "I'm Rameshwar Chate, a Full Stack Developer with professional experience building web, mobile, and desktop applications. I help startups and businesses develop reliable digital products that solve practical business challenges.",
    'My experience includes CRM systems, HRMS applications, billing platforms, admin dashboards, business websites, and custom software solutions. I specialize in React.js, Next.js, React Native, Node.js, Express.js, and modern database technologies.',
    'From understanding requirements to development, deployment, and ongoing support, I focus on clean code, reliable functionality, clear communication, and user-friendly experiences.',
  ],
  stats: [
    { label: 'Years Experience', value: getExperienceDuration('2025-04-01') },
    { label: 'Projects Delivered', value: '10+' },
    { label: 'Core Technologies', value: '10+' },
  ],
};

export const professionalStrengths = [
  {
    title: 'End-to-End Development',
    description: 'From UI architecture and API design to database modeling and production release.',
  },
  {
    title: 'Business-Focused Solutions',
    description: 'Software tailored to streamline workflows, operations, and client conversions.',
  },
  {
    title: 'Clean & Maintainable Code',
    description: 'Modular components, predictable state, and readable structure built to scale.',
  },
  {
    title: 'Deployment & Support',
    description: 'Reliable hosting setup, troubleshooting, and ongoing post-launch enhancements.',
  },
];

export const skillGroups = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Material UI',
      'Bootstrap',
      'HTML5',
      'CSS3',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Socket.IO',
      'Firebase Cloud Functions',
    ],
  },
  {
    category: 'Database',
    items: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Firestore',
      'Firebase Realtime Database',
    ],
  },
  {
    category: 'Mobile & Desktop',
    items: ['React Native', 'Electron.js'],
  },
  {
    category: 'State Management',
    items: ['Zustand', 'TanStack Query'],
  },
  {
    category: 'Tools & Deployment',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Vite',
      'VS Code',
      'Vercel',
      'Firebase',
      'Hostinger',
    ],
  },
];

export const services = [
  {
    id: 'website-development',
    title: 'Website Development',
    projectType: 'Website Development',
    description:
      'Business websites, landing pages, company portfolios, responsive interfaces, and SEO-friendly development.',
    deliverables: ['Responsive UI', 'SEO Structure', 'Fast Page Loads'],
  },
  {
    id: 'custom-software-crm',
    title: 'Custom Software & CRM',
    projectType: 'Custom Software / CRM',
    description:
      'CRM, ERP, HRMS, billing systems, admin dashboards, and business management platforms.',
    deliverables: ['Role-Based Access', 'Billing & Reports', 'Admin Dashboards'],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    projectType: 'Mobile Application',
    description:
      'Cross-platform Android and iOS applications using React Native.',
    deliverables: ['Android & iOS', 'Push Notifications', 'API Sync'],
  },
  {
    id: 'api-backend-development',
    title: 'API & Backend Development',
    projectType: 'API & Backend Development',
    description:
      'Secure REST APIs, authentication, database integration, and real-time functionality.',
    deliverables: ['JWT Auth', 'Socket.IO', 'Database Design'],
  },
  {
    id: 'desktop-application-development',
    title: 'Desktop Application Development',
    projectType: 'Desktop Application',
    description:
      'Electron-based desktop applications and business management software.',
    deliverables: ['Offline Support', 'Local SQLite', 'Cross-Platform Build'],
  },
  {
    id: 'maintenance-bug-fixing',
    title: 'Maintenance & Bug Fixing',
    projectType: 'Maintenance & Bug Fixing',
    description:
      'Application troubleshooting, performance optimization, feature enhancements, deployment, and maintenance.',
    deliverables: ['Issue Resolution', 'Speed Optimization', 'Feature Updates'],
  },
];

export const experiences = [
  {
    id: 'icoded-automation',
    role: 'Full Stack Developer',
    company: 'iCoded Automation Pvt. Ltd.',
    location: 'Maharashtra, India',
    period: 'Apr 2026 – Present',
    current: true,
    highlights: [
      'Architecting and developing full-stack web and mobile products including iCoded CRM and HRNexus HRMS.',
      'Building reusable React.js and React Native UI components integrated with Node.js/Express.js REST APIs.',
      'Collaborating across product and engineering to optimize database queries, state management, and deployment pipelines.',
    ],
  },
  {
    id: 'infoyashonand-tech',
    role: 'Full Stack Developer',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    location: 'Sangli, Maharashtra',
    period: 'Apr 2025 – Apr 2026',
    current: false,
    highlights: [
      'Delivered multiple production client applications including Salon Management System, Panchgiri Ayurveda MLM software, Udan Job Portal, and Awti Motors Management System.',
      'Implemented responsive React.js frontends and robust backend APIs using Node.js, Express.js, MySQL, and MongoDB.',
      'Improved application load times, form validation workflows, and cross-device responsiveness.',
    ],
  },
];

export const education = [
  {
    id: 'bsc-it',
    degree: 'B.Sc. in Information Technology',
    institution: 'Deogiri College, Chhatrapati Sambhajinagar',
    period: '2025',
    details:
      'Focused on software engineering, database management systems, web technologies, and computer networks.',
  },
  {
    id: 'full-stack-java',
    degree: 'Full Stack Java Development Course',
    institution: 'Seed Infotech, Pune',
    period: 'Certification',
    details:
      'Intensive hands-on training in full-stack software development, object-oriented programming, SQL, and modern web frameworks.',
  },
];

export const workProcess = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understand business goals, project requirements, and expected outcomes.',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Define the scope, technical approach, timeline, and milestones.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'Build the application with regular communication and progress updates.',
  },
  {
    step: '04',
    title: 'Delivery & Support',
    description: 'Test, deploy, hand over the project, and provide agreed support.',
  },
];

export const contactConfig = {
  // Formspree: Create a form at https://formspree.io and paste your form ID below
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  // Set to true once you replace YOUR_FORM_ID with your real Formspree ID
  isConfigured: false,
};
