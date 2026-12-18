import { FaBookOpen, FaPaw } from 'react-icons/fa6';
import type { Project } from '../types';

/**
 * Leave `projectUrl` / `repoUrl` empty until the link exists. The button then
 * shows as "not available yet" instead of linking nowhere.
 * Add a thumbnail by putting a file in /public/images and setting `image`.
 */
export const projects: Project[] = [
  {
    title: 'Manual Pet Food Dispenser',
    description:
      'An Arduino-based manual pet food dispenser designed to provide scheduled and controlled feeding for pets. The project also includes a web dashboard for monitoring and controlling the dispenser using an ESP32.',
    tags: ['Arduino', 'ESP32', 'Web dashboard'],
    icon: FaPaw,
    repoUrl: 'https://github.com/Dominic05-jpg/ManualFoodPetfeeder',
  },
  {
    title: 'SONO — System for Organized Notes and Operations',
    description:
      'A shared workspace for organizing divisions, assigning activities, recording attendance, and reviewing logbook entries with follow-up.',
    tags: ['Organization', 'Activities', 'Attendance', 'Logbook'],
    icon: FaBookOpen,
    image: '/images/sono-logo.webp',
    imageAlt: 'SONO logo',
    projectUrl: 'https://sono-logbook.vercel.app/',
  },
];
