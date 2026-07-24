/**
 * skills.js
 * Skills grouped into categories for the animated Skills section.
 *
 * `level` (0–100) drives the progress indicators. These are self-assessed for
 * the UI — tune them freely; they are not claimed as certifications.
 * `color` tints each icon's glow. `icon` is a react-icons component.
 */
import { FaJava, FaGithub, FaDocker } from 'react-icons/fa6'
import {
  SiJavascript,
  SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiMui,
  SiSpringboot,
  SiSpringsecurity,
  SiHibernate,
  SiMysql,
  SiMongodb,
  SiGit,
  SiPostman,
  SiJsonwebtokens,
} from 'react-icons/si'
import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiTool,
  FiZap,
  FiGrid,
  FiCpu,
  FiRefreshCw,
  FiCheckCircle,
  FiShare2,
} from 'react-icons/fi'

export const skillCategories = [
  {
    name: 'Languages',
    icon: FiCode,
    blurb: 'Core problem-solving toolkit',
    skills: [
      { name: 'Core Java', level: 92, icon: FaJava, color: '#f89820' },
      { name: 'Advanced Java', level: 85, icon: FaJava, color: '#f89820' },
      { name: 'JavaScript (ES6+)', level: 85, icon: SiJavascript, color: '#f7df1e' },
      { name: 'C++', level: 72, icon: SiCplusplus, color: '#5b96d1' },
    ],
  },
  {
    name: 'Frontend',
    icon: FiLayout,
    blurb: 'Responsive, accessible interfaces',
    skills: [
      { name: 'React.js', level: 88, icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'HTML5', level: 92, icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS3', level: 88, icon: SiCss, color: '#3d8fd1' },
      { name: 'Material-UI', level: 80, icon: SiMui, color: '#3aa0ff' },
    ],
  },
  {
    name: 'Backend',
    icon: FiServer,
    blurb: 'Scalable services & APIs',
    skills: [
      { name: 'Spring Boot', level: 90, icon: SiSpringboot, color: '#6db33f' },
      { name: 'REST APIs', level: 88, icon: FiShare2, color: '#7c6cff' },
      { name: 'Microservices', level: 72, icon: FiGrid, color: '#22d3ee' },
      { name: 'Spring Security', level: 80, icon: SiSpringsecurity, color: '#6db33f' },
      { name: 'JPA / Hibernate', level: 82, icon: SiHibernate, color: '#8aa2ac' },
    ],
  },
  {
    name: 'Database',
    icon: FiDatabase,
    blurb: 'Modeling & optimized queries',
    skills: [
      { name: 'MySQL', level: 85, icon: SiMysql, color: '#4479a1' },
      { name: 'MongoDB', level: 78, icon: SiMongodb, color: '#47a248' },
    ],
  },
  {
    name: 'Tools & Platforms',
    icon: FiTool,
    blurb: 'The daily workflow',
    skills: [
      { name: 'Git', level: 88, icon: SiGit, color: '#f05032' },
      { name: 'GitHub', level: 88, icon: FaGithub, color: '#c9c9d4' },
      { name: 'Docker', level: 70, icon: FaDocker, color: '#2496ed' },
      { name: 'Postman', level: 85, icon: SiPostman, color: '#ff6c37' },
      { name: 'VS Code', level: 88, icon: FiCode, color: '#3aa0ff' },
      { name: 'IntelliJ IDEA', level: 82, icon: FiCpu, color: '#fe466c' },
    ],
  },
  {
    name: 'Concepts',
    icon: FiZap,
    blurb: 'How I build & ship',
    skills: [
      { name: 'Agile', level: 82, icon: FiRefreshCw, color: '#22d3ee' },
      { name: 'JWT Auth', level: 84, icon: SiJsonwebtokens, color: '#d63aff' },
      { name: 'API Testing', level: 82, icon: FiCheckCircle, color: '#7c6cff' },
    ],
  },
]

/** Flat list of headline tech, used by the hero marquee / floating icons. */
export const marqueeTech = [
  { name: 'Java', icon: FaJava, color: '#f89820' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f' },
  { name: 'React', icon: SiReact, color: '#61dafb' },
  { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
  { name: 'Spring Security', icon: SiSpringsecurity, color: '#6db33f' },
  { name: 'Hibernate', icon: SiHibernate, color: '#8aa2ac' },
  { name: 'Docker', icon: FaDocker, color: '#2496ed' },
  { name: 'Git', icon: SiGit, color: '#f05032' },
  { name: 'Postman', icon: SiPostman, color: '#ff6c37' },
]
