/**
 * achievements.js
 * Certifications + honors. All entries are taken directly from the resume.
 * `category` is used to group them in the UI.
 */
import { FaJava } from 'react-icons/fa6'
import { SiSpringboot, SiHackerrank, SiLeetcode } from 'react-icons/si'
import { TbTrophy } from 'react-icons/tb'

export const achievements = [
  // --- Certifications ---
  {
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: 'Oct 2022',
    category: 'Certification',
    icon: FaJava,
    accent: '#f89820',
  },
  {
    title: 'Java Full Stack Development',
    issuer: 'ARC Technologies · Training Program',
    date: 'Nov 2024',
    category: 'Certification',
    icon: SiSpringboot,
    accent: '#6db33f',
  },

  // --- Honors & Achievements ---
  {
    title: 'Top 5% in Java',
    issuer: 'HackerRank · Golden Badge',
    date: '',
    metric: 'Top 5%',
    category: 'Honor',
    icon: SiHackerrank,
    accent: '#2ec866',
  },
  {
    title: '91 Percentile — MAH-MCA-CET',
    issuer: 'State-level entrance exam',
    date: '',
    metric: '91%ile',
    category: 'Honor',
    icon: TbTrophy,
    accent: '#f5b301',
  },
  {
    title: '100+ DSA Problems Solved',
    issuer: 'LeetCode',
    date: '',
    metric: '100+',
    category: 'Honor',
    icon: SiLeetcode,
    accent: '#ffa116',
  },
]
