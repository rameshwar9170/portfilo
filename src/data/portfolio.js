/**
 * Portfolio Content & Configuration
 * ---------------------------------
 * Central file to update personal info, skills, experience, education, and contact settings.
 */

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
  aboutSummary: [
    'I am a Full Stack Developer with ~1.6 years of hands-on experience designing, building, and shipping production web and mobile applications. My core strength lies in the React ecosystem—crafting responsive, accessible interfaces with React.js and cross-platform mobile experiences with React Native.',
    'On the backend, I architect reliable RESTful services with Node.js and Express.js, backed by MongoDB, MySQL, and Firebase. From CRM and enterprise suites to custom business management platforms, I focus on clean code, performance, and seamless user experiences.',
  ],
  stats: [
    { label: 'Years Experience', value: '1.6+' },
    { label: 'Projects Delivered', value: '10+' },
    { label: 'Core Technologies', value: '10+' },
  ],
};

export const skillGroups = [
  {
    category: 'Frontend',
    description: 'Building fast, responsive, and accessible user interfaces.',
    items: ['React.js', 'React Native', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
  },
  {
    category: 'Backend',
    description: 'Designing scalable server logic and secure APIs.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication & JWT'],
  },
  {
    category: 'Database',
    description: 'Modeling relational and NoSQL data for reliability.',
    items: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    category: 'Tools & Workflow',
    description: 'Version control, deployment, and collaboration.',
    items: ['Git & GitHub', 'Vite', 'Postman', 'VS Code', 'Vercel / Netlify'],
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
      'Architecting and developing full-stack web and mobile products including iCoded CRM and HRNexus CRM.',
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

export const contactConfig = {
  // Option 1: Formspree — Create a form at https://formspree.io and paste your form endpoint below
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  // Set to true once you replace YOUR_FORM_ID with your real Formspree ID
  isConfigured: false,
};
