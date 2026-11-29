import { FaJava } from 'react-icons/fa';
import {
  SiCplusplus,
  SiCss,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiReact,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import type { TechCategory } from '../types';

export const techStack: TechCategory[] = [
  {
    title: 'Programming languages',
    items: [
      { name: 'Java', icon: FaJava, color: '#f89820' },
      { name: 'C++', icon: SiCplusplus, color: '#5b9bd5' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'PHP', icon: SiPhp, color: '#8892bf' },
    ],
  },
  {
    title: 'Web development',
    items: [
      { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS', icon: SiCss, color: '#2d9be0' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'MySQL', icon: SiMysql, color: '#5aa0c8' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffca28' },
    ],
  },
  {
    title: 'Development tools',
    items: [
      { name: 'Visual Studio Code', icon: VscVscode, color: '#23a9f2' },
      { name: 'GitHub', icon: SiGithub, color: '#f0f0f0' },
      { name: 'Figma', icon: SiFigma, color: '#a259ff' },
    ],
  },
];
