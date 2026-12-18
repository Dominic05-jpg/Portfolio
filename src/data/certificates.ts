import type { Certificate } from '../types';

/**
 * Add or remove certificates here without changing the section component:
 *   - put the image in /public/images (for example /images/web-dev-cert.jpg)
 *   - set `title`, `issuer`, `image` and, if you have one, `url`
 * Entries with no `image` show a placeholder. Delete or add entries freely.
 */
export const certificates: Certificate[] = [
  {
    title: 'Educational Tour Certificate of Completion',
    issuer: 'World of Adventures Travel and Tours',
    category: 'Educational Tour',
    description: 'Awarded for completing the educational tour in Davao City on November 24, 2026.',
    image: '/images/cert.jpg',
  },
];
