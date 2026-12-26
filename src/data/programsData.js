// src/data/programsData.js

export const programsHeroData = {
  eyebrow: 'Learning & Mentorship',
  heading: 'Build Lasting Technical Skills',
  highlight: 'Technical Skills',
  description:
    'Learning and mentorship at TECH IT COMMUNITY: structured study, guided practice, and student skill development.',
  primaryCta: {
    label: 'Inquire About Programs',
    to: '/contact',
  },
  secondaryCta: {
    label: 'View Workshops',
    to: '/workshops',
  },
};

export const programsIntroData = {
  sectionTitle: 'Structured Paths & Mentorship Support',
  subtitle: 'Empowering Through Skills — clear foundations before complex tooling.',
  introduction:
    'Learning and mentorship at TECH IT COMMUNITY center on core concepts, collaborative review, and realistic project habits rather than unverified shortcuts.',
  supportingDescription:
    'Treat the categories and sample tracks below as editable draft structures until active cohorts, schedules, and enrollment details are confirmed.',
};

export const learningCategories = [
  {
    id: 'web-development',
    title: 'Web Development',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category covering core web architecture, semantic markup, client-server basics, and maintainability.',
    icon: 'Globe',
    skills: ['Semantic HTML', 'CSS Fundamentals', 'HTTP Basics', 'Responsive Design'],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category focused on component interfaces, accessibility, state flow, and modern styling workflows.',
    icon: 'Layout',
    skills: ['JavaScript ES6+', 'React Components', 'Tailwind CSS', 'Accessibility'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category exploring API design, data persistence, validation, and service reliability concepts.',
    icon: 'Server',
    skills: ['REST APIs', 'Database Modeling', 'Error Handling', 'Security Basics'],
  },
  {
    id: 'programming-fundamentals',
    title: 'Programming Fundamentals',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category building algorithmic thinking, control flow, data structures, and debugging habits.',
    icon: 'Terminal',
    skills: ['Logic & Flow', 'Data Structures', 'Debugging', 'Clean Naming'],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category covering version control, modular architecture, testing awareness, and team workflows.',
    icon: 'Code2',
    skills: ['Git Workflows', 'Code Reviews', 'Testing Concepts', 'Documentation'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category centered on information hierarchy, user journeys, wireframing, and design consistency.',
    icon: 'PenTool',
    skills: ['User Flows', 'Wireframes', 'Visual Hierarchy', 'Usability Notes'],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category introducing typography, color systems, layout balance, and export standards.',
    icon: 'Palette',
    skills: ['Typography', 'Color Systems', 'Composition', 'Asset Prep'],
  },
  {
    id: 'digital-skills',
    title: 'Digital Skills',
    categoryLabel: 'Proposed Track',
    description:
      'Proposed category for productivity tooling, technical research, collaboration etiquette, and digital literacy.',
    icon: 'Laptop',
    skills: ['Documentation', 'Async Collaboration', 'File Hygiene', 'Research Skills'],
  },
];

export const featuredPrograms = [
  {
    id: 'web-development-fundamentals',
    title: 'Web Development Fundamentals (Sample Draft)',
    description:
      'Program outline covering how browsers, markup, styling, and client scripts work together.',
    icon: 'Globe',
    category: 'Proposed Program',
    level: 'Beginner',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: true,
    learningOutcomes: [
      'Structure accessible web pages and layouts',
      'Inspect and debug client-side behavior',
      'Organize small multi-file projects',
    ],
    to: '/contact',
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development (Sample Draft)',
    description:
      'Track focusing on reusable UI components, responsive breakpoints, and state clarity.',
    icon: 'Layout',
    category: 'Proposed Program',
    level: 'Intermediate',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: false,
    learningOutcomes: [
      'Build modular, prop-driven interfaces',
      'Apply consistent spacing and focus states',
      'Collaborate through pull-request feedback',
    ],
    to: '/contact',
  },
  {
    id: 'programming-basics',
    title: 'Programming Basics (Sample Draft)',
    description:
      'Introduction to variables, functions, decomposition, and methodical troubleshooting.',
    icon: 'Terminal',
    category: 'Proposed Program',
    level: 'Beginner',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: false,
    learningOutcomes: [
      'Translate problems into step-by-step logic',
      'Read error messages and trace execution',
      'Write clear, readable helper functions',
    ],
    to: '/contact',
  },
  {
    id: 'ui-ux-design-fundamentals',
    title: 'UI/UX Design Fundamentals (Sample Draft)',
    description:
      'Overview of interface clarity, contrast, navigation patterns, and critique habits.',
    icon: 'PenTool',
    category: 'Proposed Program',
    level: 'Beginner',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: false,
    learningOutcomes: [
      'Map user tasks before drawing screens',
      'Maintain consistent typography and tokens',
      'Document design decisions for developers',
    ],
    to: '/contact',
  },
  {
    id: 'software-development-concepts',
    title: 'Software Development Concepts (Sample Draft)',
    description:
      'Curriculum outline for scoping features, managing dependencies, and reviewing code.',
    icon: 'Code2',
    category: 'Proposed Program',
    level: 'Intermediate',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: false,
    learningOutcomes: [
      'Separate data, UI, and business logic',
      'Practice incremental commits and notes',
      'Evaluate trade-offs during planning',
    ],
    to: '/consultation',
  },
  {
    id: 'digital-skills-development',
    title: 'Digital Skills Development (Sample Draft)',
    description:
      'Track supporting everyday technical communication, organization, and self-paced study.',
    icon: 'Laptop',
    category: 'Proposed Program',
    level: 'Beginner',
    duration: '[TBD — Editable]',
    mode: '[Mode TBD]',
    featured: false,
    learningOutcomes: [
      'Maintain structured notes and checklists',
      'Communicate technical blockers clearly',
      'Adopt safe digital workflow habits',
    ],
    to: '/workshops',
  },
];

export const mentorshipBenefits = [
  {
    id: 'guided-learning',
    title: 'Guided Learning',
    description:
      'Follow prioritized topic sequences that help prevent getting lost in disconnected tutorials.',
    icon: 'Compass',
  },
  {
    id: 'practical-skill-development',
    title: 'Practical Skill Development',
    description:
      'Reinforce concepts through exercises, reviews, and iterative refinement.',
    icon: 'Wrench',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description:
      'Build confidence diagnosing root causes instead of copying unverified snippets.',
    icon: 'Lightbulb',
  },
  {
    id: 'project-based-learning',
    title: 'Project-Based Learning',
    description:
      'Connect individual techniques to cohesive builds with clear scope boundaries.',
    icon: 'FolderKanban',
  },
  {
    id: 'peer-collaboration',
    title: 'Peer Collaboration',
    description:
      'Exchange questions, perspectives, and constructive reviews with fellow learners.',
    icon: 'Users',
  },
  {
    id: 'continuous-improvement',
    title: 'Continuous Improvement',
    description:
      'Develop sustainable study rhythms that adapt as tools and goals evolve.',
    icon: 'TrendingUp',
  },
];

export const learningProcess = [
  {
    step: 1,
    title: 'Explore Learning Areas',
    description:
      'Review proposed categories and identify which domains match your current curiosity and goals.',
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Choose a Learning Path',
    description:
      'Select an editable focus area and confirm any active cohort details with the organization.',
    icon: 'Route',
  },
  {
    step: 3,
    title: 'Develop Practical Skills',
    description:
      'Practice core mechanics through guided tasks, documentation, and feedback loops.',
    icon: 'BookOpen',
  },
  {
    step: 4,
    title: 'Work on Projects',
    description:
      'Apply what you learn to scoped builds and discuss architecture choices where helpful.',
    icon: 'Code2',
  },
  {
    step: 5,
    title: 'Improve and Grow',
    description:
      'Reflect on outcomes, refine weak spots, and decide on next steps across workshops or internships.',
    icon: 'CheckCircle2',
  },
];

export const programsFaqs = [
  {
    id: 'programs-focus',
    question: 'What learning programs does TECH IT COMMUNITY focus on?',
    answer:
      'The organization focuses on foundational web, software, design, and digital skill areas; the items listed here are editable draft categories rather than confirmed active courses.',
  },
  {
    id: 'who-can-participate',
    question: 'Who can participate?',
    answer:
      'Students, beginners, and self-directed learners interested in structured skill building can inquire, subject to any cohort criteria confirmed by the team.',
  },
  {
    id: 'previous-knowledge',
    question: 'Do I need previous technical knowledge?',
    answer:
      'Starter tracks are framed for beginners, while intermediate outlines assume basic familiarity; exact prerequisites depend on the specific offering.',
  },
  {
    id: 'online-availability',
    question: 'Are programs available online?',
    answer:
      'Delivery formats (online, in-person, or hybrid) are marked as editable placeholders here and should be confirmed for each active initiative.',
  },
  {
    id: 'mentorship-included',
    question: 'Is mentorship included?',
    answer:
      'Mentorship support is a core focus of TECH IT COMMUNITY, though exact session formats, frequency, and availability vary and are not guaranteed.',
  },
  {
    id: 'program-availability',
    question: 'How can I learn about program availability?',
    answer:
      'Check for updates published by the team or reach out through the Contact page (/contact) to ask about current schedules and capacity.',
  },
  {
    id: 'contact-organization',
    question: 'How can I contact the organization?',
    answer:
      'Use the Contact route (/contact) for general questions, or explore /consultation for project-specific guidance.',
  },
];

export const programsCTA = {
  heading: 'Want to Discuss a Learning Path?',
  description:
    'Contact TECH IT COMMUNITY to ask about current initiatives, or review project guidance and internship pathways.',
  buttonText: 'Contact Us',
  to: '/contact',
};