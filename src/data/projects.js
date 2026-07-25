/**
 * projects.js
 * Project showcase. Both entries are real, with verified GitHub repos.
 * TODO: add screenshots at the `image` paths (drop files in /public/projects)
 *       for the nicest cards — an elegant mock preview shows until then.
 */
export const projects = [
  {
    id: 'jobify',
    title: 'Jobify',
    subtitle: 'Online Job Portal',
    category: 'Full-Stack Web App',
    featured: true,
    description:
      'A full-stack job portal where seekers browse and apply for roles while recruiters post and manage openings — with secure authentication, role-based access, and dedicated dashboards for each side.',
    features: [
      'Secure login & registration with role-based access for seekers and recruiters',
      'Recruiter dashboard to post, update & delete job listings',
      'Job search, filtering, and one-click application submission',
      'Responsive React + Redux UI over a Spring Boot & MongoDB backend',
    ],
    stack: ['React', 'Redux', 'JavaScript', 'Tailwind CSS', 'Spring Boot', 'Java', 'MongoDB'],
    image: '/projects/jobify.png',
    links: {
      github: 'https://github.com/Hkkale/Job-Portal',
      demo: 'https://jobify-frontend-qbq9.onrender.com/',
    },
    isPlaceholder: false,
  },
  {
    id: 'chat-application',
    title: 'Chat Application',
    subtitle: 'Real-Time Messaging',
    category: 'Full-Stack Web App',
    featured: false,
    description:
      'A full-stack real-time chat app with WebSocket-powered messaging — a Spring Boot backend and a React frontend, persisted in MongoDB and containerized with Docker.',
    features: [
      'Real-time messaging over WebSocket (Spring Boot 3, Java 21)',
      'React chat interface with a clean, responsive layout',
      'MongoDB persistence for users and messages',
      'Dockerized backend for straightforward deployment',
    ],
    stack: ['React', 'JavaScript', 'Spring Boot', 'Java', 'WebSocket', 'MongoDB', 'Docker'],
    image: '/projects/chat-application.png',
    links: {
      github: 'https://github.com/Hkkale/Chat-Application',
      demo: '', // no public demo yet
    },
    isPlaceholder: false,
  },
]
