/*
  Selected Projects Data
  ----------------------
  Edit, add, or remove projects right here!
  - Set `liveUrl` to '' (empty string) if a project does not have a live demo yet.
  - Set `image` to a public path (example: '/images/propnest.png') to show a real
    screenshot instead of the built-in editorial preview graphic.
*/

const projects = [
  {
    id: 'propnest',
    index: '01',
    title: 'PropNest',
    category: 'Full Stack Web Application',
    description:
      'A full-stack web application structured with dedicated Frontend and Backend directories, built with JavaScript and deployed online.',
    technologies: ['JavaScript', 'Frontend', 'Backend'],
    githubUrl: 'https://github.com/Adityatilekar29/PropNest',
    liveUrl: 'https://prop-nest-xi.vercel.app',
    image: '',
    visualType: 'propnest',
    displayLabel: 'prop-nest-xi.vercel.app',
    metaNote: 'Frontend + Backend',
  },
  {
    id: 'cravekart',
    index: '02',
    title: 'Cravekart',
    category: 'Multi-Repo Web Application',
    description:
      'Frontend interface for the Cravekart web application built with React and Vite, paired with separate Backend and Admin repositories on GitHub.',
    technologies: ['JavaScript', 'React.js', 'Vite'],
    githubUrl: 'https://github.com/Adityatilekar29/Cravekart-Frontend',
    liveUrl: 'https://cravekart-frontend.vercel.app',
    image: '',
    visualType: 'cravekart',
    displayLabel: 'cravekart-frontend.vercel.app',
    metaNote: 'Frontend / Backend / Admin',
  },
  {
    id: 'edulearn',
    index: '03',
    title: 'EduLearn',
    category: 'Full Stack Web Application',
    description:
      'A JavaScript web application organized with separate Frontend and Backend folders, focused on building a structured learning platform architecture.',
    technologies: ['JavaScript', 'Frontend', 'Backend'],
    githubUrl: 'https://github.com/Adityatilekar29/EduLearn',
    liveUrl: 'https://edulearn-m9mg.netlify.app/',
    image: '',
    visualType: 'edulearn',
    displayLabel: 'edulearn-m9mg.netlify.app',
    metaNote: 'Frontend + Backend',
  },
  {
    id: 'media-search-app',
    index: '04',
    title: 'Media Search App',
    category: 'Frontend Application',
    description:
      'Media Search App built with React, Redux Toolkit, Tailwind CSS, and external APIs to search, view, and manage photos and videos efficiently.',
    technologies: ['React.js', 'Tailwind CSS', 'External APIs'],
    githubUrl: 'https://github.com/Adityatilekar29/media-search-app',
    liveUrl: '',
    image: '',
    visualType: 'media',
    displayLabel: 'github.com/Adityatilekar29/media-search-app',
    metaNote: 'Photos & Videos Search',
  },
];

export default projects;
