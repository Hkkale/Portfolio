/**
 * profile.js
 * Core identity + narrative content. Edit here to update the hero, about,
 * SEO metadata, and contact details across the whole site.
 */

export const profile = {
  name: 'Hitendra Kale',
  firstName: 'Hitendra',
  lastName: 'Kale',
  initials: 'HK',

  // Primary headline shown in the hero
  title: 'Full-Stack Developer',

  // Rotating roles for the hero typing effect (all truthful to the resume)
  roles: [
    'Full-Stack Developer',
    'Java & Spring Boot Engineer',
    'React Front-End Developer',
    'REST API Builder',
  ],

  // One-line positioning statement
  tagline:
    'I build scalable web applications and clean REST APIs with Java, Spring Boot & React.',

  // Longer summary (improved wording, faithful to resume)
  summary:
    'Full-stack developer specializing in Java, Spring Boot, and React. I design scalable web applications and clean RESTful APIs, with a focus on performance, maintainable architecture, and thoughtful user experience.',

  // Contact
  email: 'hitendrakale000@gmail.com',
  phone: '+91 86573 72241',
  phoneRaw: '+918657372241',
  location: 'Nagpur, Maharashtra, India',

  // Availability badge in the hero (edit/remove freely)
  availability: 'Open to new opportunities',
  available: true,

  // Public asset paths — drop your files into /public with these names.
  // TODO: Add your resume PDF to /public/Hitendra_Kale_Resume.pdf
  resumeUrl: '/Hitendra_Kale_Resume.pdf',
  // TODO: Add your professional photo to /public/profile.jpg
  avatar: '/profile.jpg',
}

/**
 * Narrative blocks for the About section.
 */
export const about = {
  // Intro paragraphs (rendered in order)
  intro: [
    "I'm a full-stack developer from Nagpur who enjoys turning complex requirements into fast, reliable products. My core is the Java + Spring Boot ecosystem on the backend, paired with a modern React and Tailwind front-end.",
    'From designing RESTful APIs and modeling databases to building responsive interfaces and optimizing front-end performance, I care about the whole stack — and about writing code that the next developer (often future me) will thank me for.',
  ],

  // What I'm good at — surfaced as strength cards
  strengths: [
    {
      title: 'Scalable Backends',
      description:
        'Spring Boot services with clean layering, JPA/Hibernate persistence, and well-modeled MySQL & MongoDB schemas.',
    },
    {
      title: 'RESTful API Design',
      description:
        'Consistent, well-documented REST endpoints with authentication, role-based access, and thorough Postman testing.',
    },
    {
      title: 'Modern Front-Ends',
      description:
        'Responsive, accessible UIs in React, Tailwind CSS, and Material-UI — with an eye for detail and performance.',
    },
    {
      title: 'Secure by Default',
      description:
        'JWT authentication and Spring Security with role-based authorization baked into the architecture.',
    },
  ],

  // Short "what drives me" statement
  passion:
    'I love the moment an API contract, a database schema, and a polished UI finally click together into something people actually use. Learning never stops — every project leaves me a sharper engineer.',

  // Career objective (truthful, forward-looking)
  objective:
    'Seeking to grow as a full-stack engineer on a team that ships meaningful products, values clean architecture, and pushes me to keep raising the bar.',
}
