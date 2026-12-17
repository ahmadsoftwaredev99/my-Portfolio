import avatarPlaceholder from '../assets/m.jpeg';
import lmspic from '../assets/lms.png';
import retailpic from '../assets/retail-system.png';
import industrial from '../assets/industrial.png';
import ecom from '../assets/e.jfif';
import my_cv from '../assets/ahmad_cv.pdf';


/**
 * CENTRALIZED PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Edit everything for Ahmad's portfolio right here.
 * Search for "TODO:" across this file to replace placeholder assets & links
 * before deploying to Vercel.
 */
export const portfolioData = {
  seo: {
    title: 'Ahmad — Software Engineer | MERN Stack & FastAPI Developer',
    description:
      'Software Engineering student at NUML University, Faisalabad with 1.5+ years of experience building scalable MERN and FastAPI web applications.',
  },

  brand: {
    name: 'Ahmad',
    tagline: 'Building clean, scalable web products.',
    location: 'Faisalabad, Pakistan',
    availability: 'Open to Freelance & Internships',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: "Hi, I'm",
    name: 'Ahmad',
    roles: [
      'Software Engineer',
      'MERN Stack Developer',
      'FastAPI Backend Developer',
    ],
    tagline:
      'Software Engineering student at NUML University, Faisalabad with 1.5+ years of hands-on experience crafting fast, reliable full-stack web applications and clean RESTful APIs.',
    // TODO: Replace avatarPlaceholder with your real headshot (e.g. '/ahmad-photo.jpg' in public/ or import from src/assets/)
    avatarUrl: avatarPlaceholder,
    avatarAlt: 'Portrait of Ahmad, Software Engineer',
    // TODO: Place your actual CV PDF in public/ahmad-cv.pdf and keep this path (or link to Google Drive)
    cvUrl: my_cv,
    // TODO: Replace with your real Fiverr profile or gig URL
    fiverrUrl: 'https://www.fiverr.com/ahmad_dev_placeholder',
    stats: [
      {
        value: 1.5,
        decimals: 1,
        suffix: '+',
        label: 'Years Experience',
      },
      {
        value: 4,
        decimals: 0,
        suffix: '+',
        label: 'Projects',
      },
      {
        textValue: 'MERN + FastAPI',
        label: 'Core Stack',
      },
    ],
  },

  about: {
    eyebrow: 'About Me',
    title: 'Engineering thoughtful software from frontend polish to database scale',
    paragraphs: [
      "I'm a Software Engineering student at NUML University, Faisalabad, with 1.5+ years of practical experience turning ideas into production-ready full-stack web applications. My focus lies in bridging intuitive React interfaces with resilient Node.js and Python FastAPI backends.",
      'Whether architecting role-based dashboards, designing normalized SQL and MongoDB schemas, or refining micro-interactions in Tailwind CSS, I care deeply about maintainable code, predictable APIs, and user experiences that feel effortless.',
    ],
    highlights: [
      {
        icon: 'Code2',
        title: 'Clean Code',
        description:
          'Modular components, predictable state management, and readable architecture built for long-term maintainability.',
      },
      {
        icon: 'Server',
        title: 'Scalable Backends',
        description:
          'High-throughput REST APIs using Express.js and FastAPI with structured validation, auth, and clean error handling.',
      },
      {
        icon: 'Sparkles',
        title: 'User-Focused UI',
        description:
          'Responsive, accessible interfaces with thoughtful visual hierarchy, crisp typography, and purposeful motion.',
      },
    ],
    education: {
      degree: 'BS Software Engineering',
      institution: 'NUML University, Faisalabad',
      period: 'In Progress',
      focus: 'Full-Stack Web Engineering, Data Structures, Database Systems & API Architecture',
    },
  },

  skills: {
    eyebrow: 'Tech Stack',
    title: 'Tools & technologies I build with',
    subtitle:
      'A focused stack centered around modern JavaScript/TypeScript interfaces, fast Python and Node backends, and dependable relational and document databases.',
    groups: [
      {
        id: 'frontend',
        title: 'Frontend',
        description: 'Interactive, responsive, and accessible user interfaces.',
        items: [
          { name: 'React', iconKey: 'react' },
          { name: 'Redux Toolkit', iconKey: 'redux' },
          { name: 'JavaScript', iconKey: 'javascript' },
          { name: 'TypeScript', iconKey: 'typescript' },
          { name: 'Tailwind CSS', iconKey: 'tailwind' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend',
        description: 'Fast, secure APIs and server-side business logic.',
        items: [
          { name: 'Node.js', iconKey: 'nodejs' },
          { name: 'Express.js', iconKey: 'express' },
          { name: 'Python FastAPI', iconKey: 'fastapi' },
        ],
      },
      {
        id: 'databases',
        title: 'Databases',
        description: 'Relational integrity and flexible document modeling.',
        items: [
          { name: 'SQL (MySQL / PostgreSQL)', iconKey: 'sql' },
          { name: 'NoSQL (MongoDB)', iconKey: 'mongodb' },
        ],
      },
      {
        id: 'stack',
        title: 'Core Stack',
        description: 'End-to-end delivery from schema to deployment.',
        items: [
          { name: 'MERN Stack', iconKey: 'mern' },
          { name: 'RESTful APIs', iconKey: 'api' },
          { name: 'Git & GitHub', iconKey: 'git' },
        ],
      },
    ],
    marquee: [
      { name: 'React', iconKey: 'react' },
      { name: 'Redux Toolkit', iconKey: 'redux' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'Python', iconKey: 'python' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },

  experience: {
    eyebrow: 'Experience',
    title: 'Hands-on journey & milestones',
    subtitle:
      'Over 1.5 years of shipping real-world full-stack applications for clients and academic engineering projects.',
    items: [
      {
        id: 'freelance-fullstack',
        role: 'Freelance Full-Stack Developer',
        organization: 'Independent / Client Projects',
        period: '2025 — Present (1.5+ Years)',
        type: 'Freelance',
        // TODO: Replace these placeholder bullets with your exact client deliverables and metrics
        bullets: [
          'Built and delivered end-to-end web applications using React, Redux Toolkit, Node.js, Express, and MongoDB.',
          'Designed high-speed RESTful APIs with Python FastAPI and PostgreSQL/MySQL, featuring JWT auth and role-based access control.',
          'Translated client business requirements into responsive UI systems and inventory/LMS workflows deployed to modern cloud hosts.',
        ],
        tags: ['MERN', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
      },
      {
        id: 'academic-se',
        role: 'Software Engineering Student & Builder',
        organization: 'NUML University, Faisalabad',
        period: 'Academic & Collaborative Projects',
        type: 'University',
        // TODO: Update or expand with society roles, hackathon wins, or additional internships
        bullets: [
          'Applied software architecture, DBMS normalization, and clean API design patterns across full-stack semester capstones.',
          'Collaborated using Git workflows, modular component libraries, and structured documentation for multi-role web portals.',
        ],
        tags: ['Software Architecture', 'MySQL', 'React', 'Git'],
      },
    ],
  },

  projects: {
    eyebrow: 'Selected Work',
    title: 'Projects built with purpose',
    subtitle:
      'A selection of full-stack platforms, business management systems, and custom web experiences I have designed and engineered.',
    items: [
      {
        id: 'lms-platform',
        featured: true,
        category: 'Featured Full-Stack Platform',
        iconKey: 'GraduationCap',
        title: 'LMS (Learning Management System)',
        description:
          'Full-featured MERN + Redux Toolkit learning platform with dedicated role-based portals for Admins, Instructors, and Students, course enrollment, and progress tracking.',
        tags: ['MongoDB', 'Express.js', 'React', 'Redux Toolkit', 'Node.js'],
        gradient: 'from-[#E11D48] via-[#F43F5E] to-[#FF6B57]',
        // TODO: Add your project screenshot path (e.g. '/projects/lms.png' in public/projects/ or import from src/assets/)
        image: lmspic,
        imageAlt: 'LMS (Learning Management System) preview',
        // TODO: Replace with your real deployed demo & GitHub repository URLs
        liveUrl: 'https://example.com/lms-demo',
        githubUrl: 'https://github.com/ahmad-placeholder/lms-mern',
      },
      {
        id: 'retail-system',
        featured: false,
        category: 'Business Operations',
        iconKey: 'Store',
        title: 'Retail System',
        description:
          'Point-of-sale and retail operations dashboard streamlining billing, supplier records, daily sales analytics, and stock alerts.',
        tags: ['React', 'Python', 'D-jango', 'Firebase', 'Tailwind CSS'],
        gradient: 'from-[#9F1239] via-[#E11D48] to-[#FB7185]',
        // TODO: Add your project screenshot path (e.g. '/projects/retail.png')
        image: retailpic,
        imageAlt: 'Retail System preview',
        // TODO: Replace with your real deployed demo & GitHub repository URLs
        liveUrl: 'https://example.com/retail-demo',
        githubUrl: 'https://github.com/ahmad-placeholder/retail-system',
      },
      {
        id: 'ecommerce',
        featured: false,
        category: 'E-commerce Platform',
        iconKey: 'ShoppingBag',
        title: 'E-commerce Platform',
        description:
          'Modern full-stack online storefront featuring product catalog browsing, shopping cart management, secure checkout, and order tracking.',
        tags: ['React', 'Node.js', 'Express.js', 'Redux Toolkit'],
        gradient: 'from-[#E11D48] to-[#FF6B57]',
        // TODO: Add your project screenshot path (e.g. '/projects/ecommerce.png')
        image: ecom,
        imageAlt: 'E-commerce Platform preview',
        // TODO: Replace with your real deployed demo & GitHub repository URLs
        liveUrl: 'https://example.com/ecommerce-demo',
        githubUrl: 'https://github.com/ahmad-placeholder/ecommerce',
      },
      {
        id: 'industrial-engineer-portfolio',
        featured: false,
        category: 'Client Website',
        iconKey: 'Briefcase',
        title: 'Industrial Engineer Portfolio',
        description:
          'Custom responsive portfolio website crafted for an industrial engineer to showcase process optimization case studies, certifications, and consulting inquiries.',
        tags: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO'],
        gradient: 'from-[#FB7185] via-[#FF6B57] to-[#F59E0B]',
        // TODO: Add your project screenshot path (e.g. '/projects/industrial-portfolio.png')
        image: industrial,
        imageAlt: 'Industrial Engineer Portfolio preview',
        // TODO: Replace with your real deployed demo & GitHub repository URLs
        liveUrl: 'https://jonashem.netlify.app/',
        githubUrl: 'https://github.com/ahmad-placeholder/industrial-engineer-portfolio',
      },
    ],
  },

  services: {
    eyebrow: 'What I Do',
    title: 'Services tailored for growing ideas',
    subtitle:
      'From initial database schema to a polished, deployed frontend — I help startups, small businesses, and individuals ship dependable software.',
    items: [
      {
        iconKey: 'Layers',
        title: 'Full-Stack Web Apps',
        description:
          'Complete MERN stack applications with responsive React interfaces, Redux Toolkit state flows, authentication, and clean deployment pipelines.',
        highlights: ['Role-based dashboards', 'Responsive UI/UX', 'Production deployment'],
      },
      {
        iconKey: 'Zap',
        title: 'REST APIs with FastAPI / Node',
        description:
          'Well-documented, high-performance backend services using Python FastAPI or Node.js & Express with strict schema validation and security.',
        highlights: ['JWT & OAuth security', 'OpenAPI / Swagger docs', 'Clean error handling'],
      },
      {
        iconKey: 'Database',
        title: 'Database Design',
        description:
          'Thoughtful data modeling across SQL (MySQL, PostgreSQL) and NoSQL (MongoDB) to keep queries fast and business data consistent.',
        highlights: ['Normalized SQL schemas', 'MongoDB aggregations', 'Query optimization'],
      },
    ],
    cta: {
      label: 'Start a Project Together',
      subtext: 'Have an idea, MVP, or system in mind? Let’s turn it into clean code.',
    },
  },

  contact: {
    eyebrow: 'Get In Touch',
    title: "Let's build something great together",
    subtitle:
      'Looking for a full-stack developer for your project, freelance task, or engineering role? Send a message or reach out directly on any platform below.',
    // TODO: Replace with your real email address
    email: 'ahmadmdev33@gmail.com',
    // TODO: Replace with your WhatsApp number in international format without '+' (e.g. '923001234567')
    whatsappNumber: '923287934899',
    whatsappPrefill: "Hi Ahmad, I saw your portfolio and would like to discuss a project.",
    socials: [
      {
        id: 'email',
        label: 'Email',
        value: 'ahmadmdev33@gmail.com',
        href: 'mailto:ahmadmdev33@gmail.com',
        iconKey: 'Mail',
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: 'Chat on WhatsApp',
        // TODO: Replace with your real wa.me number
        href: 'https://wa.me/923287934899?text=Hi%20Ahmad%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
        iconKey: 'MessageCircle',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/ahmad-placeholder',
        // TODO: Replace with your real LinkedIn profile URL
        href: 'https://www.linkedin.com/in/ahmad-yaseen-3ab114408',
        iconKey: 'Linkedin',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/ahmad-placeholder',
        // TODO: Replace with your real GitHub profile URL
        href: 'https://github.com/ahmadsoftwaredev99',
        iconKey: 'Github',
      },
      // {
      //   id: 'fiverr',
      //   label: 'Fiverr',
      //   value: 'fiverr.com/ahmad_dev_placeholder',
      //   // TODO: Replace with your real Fiverr profile URL
      //   href: 'https://www.fiverr.com/ahmad_dev_placeholder',
      //   iconKey: 'Briefcase',
      // },
    ],
  },

  footer: {
    copyrightName: 'Ahmad',
    note: 'Crafted with React, Tailwind CSS & Framer Motion.',
  },
};
