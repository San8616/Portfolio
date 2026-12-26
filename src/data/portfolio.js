/**
 * Single source of truth for all editable portfolio content.
 *
 * Rules:
 * - Leave any link/email/url as an empty string ("") until you have the real value.
 *   Buttons and links with empty values are automatically hidden.
 * - Place your resume PDF at `public/resume.pdf`. The "Download Resume" buttons
 *   automatically hide if the file is missing or `resume.url` is empty.
 * - Add real projects to `projects` whenever ready. While empty, a clean
 *   "Project coming soon" card is shown.
 */

export const portfolio = {
  personal: {
    name: 'Santhosh P',
    initials: 'SP',
    greeting: "Hi, I'm Santhosh P",
    tagline: 'Aspiring Software Developer | Generative AI Enthusiast',
    typingRoles: [
      'Aspiring Software Developer',
      'Generative AI Enthusiast',
      'CSE (AI) Graduate',
    ],
    intro:
      'Computer Science and Engineering graduate specializing in Artificial Intelligence, focused on building clean, practical software and exploring generative AI.',
    copyrightYear: 2026,
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Verified from public/resume.pdf.
   * Empty values are automatically hidden across Hero, Contact, and Footer.
   */
  social: {
    email: 'santhosh861604@gmail.com',
    github: 'https://github.com/San8616',
    linkedin: 'https://www.linkedin.com/in/santhosh-san-03450b354/',
  },

  resume: {
    url: '/resume.pdf',
    fileName: 'Santhosh_P_Resume.pdf',
    label: 'Download Resume',
  },

  about: {
    paragraphs: [
      'I am a Computer Science and Engineering graduate specializing in Artificial Intelligence. I have a strong interest in software development, generative AI, and emerging technologies. I enjoy building practical projects and continuously improving my technical skills.',
    ],
    highlights: [
      { label: 'Degree', value: 'B.Tech – CSE (AI)' },
      { label: 'CGPA', value: '8.36' },
      { label: 'Graduation', value: 'May 2026' },
      { label: 'Internship', value: 'React / Next.js' },
    ],
  },

  skills: [
    { name: 'HTML', icon: 'html', category: 'Frontend' },
    { name: 'CSS', icon: 'css', category: 'Frontend' },
    { name: 'JavaScript (Basic)', icon: 'javascript', category: 'Frontend' },
    { name: 'React', icon: 'react', category: 'Frontend' },
    { name: 'Next.js', icon: 'nextjs', category: 'Frontend' },
    { name: 'Python (Basic)', icon: 'python', category: 'Programming' },
    { name: 'SQL', icon: 'sql', category: 'Database' },
    { name: 'MySQL', icon: 'mysql', category: 'Database' },
    { name: 'Generative AI', icon: 'genai', category: 'AI' },
    { name: 'Prompt Engineering', icon: 'prompt', category: 'AI' },
    { name: 'Software Testing', icon: 'testing', category: 'Quality' },
    { name: 'Git and GitHub', icon: 'git', category: 'Tools' },
  ],

  education: [
    {
      degree: 'B.Tech – CSE (Artificial Intelligence)',
      institution: 'Dr. M.G.R. Educational and Research Institute',
      period: 'October 2022 – May 2026',
      score: 'CGPA 8.36',
    },
  ],

  experience: [
    {
      role: 'Full Stack Developer Intern',
      company: 'KOSAL IT SOLUTIONS LLP',
      location: 'Chennai',
      period: 'September 28, 2026 – November 6, 2026',
      highlights: [
        'Developed and updated responsive web application UI components using React.js and Next.js.',
        'Implemented Figma-based UI designs using Tailwind CSS while maintaining consistent styling.',
        'Worked on existing application features, improved page layouts, and used Git/GitHub for version control.',
      ],
      technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Figma', 'Git', 'GitHub'],
    },
  ],

  projectsSection: {
    subtitle:
      'Full-stack web applications, IoT tracking systems, AI voice assistants, and workflow automation.',
  },

  /**
   * Project item schema:
   * {
   *   name: 'Project Name',
   *   category: 'Optional label',
   *   period: 'Optional date range',
   *   description: 'Brief summary of what the project does.',
   *   technologies: ['React', 'Tailwind CSS'],
   *   githubUrl: 'https://github.com/username/repo', // optional; button hidden if empty
   *   liveUrl: 'https://example.com',                // optional; button hidden if empty
   *   image: '',                                     // optional optimized image path in public/
   * }
   */
  projects: [
    {
      name: 'Real Estate CRM',
      category: 'Full-Stack Web Application',
      description:
        'Full-stack CRM for real estate sales teams to manage leads, properties and bookings, with JWT login, Admin and Sales Employee roles, a dashboard and double-booking prevention.',
      technologies: [
        'React',
        'Node.js',
        'Express.js',
        'Prisma',
        'Tailwind CSS',
        'JWT',
        'PostgreSQL',
      ],
      githubUrl: 'https://github.com/San8616/Real-Estate-CRM',
      liveUrl: 'https://real-estate-d9uu89enf-santhosh-9769.vercel.app/',
    },
    {
      name: 'Smart Container Tracking System (Without GPS Module)',
      category: 'Tracking System Project',
      period: 'Jun. 2025 – Dec. 2025',
      description:
        "An ESP32 and Flutter-based IoT prototype that estimates container locations without a GPS module by scanning nearby Wi-Fi access points and using Google's Geolocation API. The application displays estimated coordinates and location markers on Google Maps through a WebSocket connection, with container ID lookup and manual refresh functionality.",
      technologies: [
        'ESP32',
        'MicroPython',
        'Flutter',
        'Dart',
        'WebSockets',
        'Google Geolocation API',
        'Google Maps',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      name: 'Customer Support Voice Bot Assistant for a Car Service Agency',
      category: 'AI & Workflow Automation Project',
      period: 'Jan. 2026 – May. 2026',
      description:
        'An AI-powered voice assistant for automated customer support and service bookings, integrating n8n for workflow automation, Supabase and PostgreSQL for customer data and conversation history, Chatterbox/ElevenLabs for voice interactions, and a responsive Tailwind CSS UI with Google OAuth.',
      technologies: ['n8n', 'Supabase', 'PostgreSQL', 'Chatterbox', 'ElevenLabs', 'Tailwind CSS', 'Google OAuth'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  certificationsSection: {
    subtitle:
      'Coursework and foundational credentials across cloud, AI, cybersecurity, data science, and networking.',
  },

  certifications: [
    {
      title: 'Python for Data Science',
      issuer: 'NPTEL, IIT Madras',
      date: 'Sep 2024',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/nptel.png',
          alt: 'NPTEL logo',
          width: 332,
          height: 332,
          variant: 'light-square',
        },
        {
          src: '/logos/iit-madras.png',
          alt: 'IIT Madras logo',
          width: 370,
          height: 370,
          variant: 'circle',
        },
      ],
    },
    {
      title: 'AWS Academy Cloud Architecting',
      issuer: 'AWS Academy Graduate',
      date: '2025',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/aws-academy.png',
          alt: 'AWS Academy logo',
          width: 239,
          height: 75,
          variant: 'dark-wide',
        },
      ],
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      date: '2025',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/cisco-netacad.png',
          alt: 'Cisco Networking Academy logo',
          width: 576,
          height: 158,
          variant: 'light-wide',
        },
      ],
    },
    {
      title: 'Introduction to Modern AI',
      issuer: 'Cisco Networking Academy',
      date: '2025',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/cisco-netacad.png',
          alt: 'Cisco Networking Academy logo',
          width: 576,
          height: 158,
          variant: 'light-wide',
        },
      ],
    },
    {
      title: 'Introduction to IoT and Digital Transformation',
      issuer: 'Cisco Networking Academy',
      date: '2025',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/cisco-netacad.png',
          alt: 'Cisco Networking Academy logo',
          width: 576,
          height: 158,
          variant: 'light-wide',
        },
      ],
    },
    {
      title: 'CCNA: Fundamentals of IPv6',
      issuer: 'IPv6 FORUM',
      date: 'May 2024',
      credentialUrl: '',
      logos: [
        {
          src: '/logos/ipv6-forum.png',
          alt: 'IPv6 FORUM logo',
          width: 156,
          height: 127,
          variant: 'light-wide',
        },
      ],
    },
  ],

  contact: {
    heading: 'Get in Touch',
    subheading:
      'Open to entry-level software developer opportunities, internships, and collaborations. Send a message using the form below.',
    web3FormsEndpoint: 'https://api.web3forms.com/submit',
  },
};

