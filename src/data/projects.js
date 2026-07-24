/**
 * projects.js
 * Project showcase. `Jobify` is drawn directly from the resume.
 *
 * The two entries flagged `isPlaceholder: true` are scaffolding so the grid
 * looks complete — they render with a visible "Placeholder" badge.
 * TODO: Replace or delete the placeholders, and add your real GitHub / demo
 *       links + a screenshot at the `image` path (drop files in /public/projects).
 */
export const projects = [
  {
    id: 'jobify',
    title: 'Jobify',
    subtitle: 'Online Job Portal',
    category: 'Full-Stack Web App',
    featured: true,
    description:
      'A secure, full-stack job portal connecting candidates and recruiters — with JWT authentication, role-based access control, and thousands of listings served from MongoDB.',
    features: [
      'JWT authentication & role-based access control for 1,000+ users',
      '15+ responsive UI components built with Mantine UI & Tailwind CSS',
      '10,000+ job listings and 5,000+ profiles on optimized MongoDB queries',
      'Spring Security + JPA managing 3+ distinct user roles',
    ],
    stack: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Mantine UI',
      'Spring Boot',
      'MongoDB',
      'Spring Security',
      'JWT',
    ],
    // TODO: add /public/projects/jobify.png (a fallback UI is shown if missing)
    image: '/projects/jobify.png',
    links: {
      github: '', // TODO: add GitHub repo URL
      demo: '', // TODO: add live demo URL
    },
    isPlaceholder: false,
  },

  // ---- Placeholders below — replace with your real work ----
  {
    id: 'placeholder-api',
    title: 'REST API Service',
    subtitle: 'Spring Boot Backend',
    category: 'Backend',
    featured: false,
    description:
      'Placeholder card — swap in one of your Spring Boot / microservice projects. Great spot for an API-heavy build that shows off clean architecture and testing.',
    features: [
      'Layered Spring Boot architecture with JPA/Hibernate',
      'Documented, versioned REST endpoints',
      'Postman collection & integration tests',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Docker'],
    image: '/projects/placeholder-api.png',
    links: { github: '', demo: '' },
    isPlaceholder: true,
  },
  {
    id: 'placeholder-dashboard',
    title: 'React Dashboard',
    subtitle: 'Frontend Interface',
    category: 'Frontend',
    featured: false,
    description:
      'Placeholder card — add a polished React project here (a dashboard, tool, or client site) to showcase your front-end and UI/UX strengths.',
    features: [
      'Component-driven React architecture',
      'Responsive layouts with Tailwind CSS',
      'Data fetching from REST APIs',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Material-UI'],
    image: '/projects/placeholder-dashboard.png',
    links: { github: '', demo: '' },
    isPlaceholder: true,
  },
]
