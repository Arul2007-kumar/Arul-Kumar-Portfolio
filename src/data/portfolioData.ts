export interface ProjectItem {
  number: string;
  tierLabel: string;
  title: string;
  isPlaceholder: boolean;
  description: string;
  technologies: string[];
  screenshotUrl: string;
  screenshotAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  credentialUrl: string;
  isPlaceholder: boolean;
  iconType: 'cloud' | 'ai' | 'internship';
}

export interface SkillCategory {
  number: string;
  title: string;
  skills: {
    name: string;
    featured?: boolean;
  }[];
  iconKey: 'code' | 'brain' | 'layers' | 'database' | 'terminal';
}

export const portfolioData = {
  owner: {
    name: 'Arul Kumar',
    brandMark: 'ARUL KUMAR',
    brandSuffix: 'AI',
    role: 'Aspiring AI Engineer',
    statusBadge: 'OPEN TO OPPORTUNITIES',
    educationShort: 'B.Tech – Information Technology',
    expectedGraduation: '2028',
    taglineLine1: 'Building',
    taglineAccent1: 'Intelligence.',
    taglineLine2: 'Creating',
    taglineAccent2: 'Possibilities.',
    heroDescription:
      'Passionate about Artificial Intelligence, Machine Learning and building intelligent solutions that make a difference.',
    portraitImage: '/images/back.png',
    portraitLabel: 'ARUL KUMAR // PORTRAIT 01',
  },

  socials: {
    github: 'https://github.com/Arul2007-kumar',
    githubLabel: 'github.com/Arul2007-kumar',
    linkedin: 'https://linkedin.com/in/arul-kumar-1b14373aa',
    linkedinLabel: 'linkedin.com/in/arul-kumar-1b14373aa',
    email: 'arulkumar682928@gmail.com',
    emailPlaceholderText: 'arulkumar682928@gmail.com',
  },

  resume: {
    url: 'dist/resume/Arul_Kumar_Resume.pdf',
    fileName: 'Arul_Kumar_Resume.pdf',
  },

  about: {
    eyebrow: 'GET TO KNOW ME',
    heading: 'Beyond the Code.',
    subItalic: 'A curious mind. An AI-driven vision.',
    greeting: "Hello, I'm Arul Kumar.",
    paragraphs: [
      "I'm an Information Technology student with a strong passion for Artificial Intelligence, Machine Learning and Generative AI.",
      'I enjoy exploring how intelligent technologies work and transforming ideas into practical applications. My goal is to build impactful AI-powered solutions and grow into a professional AI Engineer.',
    ],
    infoPanels: [
      {
        label: 'EDUCATION',
        primary: 'B.Tech – Information Technology',
        secondary: 'Expected Graduation: 2028',
      },
      {
        label: 'FOCUS',
        primary: 'Artificial Intelligence • Machine Learning',
        secondary: 'Large Language Models • Generative AI',
      },
      {
        label: 'CAREER GOAL',
        primary: 'Aspiring AI Engineer',
        secondary: 'Building intelligent real-world applications.',
      },
    ],
    bottomStrip: [
      { number: '01', label: 'AI & ML Enthusiast' },
      { number: '02', label: 'Problem Solver' },
      { number: '03', label: 'Continuous Learner' },
    ],
  },

  skills: {
    eyebrow: 'MY TECHNICAL EXPERTISE',
    headingPrefix: 'The Tools Behind',
    headingAccent: 'My Intelligence.',
    subtitle:
      'Combining programming, intelligent algorithms and modern technologies to build meaningful solutions.',
    categories: [
      {
        number: '01',
        title: 'PROGRAMMING',
        iconKey: 'code',
        skills: [{ name: 'Python', featured: true }, { name: 'Java' }],
      },
      {
        number: '02',
        title: 'AI & MACHINE LEARNING',
        iconKey: 'brain',
        skills: [
          { name: 'Machine Learning' },
          { name: 'Deep Learning' },
          { name: 'Natural Language Processing' },
          { name: 'Generative AI' },
          { name: 'Large Language Models', featured: true },
        ],
      },
      {
        number: '03',
        title: 'FRAMEWORKS',
        iconKey: 'layers',
        skills: [{ name: 'FastAPI', featured: true }, { name: 'Streamlit' }],
      },
      {
        number: '04',
        title: 'DATABASE & VECTOR SEARCH',
        iconKey: 'database',
        skills: [{ name: 'SQL' }, { name: 'FAISS', featured: true }],
      },
      {
        number: '05',
        title: 'DEVELOPMENT TOOLS',
        iconKey: 'terminal',
        skills: [{ name: 'Git' }, { name: 'Docker', featured: true }],
      },
    ] as SkillCategory[],
  },

  internship: {
    eyebrow: 'EXPERIENCE // INTERNSHIP',
    company: 'ShadowFox',
    role: 'AI Engineer Intern',
    type: 'Virtual Internship',
  },

  projects: [
    {
      number: '01',
      tierLabel: '02/ADVANCED PROJECT',
      title: 'ResolveIQ – AI-Powered Customer Support & Ticket Management System',
      isPlaceholder: true,
      description:
        'ResolveIQ is an AI-powered customer support and ticket management system built with FastAPI and Google Gemini AI. It enables customers to submit and track complaints while helping support teams automatically classify tickets, detect priority levels, generate AI-based replies, manage resolutions, and deliver responses through Gmail API. It also features a company dashboard, ticket analytics, and PostgreSQL database integration.',
      technologies: ['Python', 'FastAPI', 'Google Gemini API', 'PostgreSQL', 'Gmail API', 'HTML', 'CSS', 'JavaScript', 'Jinja2', 'Session-based authentication', 'Render', 'Git', 'GitHub'],
      screenshotUrl: 'dist/images/ResolveIQ_Portfolio_Showcase.webp',
      screenshotAlt: 'Intermediate Project Screenshot Placeholder',
      liveUrl: 'https://resolveiq-customer.onrender.com/create-ticket',
      githubUrl: 'https://github.com/Arul2007-kumar/ResolveIQ',
    },
    {
      number: '02',
      tierLabel: '02 / ADVANCED PROJECT',
      title: 'PRODUCTION RAG ASSISTANT',
      isPlaceholder: true,
      description:
        'An intelligent document question-answering application that allows users to upload documents and retrieve relevant answers using a Retrieval-Augmented Generation (RAG) approach. The application leverages FastAPI for backend services, Gemini Embeddings for semantic understanding, FAISS for efficient vector search, and Streamlit for an interactive user interface.',
      technologies: ['Python', 'FastAPI', 'Gemini Embeddings', 'FAISS', 'Streamlit','RAG','Render', 'Git', 'GitHub'],
      screenshotUrl: 'dist/images/Screenshot 2026-12-19 152137.png',
      screenshotAlt: 'Advanced Project Screenshot Placeholder',
      liveUrl: 'https://shadowfax-ai-internship-2.onrender.com/',
      githubUrl: 'https://github.com/Arul2007-kumar/ShadowFax-AI_Internship/tree/main/ADVANCED%20PROJECT',
    }
  ] as ProjectItem[],

  education: {
    eyebrow: 'MY LEARNING JOURNEY',
    headingPrefix: 'Knowledge Builds',
    headingAccent: 'the Future.',
    quote: '“Every step in learning brings me closer to building intelligent technology.”',
    degree: {
      period: '2024 – 2028',
      title: 'B.Tech – Information Technology',
      institution: 'Perunthalaivar Kamarajar Institute of Engineering and Technology (PKIET)',
      expectedGraduation: 'Expected Graduation: 2028',
    },
    certifications: [
      {
        id: 'cert-1',
        title: 'Google AI Essentials Certificate ',
        issuer: 'Issued by  Google/Google career',
        completionDate: 'June 19,2026',
        credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/R4PYTA56YGFQ',
        isPlaceholder: true,
        iconType: 'cloud',
      },
      {
        id: 'cert-2',
        title: 'Google Prompting Essentials Certificate',
        issuer: 'Issued by  Google/Google career',
        completionDate: 'June 25,2026',
        credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/B6EX1UZIPXEH',
        isPlaceholder: true,
        iconType: 'ai',
      },
      {
        id: 'cert-3',
        title: 'AI Engineer Internship Certificate',
        issuer: 'Issued by ShadowFox',
        completionDate: 'August 31,2026',
        credentialUrl: 'dist/images/file_00000000bb4882119448bb41ab2b463b.png',
        isPlaceholder: true,
        iconType: 'internship',
      },
    ] as CertificateItem[],
    continuousLearning: {
      eyebrow: 'PART 03 — CONTINUOUS LEARNING',
      line1: 'Always Learning.',
      line2Prefix: 'Always',
      line2Accent: 'Building.',
      line3Prefix: 'Always',
      line3Accent: 'Evolving.',
    },
  },

  contact: {
    eyebrow: "LET'S CONNECT",
    headingLine1: 'Have an Idea?',
    headingLine2: "Let's Build Something Intelligent.",
    description:
      "I'm always interested in exploring innovative ideas, connecting with passionate people and building impactful AI-powered solutions.",
    availabilityNote: 'Open to research collaborations, AI engineering roles, and innovative ventures.',
    // Set VITE_CONTACT_FORM_ENDPOINT in .env (e.g. https://formspree.io/f/your-id) or paste URL below to enable live submission
    formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '',
  },
};
