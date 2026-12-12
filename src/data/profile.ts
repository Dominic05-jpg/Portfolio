import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa';
import type { NavItem, SocialLink } from '../types';

export const profile = {
  name: 'Kent Dominic P. Villafuerte',
  firstName: 'Kent',
  location: 'Davao City, Philippines',
  role: 'BS Information Technology Student | Aspiring IT Professional',
  intro:
    "Hi! I'm Kent, a Bachelor of Science in Information Technology student at Holy Cross of Davao College. I'm passionate about technology, programming, and exploring how software can solve real-world problems. I enjoy learning new technologies, building websites, and working on projects that improve my technical skills. I'm particularly interested in IT support, web development, and computer troubleshooting. I'm always eager to learn, improve, and gain more experience in the IT industry.",


  email: 'kvillafuerte172@gmail.com',

 
  avatar: '/images/my%20face.jpg',

  cvUrl: '/cv/Kent-Dominic-Villafuerte-CV%20(1).pdf',
};


export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Dominic05-jpg', icon: FaGithub },
  { label: 'Facebook', href: 'https://www.facebook.com/kent.villafuerte.315/', icon: FaFacebook },
  { label: 'Instagram', href: 'https://www.instagram.com/domskirtz/', icon: FaInstagram },
];

export const navItems: NavItem[] = [
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];
