/**
 * Project Portfolio Data
 * ----------------------
 * Edit this file to add, remove, or update projects.
 * Categories supported by the filter: "Web" | "Mobile" | "Full Stack"
 * Set liveUrl or githubUrl to null if the project is private / internal.
 */

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Web', 'Mobile'];

export const projects = [
  {
    id: 'hrnexus-hrms',
    title: 'HRNexus HRMS Mobile App',
    category: 'Mobile',
    company: 'iCoded Automation Pvt. Ltd.',
    description:
      'Cross-platform HRMS mobile application featuring attendance tracking, leave management, employee directory, and real-time push notifications.',
    highlights: [
      'Geo-fenced daily check-in/check-out attendance tracking and shift logs.',
      'Multi-level leave request, approval workflow, and holiday calendar.',
      'Employee directory, payslip access, and instant push notifications.',
    ],
    tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    image: '/projects/hrnexus.svg',
    liveUrl: 'https://hrnexus.live',
    githubUrl: null,
    featured: true,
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
    image: '/projects/icoded-crm.svg',
    liveUrl: 'https://icoded.in',
    githubUrl: null,
    featured: true,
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
    image: '/projects/udan-jobs.svg',
    liveUrl: 'https://udaanjobs.com',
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
    image: '/projects/panchgiri-mlm.svg',
    liveUrl: 'https://panchgiri.com',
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
    image: '/projects/salon-ms.svg',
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
    image: '/projects/awti-motors.svg',
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];
