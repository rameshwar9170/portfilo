/**
 * Project Portfolio Data
 * ----------------------
 * Categories: "Web" | "Mobile" | "Full Stack"
 * Engagement Types: "Concept / Demo Project" | "Client Project" | "Professional Employment" | "Personal Project"
 * Set liveUrl or githubUrl to null if the repository or deployment is private/employer-owned.
 */

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Web', 'Mobile'];

export const projects = [
  {
    id: 'nivara-developers',
    title: 'Nivara Developers — Real Estate Website',
    category: 'Web',
    engagementType: 'Concept / Demo Project',
    company: 'Website Design Showcase',
    description:
      'Real estate developer website for Pune featuring residential & commercial project showcases, amenity highlights, and lead inquiry capture.',
    contribution: 'Designed and built the responsive frontend, project showcase layout, and inquiry sections.',
    problem:
      'Real estate buyers needed a clear, mobile-friendly way to browse property offerings, floor highlights, and submit inquiries without clutter.',
    solution:
      'Created a structured single-page architectural showcase with clear property cards, visual hierarchy, and accessible inquiry touchpoints.',
    architecture: 'React.js SPA styled with Tailwind CSS, animated with Framer Motion, deployed on Vercel.',
    highlights: [
      'Architectural layout tailored for real estate branding.',
      'Responsive project gallery, location highlights, and inquiry flow.',
      'Fast-loading single-page experience with smooth transitions.',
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
    engagementType: 'Concept / Demo Project',
    company: 'Website Design Showcase',
    description:
      'Business consulting and strategic advisory website designed for growth-driven organizations with clean service architecture and conversion-focused CTAs.',
    contribution: 'Built the complete responsive interface, service sections, and SEO-friendly structure.',
    problem:
      'Consulting firms require a credible digital presence that clearly communicates advisory services and guides visitors toward consultation requests.',
    solution:
      'Implemented a high-contrast corporate layout with scannable service pillars, clear value propositions, and direct contact pathways.',
    architecture: 'React.js + Tailwind CSS + Framer Motion deployed on Vercel edge network.',
    highlights: [
      'Executive corporate design with clear service pillars.',
      'Structured consulting workflow sections and client inquiry flow.',
      'Mobile-first typography and high-contrast visual hierarchy.',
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
    engagementType: 'Concept / Demo Project',
    company: 'Website Design Showcase',
    description:
      'Creative digital marketing agency website showcasing performance marketing, social media, branding, SEO, and custom web design services.',
    contribution: 'Developed the interactive agency UI, service showcase cards, and responsive navigation.',
    problem:
      'Digital agencies need to demonstrate visual craft and service breadth immediately while keeping page loads fast on mobile devices.',
    solution:
      'Built a bold agency interface with modular service cards, smooth motion transitions, and responsive navigation.',
    architecture: 'React.js, Tailwind CSS, and Framer Motion hosted on Vercel.',
    highlights: [
      'Agency aesthetic with dynamic motion and service showcase cards.',
      'Dedicated sections for SEO, branding, and performance marketing.',
      'Responsive mobile navigation and fast Vercel delivery.',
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
    engagementType: 'Client Project',
    company: 'E-Commerce Project',
    description:
      'Agricultural e-commerce storefront for Sunttek Agro India with product catalog browsing, category filtering, cart management, and order workflows.',
    contribution: 'Contributed to storefront UI, product catalog filtering, and cart/checkout workflows.',
    problem:
      'Agricultural buyers and distributors needed an accessible online storefront to browse equipment and place orders across devices.',
    solution:
      'Delivered a structured product catalog with category navigation, detailed product views, and streamlined cart management.',
    architecture: 'React.js storefront backed by REST APIs and Node.js backend services.',
    highlights: [
      'Product catalog with category navigation and detail views.',
      'Shopping cart, checkout flow, and responsive mobile storefront.',
      'Designed for agricultural buyers and distributors.',
    ],
    tech: ['React.js', 'Node.js', 'E-Commerce', 'REST APIs', 'Tailwind CSS'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsunttekagro.com%2F?w=800',
    fallbackImage: '/projects/sunttek-agro.svg',
    liveUrl: 'https://sunttekagro.com/',
    githubUrl: null,
    featured: true,
  },
  {
    id: 'icoded-crm',
    title: 'iCoded CRM (Web + Mobile)',
    category: 'Full Stack',
    engagementType: 'Professional Employment',
    company: 'iCoded Automation Pvt. Ltd.',
    description:
      'Unified customer relationship management suite across web and mobile for lead pipelines, client follow-ups, task assignments, and analytics.',
    contribution: 'Architected and built reusable React.js web modules, React Native screens, and REST API integrations.',
    problem:
      'Sales teams needed synchronized lead tracking across office desktops and field mobile devices with role-based access control.',
    solution:
      'Built a shared REST API backend powering both a React.js admin dashboard and a React Native mobile app with real-time pipeline updates.',
    architecture: 'React.js + React Native clients communicating with Node.js/Express.js APIs and MongoDB.',
    highlights: [
      'Sales pipeline with lead status tracking and follow-up reminders.',
      'Role-based access control for sales reps, managers, and admins.',
      'Synchronized React.js web dashboard and React Native mobile app.',
    ],
    tech: ['React.js', 'React Native', 'Node.js', 'MongoDB', 'REST APIs'],
    image: '/projects/icoded-crm.jpg',
    fallbackImage: '/projects/icoded-crm.svg',
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: 'hrnexus-hrms',
    title: 'HRNexus HRMS Mobile App',
    category: 'Mobile',
    engagementType: 'Professional Employment',
    company: 'iCoded Automation Pvt. Ltd.',
    description:
      'Cross-platform HRMS mobile application featuring attendance tracking, leave management, employee directory, and real-time push notifications.',
    contribution: 'Developed React Native mobile screens, attendance/leave flows, and Node.js API integrations.',
    problem:
      'Organizations needed a mobile-first way for employees to mark attendance, apply for leave, and receive HR updates on the go.',
    solution:
      'Implemented an intuitive React Native app with check-in/check-out workflows, leave approval status, and push alerts.',
    architecture: 'React Native mobile client integrated with Node.js, Express.js, and MongoDB.',
    highlights: [
      'Daily attendance check-in/check-out tracking and shift logs.',
      'Leave request submission, approval workflow, and holiday calendar.',
      'Employee directory and instant push notifications.',
    ],
    tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    image: '/projects/hrnexus-crm.jpg',
    fallbackImage: '/projects/hrnexus.svg',
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: 'salon-management-system',
    title: 'Salon Management System',
    category: 'Full Stack',
    engagementType: 'Professional Employment',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'End-to-end salon operations platform with appointment scheduling, billing & invoicing, staff commission tracking, and inventory management.',
    contribution: 'Built frontend booking & billing interfaces alongside Node.js/Express APIs and MySQL queries.',
    problem:
      'Salon owners struggled with manual appointment books, fragmented billing, and calculating staff commissions.',
    solution:
      'Developed an integrated web platform combining calendar scheduling, POS invoicing, inventory alerts, and staff commission reports.',
    architecture: 'React.js + Tailwind CSS frontend with Node.js/Express.js REST APIs and MySQL.',
    highlights: [
      'Calendar-based appointment booking with stylist availability.',
      'POS billing, invoice generation, and service package tracking.',
      'Staff commission reports and low-stock inventory alerts.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    image: '/projects/salon-ms.jpg',
    fallbackImage: '/projects/salon-ms.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'udan-job-portal',
    title: 'Udan Job Portal',
    category: 'Web',
    engagementType: 'Professional Employment',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Recruitment platform connecting job seekers and employers with role filtering, quick apply workflows, resume uploads, and application tracking.',
    contribution: 'Implemented React.js job search filters, application workflows, and Firebase integration.',
    problem:
      'Job seekers and local employers needed a straightforward portal for role discovery and application tracking.',
    solution:
      'Built a clean recruitment web app with skill/location filtering, resume upload support, and status tracking.',
    architecture: 'React.js frontend integrated with Firebase services and REST APIs.',
    highlights: [
      'Job search filtered by skills, experience, and location.',
      'Application flow with resume upload and status tracking.',
      'Employer dashboard for posting openings and shortlisting.',
    ],
    tech: ['React.js', 'JavaScript', 'Firebase', 'Tailwind CSS', 'REST APIs'],
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fudaanjobs.com%2F?w=800',
    fallbackImage: '/projects/udan-jobs.svg',
    liveUrl: 'https://udaanjobs.com/',
    githubUrl: null,
    featured: false,
  },
  {
    id: 'dairy-management-app',
    title: 'Dairy Management App',
    category: 'Full Stack',
    engagementType: 'Client Project',
    company: 'Client Management System',
    description:
      'Dairy operations web application built with React and Firebase for daily milk collection logs, farmer billing, rate charts, and Excel report exports.',
    contribution: 'Built the complete React frontend, Firebase real-time sync, and XLSX export module.',
    problem:
      'Dairy collection centers needed to replace paper ledgers with accurate fat/SNF rate calculations and exportable farmer payout sheets.',
    solution:
      'Created a fast React + Firebase dashboard with automated rate calculation, farmer billing summaries, and one-click XLSX export.',
    architecture: 'React.js + Firebase Firestore/Realtime Database + SheetJS (XLSX).',
    highlights: [
      'Daily milk collection tracking with fat/SNF rate calculations.',
      'Farmer ledger, payout summaries, and XLSX spreadsheet export.',
      'Real-time cloud sync powered by Firebase.',
    ],
    tech: ['React.js', 'Firebase', 'XLSX', 'Tailwind CSS'],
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
    engagementType: 'Personal Project',
    company: 'Full Stack Web Application',
    description:
      'MERN stack e-commerce platform featuring JWT authentication, Cloudinary product media, Stripe payment gateway, and admin order management.',
    contribution: 'Built full-stack React storefront, Express/MongoDB APIs, JWT auth, and Stripe checkout.',
    problem:
      'Demonstrating a complete, secure e-commerce architecture covering authentication, media storage, and online payments.',
    solution:
      'Implemented a modular MERN application with role-protected admin CRUD, Cloudinary uploads, and Stripe payment intents.',
    architecture: 'MongoDB + Express.js + React.js + Node.js with JWT, Stripe, and Cloudinary.',
    highlights: [
      'JWT user authentication with email notifications via Nodemailer.',
      'Stripe checkout integration, cart, and order history tracking.',
      'Admin panel for product CRUD, Cloudinary uploads, and inventory.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT'],
    image: '/projects/shopx-ecommerce.jpg',
    fallbackImage: '/projects/shopx-ecommerce.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'panchgiri-ayurveda-mlm',
    title: 'Panchgiri Ayurveda MLM Software',
    category: 'Full Stack',
    engagementType: 'Professional Employment',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Multi-level marketing web platform for an Ayurvedic enterprise with downline tree visualization, commission payouts, and e-pin management.',
    contribution: 'Developed React.js member/admin dashboards and Node.js/MySQL commission & genealogy endpoints.',
    problem:
      'Distributor networks required transparent downline visibility, automated payout ledgers, and e-pin onboarding.',
    solution:
      'Built a structured web dashboard with interactive genealogy views, wallet ledgers, and e-pin management.',
    architecture: 'React.js frontend with Node.js, Express.js, and MySQL relational schema.',
    highlights: [
      'Genealogy / downline tree view with level-wise member insights.',
      'Commission calculation engine, wallet ledger, and payout reports.',
      'Product order tracking and e-pin generation.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    image: '/projects/panchgiri-mlm.png',
    fallbackImage: '/projects/panchgiri-mlm.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    id: 'awti-motors-management',
    title: 'Awti Motors Management System',
    category: 'Web',
    engagementType: 'Professional Employment',
    company: 'Infoyashonand Technology Pvt. Ltd.',
    description:
      'Automotive service center management web app handling vehicle job cards, customer service history, spare parts inventory, and billing.',
    contribution: 'Developed React.js job card workflows, service history search, and Express/MongoDB integration.',
    problem:
      'Service centers needed digital job cards and spare parts tracking to replace manual workshop registers.',
    solution:
      'Built a workshop management web app tracking inspection checklists, mechanic assignments, parts stock, and invoicing.',
    architecture: 'React.js + Tailwind CSS connected to Node.js/Express.js and MongoDB.',
    highlights: [
      'Digital vehicle job card creation and mechanic assignment.',
      'Customer service history lookup and service reminder tracking.',
      'Spare parts stock management and consolidated invoicing.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: '/projects/awti-motors.jpg',
    fallbackImage: '/projects/awti-motors.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];
