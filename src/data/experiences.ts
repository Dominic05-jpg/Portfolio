import type { TimelineEntry } from '../types';

/**
 * Newest entries first.
 *
 * To add real work experience later, add an entry at the top, for example:
 *   {
 *     kind: 'Work',
 *     title: 'IT Support Intern',
 *     place: 'Company name',
 *     period: 'Jun 2027 to Aug 2027',
 *     points: ['What you did', 'What you learned'],
 *   }
 */
export const experiences: TimelineEntry[] = [
  {
    kind: 'Technical experience',
    title: 'Web development and databases',
    place: 'Coursework and self-directed learning',
    period: 'Ongoing',
    points: [
      'Building interfaces with HTML, CSS, JavaScript and React.',
      'Storing data with MySQL.',
    ],
  },
  {
    kind: 'Work experience',
    title: 'Work-Immersion program',
    place: 'Holy Child College of Davao',
    period: 'January 2024 - April 2024',
    points: [
      'Diagnosing and fixing everyday hardware and software problems.',
      'Learning new tools by building small projects and reading documentation.',
    ],
  },
];
