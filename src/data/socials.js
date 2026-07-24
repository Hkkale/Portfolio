/**
 * socials.js
 * Social / external profile links.
 *
 * TODO: Replace the placeholder URLs (marked below) with your real profiles.
 * The resume lists GitHub, LinkedIn, HackerRank & LeetCode presence but does
 * not include the full URLs — confirm and update these.
 */
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'
import { FiMail } from 'react-icons/fi'

export const socials = [
  {
    name: 'GitHub',
    // TODO: replace with your actual GitHub profile URL
    href: 'https://github.com/hitendrakale',
    handle: '@hitendrakale',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    // TODO: replace with your actual LinkedIn profile URL
    href: 'https://www.linkedin.com/in/hitendrakale',
    handle: 'in/hitendrakale',
    icon: FaLinkedinIn,
  },
  {
    name: 'LeetCode',
    // TODO: replace with your actual LeetCode profile URL
    href: 'https://leetcode.com/hitendrakale',
    handle: '100+ solved',
    icon: SiLeetcode,
  },
  {
    name: 'HackerRank',
    // TODO: replace with your actual HackerRank profile URL
    href: 'https://www.hackerrank.com/hitendrakale',
    handle: 'Top 5% · Java',
    icon: SiHackerrank,
  },
  {
    name: 'Email',
    href: 'mailto:hitendrakale000@gmail.com',
    handle: 'hitendrakale000@gmail.com',
    icon: FiMail,
  },
]
