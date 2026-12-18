import type { JournalEntry } from '../types';

/**
 * Add or remove journal topics here without changing the section component.
 * Set `date` (YYYY-MM-DD) when an entry is ready to publish.
 * Entries with no `date` show "Coming soon".
 */
export const journal: JournalEntry[] = [

  {
    title: 'PLDT VITRO: Data Center Learnings',
    excerpt:
      'Visiting PLDT VITRO was a great experience because I got to see how a data center operates. I learned how servers, networking equipment, and security systems work together to keep data and online services running. It was interesting to see the actual facilities instead of just learning about them in school.\n\nThe visit helped me understand how important data centers are in our everyday lives. It also gave me a better appreciation of the IT professionals who maintain these systems.',
    category: 'Industry visit',
    date: '2026-11-24',
    images: [
      '/images/vitro%201.jpg',
      '/images/vitro%202.jpg',
      '/images/vitro%203.jpg',
      '/images/PLDT%20VITRO.jpg',
    ],
  },
  {
    title: 'Jairosoft JIT: Industry Insights',
    excerpt:
      'Our visit to Jairosoft JIT was a great learning experience because we were introduced to different tools and technologies used in the IT industry. One lesson I found interesting was how to use AI more effectively. I realized that AI is not just something I can use to generate answers or code, but also a tool that can help me understand problems, improve my ideas, and make my work easier when used properly.\n\nWe were also introduced to Bubble.io, which caught my interest because it allows us to build applications without having to write everything from scratch. As someone who is still learning web development, I found it interesting to see how much can be created with this platform. These lessons gave me new ideas and made me more excited to explore different ways of developing applications.',
    category: 'Industry visit',
    date: '2026-11-24',
    images: [
      '/images/jai%201.jpg',
      '/images/jai%202.jpg',
      '/images/jai%203.jpg',
      '/images/JAIROSOFT.jpg',
    ],
  },
  {
    title: 'Davao City Central Communication and Emergency Response Center',
    excerpt:
      'During our visit, I learned how they handle emergency reports and coordinate with different response teams. I found it interesting how technology and communication help them respond to situations quickly and efficiently.\n\nThis experience made me realize how important their work is in keeping the community safe. It also showed me that technology is not only for convenience but can also be used to help people and save lives.',
    category: 'Public service',
    date: '2026-11-24',
    images: ['/images/DC1.jpg', '/images/DC2.jpg', '/images/DC3.jpg', '/images/DISASTER.jpg'],
  },
  {
    title: 'Public Safety and Security Office',
    excerpt:
      'Our visit to the Public Safety and Security Office helped me understand their role in maintaining peace and order in Davao City. I learned about their responsibilities and how they work with other offices to ensure the safety of the public.\n\nWhat stood out to me was the importance of teamwork, discipline, and proper coordination. The visit made me appreciate the people who work behind the scenes to protect the community and showed me how technology can also support public safety.',
    category: 'Public service',
    date: '2026-11-24',
    images: [
      '/images/PSSO1.jpg',
      '/images/PSSO2.jpg',
      '/images/PSSO3.jpg',
      '/images/PSSO%20JOURNAL.jpg',
    ],
  },
];
