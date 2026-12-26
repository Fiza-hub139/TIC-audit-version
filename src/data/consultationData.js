// src/data/consultationData.js

export const consultationHeroData = {
  eyebrow: 'Project Consultation',
  heading: 'Clarity Before You Build',
  highlight: 'Clarity',
  description:
    'Editable consultation overview for TECH IT COMMUNITY — supporting students, learners, and project builders with structured technical guidance.',
  primaryCta: {
    label: 'Request Consultation',
    to: '/contact',
  },
  secondaryCta: {
    label: 'Explore Programs',
    to: '/programs',
  },
};

export const consultationIntroData = {
  sectionTitle: 'Structured Guidance for Real Projects',
  subtitle: 'Empowering Through Skills — from initial scope to practical next steps.',
  introduction:
    'Project consultation at TECH IT COMMUNITY is designed to help learners and emerging builders organize ideas, evaluate trade-offs, and establish a realistic development direction.',
  supportingDescription:
    'Replace these placeholder descriptions with your organization’s active session formats, intake guidelines, and team notes as they are confirmed.',
};

export const consultationServices = [
  {
    id: 'web-development-consultation',
    title: 'Web Development Consultation',
    description:
      'Proposed category for discussing frontend architecture, routing, responsive layouts, and maintainability.',
    icon: 'Globe',
    features: [
      'Component structure review',
      'Responsive layout feedback',
      'Accessibility and UX checks',
    ],
  },
  {
    id: 'software-project-guidance',
    title: 'Software Project Guidance',
    description:
      'Proposed category for academic, capstone, or community software initiatives needing structured direction.',
    icon: 'Code2',
    features: [
      'Repository and module organization',
      'Milestone breakdown',
      'Codebase readiness notes',
    ],
  },
  {
    id: 'ui-ux-design-guidance',
    title: 'UI/UX Design Guidance',
    description:
      'Proposed category for improving user flows, visual hierarchy, and consistency across screens.',
    icon: 'Layout',
    features: [
      'Navigation and layout review',
      'Design-system alignment',
      'Mobile usability observations',
    ],
  },
  {
    id: 'technical-problem-solving',
    title: 'Technical Problem Solving',
    description:
      'Proposed category for troubleshooting recurring bugs, integration blockers, and workflow bottlenecks.',
    icon: 'Wrench',
    features: [
      'Root-cause discussion',
      'Debugging strategy suggestions',
      'Testing and verification ideas',
    ],
  },
  {
    id: 'project-planning',
    title: 'Project Planning',
    description:
      'Proposed category for defining MVP boundaries, task sequencing, and team coordination practices.',
    icon: 'ClipboardList',
    features: [
      'Scope prioritization',
      'Risk identification',
      'Documentation checklists',
    ],
  },
  {
    id: 'technology-selection',
    title: 'Technology Selection',
    description:
      'Proposed category for comparing frameworks, libraries, and tooling suited to project constraints.',
    icon: 'Layers',
    features: [
      'Trade-off comparisons',
      'Team skill-fit considerations',
      'Long-term maintenance notes',
    ],
  },
];

export const consultationBenefits = [
  {
    id: 'technical-direction',
    title: 'Technical Direction',
    description:
      'Gain a clearer perspective on architecture choices and practical implementation priorities.',
    icon: 'Compass',
  },
  {
    id: 'better-project-planning',
    title: 'Better Project Planning',
    description:
      'Break broad ideas into manageable phases, deliverables, and review checkpoints.',
    icon: 'CalendarCheck',
  },
  {
    id: 'learning-through-practical-guidance',
    title: 'Learning Through Practical Guidance',
    description:
      'Understand the reasoning behind recommendations so you can apply lessons to future builds.',
    icon: 'GraduationCap',
  },
  {
    id: 'improved-problem-solving',
    title: 'Improved Problem-Solving',
    description:
      'Develop repeatable diagnostic habits for isolating issues and validating fixes.',
    icon: 'Lightbulb',
  },
  {
    id: 'development-support',
    title: 'Development Support',
    description:
      'Connect consultation insights with broader community learning paths, workshops, or mentorship.',
    icon: 'Users',
  },
];

export const consultationProcess = [
  {
    step: 1,
    title: 'Submit Your Request',
    description:
      'Share your project summary, goals, current stage, and specific questions through the contact channel.',
    icon: 'Send',
  },
  {
    step: 2,
    title: 'Understand Project Requirements',
    description:
      'Clarify objectives, constraints, target users, and existing technical context before recommending options.',
    icon: 'Search',
  },
  {
    step: 3,
    title: 'Discuss Possible Solutions',
    description:
      'Review candidate approaches, trade-offs, and practical next steps aligned with your team’s capacity.',
    icon: 'MessageSquare',
  },
  {
    step: 4,
    title: 'Receive Project Guidance',
    description:
      'Walk away with organized notes and recommended action items to guide your ongoing work.',
    icon: 'CheckCircle2',
  },
];

export const consultationFaqs = [
  {
    id: 'what-is-consultation',
    question: 'What is project consultation?',
    answer:
      'It is an advisory discussion focused on scoping, technical choices, structure, and problem-solving for educational or technology projects.',
  },
  {
    id: 'who-can-request',
    question: 'Who can request consultation?',
    answer:
      'Students, self-taught learners, and project contributors looking for structured feedback can submit a request, subject to current community capacity.',
  },
  {
    id: 'project-types',
    question: 'What project types can be discussed?',
    answer:
      'Common topics include web applications, UI/UX structure, planning workflows, and technology selection; update the service list to reflect active offerings.',
  },
  {
    id: 'how-to-submit',
    question: 'How can someone submit a request?',
    answer:
      'Use the Contact page to share your project context, goals, and key questions so the team can review what information is needed.',
  },
  {
    id: 'technical-knowledge-required',
    question: 'Is technical knowledge required?',
    answer:
      'Basic familiarity with your idea or problem statement is helpful, though you do not need every architectural answer settled before reaching out.',
  },
  {
    id: 'how-to-contact',
    question: 'How can someone contact the organization?',
    answer:
      'Visit the Contact route (/contact) or use the organization contact details configured in the site footer.',
  },
];

export const consultationCTA = {
  heading: 'Ready to Discuss Your Project?',
  description:
    'Send your project summary and questions via our contact page to start an editable consultation inquiry.',
  buttonText: 'Go to Contact',
  to: '/contact',
};