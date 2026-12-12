/**
 * Project Portfolio Data
 * ----------------------
 * Edit this file to add, remove, or update projects.
 * Categories supported by the filter: "Web" | "Mobile" | "Full Stack"
 * Set liveUrl or githubUrl to null if the project is private / info-only.
 */

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Web', 'Mobile'];

export const projects = [
  // Live Website Design & E-Commerce Projects
  {
    id: 'nivara-developers',
    title: 'Nivara Developers — Real Estate Website',
    category: 'Web',
    company: 'Website Design Showcase',
    description:
      'Premium real estate developer website for Pune featuring residential & commercial project showcases, interactive floor/amenity highlights, and inquiry capture.',
    highlights: [
      'Modern architectural layout tailored for luxury real estate branding.',
      'Responsive project gallery, location highlights, and lead inquiry forms.',
      'Fast-loading single-page experience with smooth scroll and transitions.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Frealstate-two-rho.vercel.app%2F?w=800',
    fallbackImage: '/projects/nivara-realestate.svg',
    liveUrl: 'https://realstate-two-rho.vercel.app/',
    githubUrl: null,
    featured: true,
  },
  {
    id: 'aurenza-group',
    title: 'Aurenza Group — Business Consulting',
    category: 'Web',
    company: 'Website Design Showcase',
    description:
      'Enterprise business consulting and strategic advisory website designed for growth-driven organizations with clean service architecture and conversion-focused CTAs.',
    highlights: [
      'Executive corporate design with clear service pillars and value propositions.',
      'Structured consulting workflow sections and interactive client inquiry flow.',
      'Optimized mobile-first typography and high-contrast dark/light hierarchy.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'SEO'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Ffast-website-five.vercel.app%2F?w=800',
    fallbackImage: '/projects/aurenza-consulting.svg',
    liveUrl: 'https://fast-website-five.vercel.app/',
    githubUrl: null,
    featured: true,
  },
  {
    id: 'nexora-digital',
    title: 'Nexora Digital — Creative Agency',
    category: 'Web',
    company: 'Website Design Showcase',
    description:
      'Creative digital marketing agency website in Pune showcasing performance marketing, social media, branding, SEO, and custom web design services.',
    highlights: [
      'Bold agency aesthetic with dynamic motion and service showcase cards.',
      'Dedicated sections for SEO, branding, performance marketing, and case highlights.',
      'Built for fast Vercel edge delivery and responsive mobile navigation.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Web Design'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fnexora-digital-creative.vercel.app%2F?w=800',
    fallbackImage: '/projects/nexora-digital.svg',
    liveUrl: 'https://nexora-digital-creative.vercel.app/',
    githubUrl: null,
    featured: true,
  },
  {
    id: 'sunttek-agro-ecom',
    title: 'Sunttek Agro — E-Commerce Platform',
    category: 'Full Stack',
    company: 'E-Commerce Project',
    description:
      'Production agricultural e-commerce storefront for Sunttek Agro India with product catalog browsing, category filtering, cart management, and order workflows.',
    highlights: [
      'Full product catalog with category navigation and detailed product pages.',
      'Seamless shopping cart, checkout flow, and responsive mobile storefront.',
      'Optimized for agricultural buyers and distributors across India.',
    ],
    tech: ['React.js', 'Node.js', 'E-Commerce', 'REST APIs', 'Tailwind CSS'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsunttekagro.com%2F?w=800',
    fallbackImage: '/projects/sunttek-agro.svg',
    liveUrl: 'https://sunttekagro.com/',
    githubUrl: null,
    featured: true,
  },

  // Internal / Client Projects (Info Only - No Live Links)
  {
    id: 'hrnexus-crm',
    title: 'HRNexus CRM Mobile App',
    category: 'Mobile',
    company: 'iCoded Automation Pvt. Ltd.',
    description:
      'Cross-platform CRM mobile application featuring lead & client tracking, attendance and task management, team directory, and real-time push notifications.',
    highlights: [
      'Real-time lead pipeline, client follow-up tracking, and daily activity logs.',
      'Role-based task assignments, approval workflows, and team calendar.',
      'Team directory, performance reports, and instant push notifications.',
    ],
    tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    image: '/projects/hrnexus-crm.jpg',
    fallbackImage: '/projects/hrnexus.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'icoded-crm',
    title: 'iCoded CRM (Web + Mobile)',
    category: 'Full Stack',
    company: 'iCoded Automation Pvt. Ltd.',
    description:
      'Unified customer relationship management suite across web and mobile for lead pipelines, client follow-ups, task assignments, and analytics.',
    highlights: [
      'Interactive sales pipeline with lead status tracking and follow-up reminders.',
      'Role-based access control for sales reps, managers, and admins.',
      'Real-time synchronization between React.js web dashboard and React Native app.',
    ],
    tech: ['React.js', 'React Native', 'Node.js', 'MongoDB', 'REST APIs'],
    image: '/projects/icoded-crm.jpg',
    fallbackImage: '/projects/icoded-crm.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'dairy-management-app',
    title: 'Dairy Management App',
    category: 'Full Stack',
    company: 'Client Management System',
    description:
      'Dairy operations web application built with React and Firebase for daily milk collection logs, farmer billing, rate charts, and Excel report exports.',
    highlights: [
      'Daily milk collection tracking with fat/SNF-based rate calculations.',
      'Automated farmer ledger, payout summaries, and XLSX spreadsheet export.',
      'Real-time cloud sync powered by Firebase.',
    ],
    tech: ['React.js', 'Firebase', 'XLSX', 'Lucide React', 'Tailwind CSS'],
    image: '/projects/dairy-app.jpg',
    fallbackImage: '/projects/dairy-app.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'shopx-mern-ecommerce',
    title: 'ShopX — MERN E-Commerce Platform',
    category: 'Full Stack',
    company: 'Full Stack Web Application',
    description:
      'Complete MERN stack e-commerce platform featuring JWT authentication, Cloudinary product media, Stripe payment gateway, and admin order management.',
    highlights: [
      'Secure JWT user authentication with email notifications via Nodemailer.',
      'Stripe checkout integration, shopping cart, and order history tracking.',
      'Admin panel for product CRUD, Cloudinary image uploads, and inventory.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT'],
    image: '/projects/shopx-ecommerce.jpg',
    fallbackImage: '/projects/shopx-ecommerce.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'udan-job-portal',
    title: 'Udan Job Portal',
    category: 'Web',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Modern recruitment platform connecting job seekers and employers with smart role filtering, quick apply workflows, resume uploads, and application tracking.',
    highlights: [
      'Smart job search filtered by skills, experience level, and preferred location.',
      'One-click application flow with resume upload and real-time status tracking.',
      'Employer dashboard for posting openings and shortlisting candidates.',
    ],
    tech: ['React.js', 'JavaScript', 'Firebase', 'Tailwind CSS', 'REST APIs'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fudaanjobs.com%2F?w=800',
    fallbackImage: '/projects/udan-jobs.svg',
    liveUrl: 'https://udaanjobs.com/',
    githubUrl: null,
    featured: true,
  },
  {
    id: 'panchgiri-ayurveda-mlm',
    title: 'Panchgiri Ayurveda MLM Software',
    category: 'Full Stack',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Multi-level marketing web platform for an Ayurvedic enterprise with automated downline tree visualization, commission payouts, and e-pin management.',
    highlights: [
      'Interactive genealogy / downline tree view with level-wise member insights.',
      'Automated commission calculation engine, wallet ledger, and payout reports.',
      'Product order tracking and e-pin generation for distributor onboarding.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    image: '/projects/panchgiri-mlm.png',
    fallbackImage: '/projects/panchgiri-mlm.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'salon-management-system',
    title: 'Salon Management System',
    category: 'Full Stack',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'End-to-end salon operations platform with appointment scheduling, billing & invoicing, staff commission tracking, and inventory management.',
    highlights: [
      'Calendar-based appointment booking with stylist availability checks.',
      'POS billing, GST-ready invoice generation, and service package tracking.',
      'Automated staff commission reports and low-stock inventory alerts.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    image: '/projects/salon-ms.jpg',
    fallbackImage: '/projects/salon-ms.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'awti-motors-management',
    title: 'Awti Motors Management System',
    category: 'Web',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Automotive service center and dealership management web app handling vehicle job cards, customer service history, spare parts inventory, and billing.',
    highlights: [
      'Digital vehicle job card creation with inspection checklists and mechanic assignment.',
      'Customer service history lookup and automated service reminder tracking.',
      'Spare parts stock management and consolidated service invoicing.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: '/projects/awti-motors.jpg',
    fallbackImage: '/projects/awti-motors.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];
