import React from 'react';
import { NavItem, Service, Product, Job, Testimonial, Project, FAQItem, SiteStats, IndexData } from './types';
import { 
  Code2, 
  Bot, 
  Smartphone, 
  Cpu, 
  Rocket,
  Database,
  Palette,
  Search,
  Globe
} from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About Us', to: 'about', isVisible: true },
  { id: 'services', label: 'Services', to: 'services', isVisible: true },
  { id: 'projects', label: 'Demo Works', to: 'projects', isVisible: true },
  { id: 'products', label: 'Products', to: 'products', isVisible: true },
  { id: 'process', label: 'How We Work', to: 'process', isVisible: true },
  { id: 'careers', label: 'Careers', to: '/careers', isExternal: true, isVisible: true },
  { id: 'contact', label: 'Contact Us', to: 'contact', isVisible: true },
];

export const SITE_STATS: SiteStats = {
  projectCount: '20+',
  retentionRate: '98%'
};

export const HERO_SECTION_CONTENT: IndexData = {
  heroTagline:'Transform ideas into scalable digital products with AURAMETIS',
  heroSubtitle: 'AuraMetis helps startups and businesses design, build, and scale secure web applications, mobile apps, and AI-powered solutions that drive real business outcomes.',
  btnBuild: 'Let\'s Connect',
  btnServices: 'Explore Services'
};

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'E-Learning Management System',
    description:
      'A scalable e-learning web platform designed to manage courses, students, and learning content. Includes role-based access, progress tracking, and performance analytics for institutions and training providers.',
    category: 'Web App',
    techStack: [
      'React',
      'Tailwind CSS',
      'Spring Boot',
      'REST APIs',
      'MySQL'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-e-learning.png',
    isVisible: true
  },
  {
    id: 'p2',
    title: 'Healthcare Assistant - AI',
    description:
      'An AI-powered healthcare solution that assists in medical data analysis and decision support. Built to enhance diagnostic workflows while maintaining data security and compliance.',
    category: 'Mobile App',
    techStack: [
      'React',
      'Tailwind CSS',
      'Spring Boot',
      'ONNX',
      'Machine Learning'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-healthcare-ai.png',
    isVisible: true
  },
  {
    id: 'p3',
    title: 'Easy Pass Management System',
    description:
      'A cloud-enabled web application for managing digital bus passes, user verification, and renewals. Includes secure document storage and validation using cloud infrastructure.',
    category: 'Web App',
    techStack: [
      'React',
      'Tailwind CSS',
      'Spring Boot',
      'AWS S3',
      'Cloud Computing'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-easy-bus-pass.png',
    isVisible: true
  },
  {
    id: 'p4',
    title: 'Milk Purity Analysis - ML',
    description:
      'A machine learning-based system that analyzes milk quality parameters and classifies quality levels. Designed to support dairy businesses with faster and more reliable quality assessment.',
    category: 'Machine Learning',
    techStack: [
      'React',
      'Spring Boot',
      'ONNX',
      'Machine Learning',
      'Data Analysis'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-milk-purity.png',
    isVisible: true
  },
  {
    id: 'p5',
    title: 'E-Commerce Web Application',
    description:
      'A full-featured e-commerce platform with product management, secure authentication, and order processing. Built with scalability and performance in mind for growing online businesses.',
    category: 'Web',
    techStack: [
      'React',
      'Tailwind CSS',
      'Spring Boot',
      'REST APIs',
      'MySQL'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-e-commerce.png',
    isVisible: true
  },
  {
    id: 'p6',
    title: 'Hybrid Threat Detection System',
    description:
      'A machine learning-driven cybersecurity solution that detects potential threats and anomalies in system activity. Uses Random Forest algorithms to enhance detection accuracy and reduce false positives.',
    category: 'Cybersecurity',
    techStack: [
      'React',
      'Spring Boot',
      'Random Forest',
      'ONNX',
      'Machine Learning'
    ],
    videoUrl: '', // TODO: Add demo video
    image: '/assets/aurametis-threat-detection.png',
    isVisible: true
  }
];


// Helper to map string icon names to components for DB storage
export const getIcon = (name: string) => {
  const icons: any = { Palette, Search, Database, Rocket, Code2, Smartphone, Cpu, Bot };
  const Icon = icons[name] || Code2;
  return <Icon className="w-6 h-6" />;
};

export const SERVICES: Service[] = [
  {
    id: 'design-web-dev',
    title: 'Design & Web Development',
    category: 'Development',
    description:
      'AuraMetis designs and builds scalable, high-performance web applications focused on usability, performance, and long-term maintainability. From UI/UX design to full-stack development, we create digital products that support real business growth.',
    icon: 'Palette',
    tags: ['User-Centric', 'Scalable', 'Performance-Driven'],
    isVisible: true
  },
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development',
    category: 'Mobile',
    description:
      'We develop cross-platform and native-like mobile applications that deliver seamless user experiences across iOS and Android. Our mobile solutions are built for performance, reliability, and real-world usage.',
    icon: 'Smartphone',
    tags: ['Cross-Platform', 'App-Store Ready', 'Native Experience'],
    isVisible: true
  },
  {
    id: 'ai-integration',
    title: 'AI Integration & Automation',
    category: 'AI & Automation',
    description:
      'AuraMetis integrates AI into existing business systems such as CRMs, ERPs, dashboards, and internal tools. We help automate workflows, improve efficiency, and enable smarter decision-making without disrupting current operations.',
    icon: 'Workflow',
    tags: ['Business Automation', 'Seamless Integration', 'Intelligent Systems'],
    isVisible: true
  },
  {
    id: 'custom-ai',
    title: 'Custom AI Solutions',
    category: 'Artificial Intelligence',
    description:
      'We build tailored AI solutions including intelligent chatbots, recommendation systems, and data-driven models. AuraMetis helps businesses turn data into actionable insights using production-ready AI systems.',
    icon: 'Cpu',
    tags: ['Tailored Models', 'Predictive Insights', 'Smart Automation'],
    isVisible: true
  },
  {
    id: 'mvp-scale',
    title: 'MVP to Scale Partnership',
    category: 'Startup & Strategy',
    description:
      'AuraMetis partners with startups and founders to design, launch, and scale digital products. From MVP development to production-ready systems, we act as a long-term technology partner focused on sustainable growth.',
    icon: 'Rocket',
    tags: ['Fast Launch', 'Product-Focused', 'Long-Term Partnership'],
    isVisible: true
  },
  {
    id: 'seo-cloud',
    title: 'SEO & Cloud Solutions',
    category: 'Infrastructure',
    description:
      'We optimize digital products for visibility, performance, and reliability through technical SEO and managed cloud solutions. Our cloud-first approach ensures secure, scalable, and highly available systems.',
    icon: 'CloudCog',
    tags: ['Search Optimized', 'High Availability', 'Secure Infrastructure'],
    isVisible: true
  }
];

export const PRODUCT_HIGHLIGHTS: Record<string, string[]> = {
  'rag-chat': [
    'Context-aware knowledge retrieval',
    'Multi-source document ingestion',
    'Enterprise SSO & LDAP integration',
    'Hallucination reduction engine',
    'Real-time response streaming',
    'Audit trail & compliance logging',
  ],
  'ems-pro': [
    'AI-driven performance analytics',
    'Automated onboarding workflows',
    'Real-time employee engagement scoring',
    'Leave & attendance management',
    'Role-based access control',
    'Custom KPI dashboards & reporting',
  ],
  timesheet: [
    'Automated time capture & logging',
    'Project billing hour prediction',
    'Jira, Asana & Linear sync',
    'Multi-step approval workflows',
    'Idle time & productivity detection',
    'Exportable payroll & invoice reports',
  ],
  'food-delivery': [
    'White-label ready architecture',
    'Real-time GPS order tracking',
    'Dynamic surge pricing engine',
    'Multi-restaurant management portal',
    'AI-powered driver dispatch optimization',
    'Push notification & SMS alert system',
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: 'rag-chat',
    name: 'RAG Chatbot Platform',
    version: 'v2.1',
    description: 'An enterprise-grade chatbot builder using Retrieval-Augmented Generation for high-accuracy internal knowledge retrieval.',
    status: 'Beta',
    tags: ['AI', 'Enterprise'],
    isVisible: true
  },
  {
    id: 'ems-pro',
    name: 'EMS Pro',
    version: 'v1.0',
    description: 'Comprehensive Employee Management System with AI-driven insights on performance and engagement.',
    status: 'Planning',
    tags: ['SaaS', 'HR Tech'],
    isVisible: true
  },
  {
    id: 'timesheet',
    name: 'Smart Timesheet',
    version: 'Alpha',
    description: 'Automated time tracking tool that integrates with project management software to predict billing hours.',
    status: 'Planning',
    tags: ['Productivity', 'Automation'],
    isVisible: true
  },
  {
    id: 'food-delivery',
    name: 'QuickEats Core',
    version: 'v3.0',
    description: 'A white-label food delivery application framework designed for scalability and real-time logistics.',
    status: 'Planning',
    tags: ['Logistics', 'Mobile'],
    isVisible: true
  },
];

export const JOBS: Job[] = [
  
  
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CTO',
    company: 'FinTech Global',
    content: 'NextGenTech transformed our legacy system into a modern, AI-driven platform. Their attention to detail is unmatched.',
    avatar: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Founder',
    company: 'StartUp Inc',
    content: 'The chatbot they built for us reduced support tickets by 60%. Highly recommend their AI integration services.',
    avatar: 'https://picsum.photos/100/100?random=2',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: "How do you work with clients?",
    answer: "At AuraMetis ,We follow an agile, iterative process. It starts with a Discovery phase to understand your goals, followed by Strategy, Development, and Launch. We maintain transparent communication via Slack/Teams and provide weekly updates.",
    isVisible: true
  },
  {
    id: 'faq2',
    question: "How long does a typical project take?",
    answer: "Timelines vary by complexity. A simple MVP might take 4-8 weeks, while a complex enterprise platform can take 3-6 months. We provide a detailed timeline during the proposal phase.",
    isVisible: true
  },
  {
    id: 'faq3',
    question: "Do you offer SEO, Hosting, and Deployment support?",
    answer: "Yes! We provide end-to-end services. This includes setting up cloud infrastructure (AWS/GCP), configuring domains, SSL certificates, and implementing technical SEO best practices to ensure your product ranks well and performs flawlessly.",
    isVisible: true
  },
  {
    id: 'faq4',
    question: "What is your pricing model?",
    answer: "We offer both fixed-price contracts for well-defined scopes and time-and-materials (hourly/monthly) engagements for ongoing development. We tailor our engagement model to fit your budget and project needs.",
    isVisible: true
  },
  {
    id: 'faq5',
    question: "Can you help update our existing legacy software?",
    answer: "Absolutely. Modernizing legacy systems is one of our core specialties. We can refactor code, migrate to modern cloud architectures, and integrate AI capabilities into your existing stack.",
    isVisible: true
  }
];