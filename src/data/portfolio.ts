export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const

export const roles = [
  'Digital Analytics Enthusiast',
  'Frontend Developer',
] as const

export const aboutBadges = [
  { label: 'Degree', value: 'Bachelor of Engineering in Computer Science' },
  { label: 'Institution', value: 'INFO Institute of Engineering (Autonomous Institution), affiliated with Anna University, Coimbatore' },
  { label: 'Graduation', value: 'July 2026' },
  { label: 'CGPA', value: '7.69/10' },
  { label: 'Languages', value: 'English and Tamil' },
] as const

export type ProjectCard = {
  title: string
  description: string
  technologies: readonly string[]
  features: readonly string[]
  liveUrl: string | null
  details?: {
    duration: string
    type: string
    responsibilities: readonly string[]
  }
}

export const projectCards: readonly ProjectCard[] = [
  {
    title: 'Secure Healthcare Knowledge Retrieval Using RAG',
    description:
      'Developed a Retrieval-Augmented Generation-based healthcare system for secure retrieval and understanding of medical information.',
    technologies: ['Python', 'FastAPI', 'RAG', 'LLM', 'Vector Database', 'NLP', 'MongoDB'],
    features: [
      'Semantic/hybrid retrieval of relevant medical records.',
      'Context-grounded responses generated using an LLM.',
      'User authentication and Role-Based Access Control (RBAC).',
      'Secure knowledge storage and audit logging.',
      'Structured medical responses and reports.',
      'Evidence-based retrieval designed to reduce LLM hallucinations.',
    ],
    liveUrl: null,
  },
  {
    title: 'Travel Booking & Trip Planning Web App',
    description:
      'Developed a responsive travel frontend featuring destination discovery, trip itineraries, booking flows, and progress tracking.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI', 'Vite'],
    features: [
      'Destination discovery.',
      'Trip itinerary planning.',
      'Booking flow interfaces.',
      'Progress tracking.',
      'Reusable UI components.',
      'Responsive layouts and smooth animations.',
    ],
    liveUrl: 'https://travel-psi-lyart.vercel.app/',
  },
  {
    title: 'Digital Analytics Implementation – Travel Booking Website',
    description:
      'Implemented an end-to-end digital analytics tracking solution for a travel booking website to measure user interactions, engagement, website performance, and customer journeys.',
    technologies: ['Adobe Analytics', 'Adobe Launch', 'GA4', 'GTM', 'JavaScript', 'Data Layer'],
    features: [
      'Implemented GA4, GTM, and Adobe Analytics tracking.',
      'Configured tags, triggers, variables, and dataLayer events.',
      'Mapped Adobe Analytics Props, eVars, and Success Events.',
      'Validated events and analyzed funnels, engagement, and reporting data.',
    ],
    liveUrl: null,
    details: {
      duration: '6 Months',
      type: 'Independent Practical Project',
      responsibilities: [
        'Implemented website tracking using GA4, GTM, and Adobe Analytics to measure user interactions, engagement, and website performance.',
        'Configured tags, triggers, variables, dataLayer events, custom dimensions, and event parameters for user interactions, destination searches, and form submissions.',
        'Implemented Adobe Analytics Props, eVars, and Success Events to track user behavior, conversion activities, and customer journeys.',
        'Validated tracking using GTM Preview, GA4 DebugView, and browser developer tools. Analyzed funnels, engagement, and reporting data to identify tracking issues and improve data accuracy.',
      ],
    },
  },
] as const

export const skillGroups = [
  {
    title: 'Analytics & Tag Management',
    skills: ['Adobe Analytics', 'Adobe Launch', 'Google Analytics 4 (GA4)', 'Google Tag Manager (GTM)', 'Client-Side Tagging', 'Event Tracking', 'Form Tracking', 'GA4 DebugView'],
  },
  {
    title: 'Data Collection & Integration',
    skills: ['Data Layer', 'Custom Events', 'Event Parameters', 'Custom Dimensions', 'Tags', 'Triggers', 'Variables', 'Props', 'eVars', 'Success Events', 'Product Variable', 'Merchandising eVars', 'Event Serialization', 'Dimensions', 'Metrics', 'Segments'],
  },
  {
    title: 'Technical Expertise',
    skills: ['Website Tracking', 'Tagging Plans', 'Form & Interaction Tracking', 'Event Debugging', 'Data Validation'],
  },
  {
    title: 'Debugging & Testing Tools',
    skills: ['GTM Preview Mode', 'Tag Assistant', 'Browser Developer Tools', 'JavaScript Console'],
  },
  {
    title: 'Frontend Development',
    skills: ['React.js', 'Tailwind CSS', 'ShadCN UI', 'Magic UI', 'Aceternity UI', 'Responsive Web Design'],
  },
  {
    title: 'Reporting & Data Analysis',
    skills: ['Analytics Workspace', 'GA4 Reports', 'Explorations', 'User Behavior Analysis', 'Microsoft Excel', 'PowerPoint', 'Word'],
  },
  {
    title: 'Programming Languages & Web Technologies',
    skills: ['JavaScript', 'jQuery', 'HTML', 'CSS', 'SQL', 'JSON', 'Python'],
  },
] as const

export const certifications = [
  'Oracle Cloud Infrastructure AI Certified Foundation Associate',
  'Journey to Cloud: Envisioning Your Solution — IBM',
  'Xerago E-Biz Services Private Ltd.',
] as const

export const experienceEntries = [
  {
    company: 'Xerago E-Biz Services Private Ltd',
    location: 'Chennai, India',
    role: 'Frontend Development Intern',
    duration: 'July 2025 – September 2025',
    responsibilities: [
      'Developed responsive and user-friendly web interfaces using modern frontend technologies and UI component libraries.',
      'Built reusable UI components using ShadCN UI to improve consistency and maintainability.',
      'Integrated interactive UI components and animations using Magic UI and Aceternity UI.',
      'Designed responsive layouts using Tailwind CSS for desktop, tablet, and mobile devices.',
      'Improved UI structure and usability by organizing components and maintaining consistent styling.',
    ],
  },
] as const

export const socialLinks = [
  { href: 'https://linkedin.com/in/ramana-a-567b642a2/', label: 'LinkedIn' },
  { href: 'mailto:ramana.official.edu@gmail.com', label: 'Email' },
  { href: '#contact', label: 'GitHub' },
] as const
