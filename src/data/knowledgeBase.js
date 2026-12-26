// Chatbot knowledge. It is built from the site's data files, so edit those (or add entries here).
import { aboutIntroData as about } from './aboutData.js';
import { featuredPrograms } from './programsData.js';
import { internshipDepartments, internshipFaqs } from './internshipsData.js';
import { contactFaqs } from './contactData.js';

const list = (items) => items.map((i) => i.title.replace(' (Sample Draft)', '')).join(', ');

export const knowledge = [
  { keys: 'about community what who tech mission', answer: `${about.introduction} ${about.mission}` },
  { keys: 'join member signup register', answer: 'To join, send an inquiry from the Contact page and say what you want to learn.' },
  { keys: 'course courses program programs learn', answer: `Proposed courses: ${list(featuredPrograms)}. Schedules are not yet confirmed.` },
  { keys: 'internship internships intern apply', answer: `Proposed internship areas: ${list(internshipDepartments)}. These are not confirmed openings.` },
  { keys: 'activities benefits resources offer workshop mentorship consultation', answer: 'The community covers learning and mentorship, internships, technical workshops, project consultation and peer study.' },
  ...[...internshipFaqs, ...contactFaqs].map((f) => ({ keys: f.question, answer: f.answer.replace(/ \(\/\w+\)/g, '') })),
];

const skip = new Set('the and how can you are for with what does about tell this that have there your'.split(' '));
const words = (s) => (s.toLowerCase().match(/[a-z]{3,}/g) || []).filter((w) => !skip.has(w));

export function localAnswer(question) {
  const q = words(question);
  const best = knowledge
    .map((k) => ({ k, score: q.filter((w) => words(k.keys).includes(w)).length }))
    .sort((a, b) => b.score - a.score)[0];
  return best.score ? best.k.answer : 'I don’t have that information yet. Please ask the team through the Contact page.';
}
