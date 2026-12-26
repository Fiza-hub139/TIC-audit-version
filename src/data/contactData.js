// src/data/contactData.js

export const contactHeroData = {
  eyebrow: 'Contact Us',
  heading: 'Connect With TECH IT COMMUNITY',
  highlight: 'TECH IT COMMUNITY',
  description:
    'Reach out to discuss programs, internships, project consultation, workshops, or general community questions.',
  primaryCta: {
    label: 'Send a Message',
    to: '/contact',
  },
  secondaryCta: {
    label: 'Explore Programs',
    to: '/programs',
  },
};

export const contactIntroData = {
  sectionTitle: 'Start a Conversation',
  subtitle: 'Empowering Through Skills — clear communication for learners and teams.',
  introduction:
    'Whether you are exploring structured learning tracks or planning a technical inquiry, our contact channels are organized to help route your message appropriately.',
  supportingDescription:
    'Replace placeholder details in this file with your verified organization contact channels before launching publicly.',
};

export const contactInformation = {
  email: {
    label: 'Email Address',
    value: '[Organization Email]',
    href: '',
    status: 'placeholder',
  },
  phone: {
    label: 'Phone Number',
    value: '[Organization Phone]',
    href: '',
    status: 'placeholder',
  },
  location: {
    label: 'Organization Location',
    value: '[Organization Location]',
    status: 'placeholder',
  },
  officeHours: {
    label: 'Office Hours',
    value: '[Office Hours Not Yet Confirmed]',
    status: 'unavailable',
  },
};

export const contactMethods = [
  {
    id: 'email',
    title: 'Email',
    description: 'Send written questions, program inquiries, or project summaries.',
    icon: 'Mail',
    value: '[Organization Email]',
    link: '',
    isAvailable: false,
  },
  {
    id: 'phone',
    title: 'Phone',
    description: 'Speak with the team if a direct voice channel is configured.',
    icon: 'Phone',
    value: '[Organization Phone]',
    link: '',
    isAvailable: false,
  },
  {
    id: 'location',
    title: 'Location',
    description: 'Physical hub or regional reference once confirmed for public display.',
    icon: 'MapPin',
    value: '[Organization Location]',
    link: '',
    isAvailable: false,
  },
  {
    id: 'community',
    title: 'Community Contact',
    description: 'Explore learning tracks, workshops, and mentorship pathways before reaching out.',
    icon: 'Users',
    value: 'Browse Programs',
    link: '/programs',
    isAvailable: true,
  },
];

export const contactFormData = {
  heading: 'Send an Inquiry',
  description:
    'Share your details and select the topic that best matches your question. Replace placeholder copy as needed.',
  fields: {
    name: {
      label: 'Full Name',
      placeholder: 'Enter your full name',
    },
    email: {
      label: 'Email Address',
      placeholder: 'Enter your email address',
    },
    subject: {
      label: 'Subject',
      placeholder: 'Brief summary of your inquiry',
    },
    service: {
      label: 'Topic / Service',
      placeholder: 'Select a topic',
      options: [
        { value: 'learning-mentorship', label: 'Learning & Mentorship' },
        { value: 'internship-opportunities', label: 'Internship Opportunities' },
        { value: 'project-consultation', label: 'Project Consultation' },
        { value: 'technical-workshops', label: 'Technical Workshops' },
        { value: 'general-inquiry', label: 'General Inquiry' },
      ],
    },
    message: {
      label: 'Message',
      placeholder: 'Provide relevant context, goals, or questions...',
    },
  },
  submitLabel: 'Submit Inquiry',
  successMessage:
    '[Placeholder] Your inquiry has been prepared. Connect this form to your backend or email handler.',
  validation: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    serviceRequired: 'Please select a topic before submitting.',
    messageTooShort: 'Please include a short message so the team has context.',
  },
};

export const contactFaqs = [
  {
    id: 'how-to-contact',
    question: 'How can I contact TECH IT COMMUNITY?',
    answer:
      'Use the inquiry details on this page once your official email, phone, or hub information is configured, or submit a message through the contact form.',
  },
  {
    id: 'ask-about-programs',
    question: 'How can I ask about learning programs?',
    answer:
      'Review the Programs page (/programs) for current tracks, then send a Learning & Mentorship inquiry with your background and goals.',
  },
  {
    id: 'inquire-about-internships',
    question: 'How can I inquire about internships?',
    answer:
      'Check the Internships page (/internships) for available information and reach out under Internship Opportunities to ask about current openings or timelines.',
  },
  {
    id: 'request-consultation',
    question: 'How can I request project consultation?',
    answer:
      'Visit the Consultation page (/consultation) to see proposed guidance areas, then submit your project summary and key questions via the contact form.',
  },
  {
    id: 'participate-in-workshops',
    question: 'How can I participate in workshops?',
    answer:
      'Browse the Workshops page (/workshops) for session topics and contact the organization under Technical Workshops for participation details.',
  },
];

export const contactCTA = {
  heading: 'Explore Our Initiatives While You Wait',
  description:
    'Review upcoming learning pathways, workshops, and consultation areas across TECH IT COMMUNITY.',
  buttonText: 'View Workshops',
  to: '/workshops',
};

export const socialLinks = [
  {
    id: 'facebook',
    platform: 'Facebook',
    icon: 'Facebook',
    url: '',
    placeholder: '[Facebook URL]',
    enabled: false,
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    icon: 'Instagram',
    url: '',
    placeholder: '[Instagram URL]',
    enabled: false,
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    icon: 'Linkedin',
    url: '',
    placeholder: '[LinkedIn URL]',
    enabled: false,
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    icon: 'Youtube',
    url: '',
    placeholder: '[YouTube URL]',
    enabled: false,
  },
  {
    id: 'github',
    platform: 'GitHub',
    icon: 'Github',
    url: '',
    placeholder: '[GitHub URL]',
    enabled: false,
  },
];