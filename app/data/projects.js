// My projects, one object for each card.
// "background" is the colour behind the logo. "logoSize" is the logo's height inside the picture.
// "categories" are the filter buttons that show this project.
export const projects = [
  {
    title: 'Real-Time Object Color Identifier',
    role: 'UI/UX Designer · School project',
    text: 'A Python + OpenCV webcam app that names the colours on an object in plain words, with RGB and HEX values — an assistive tool for people with colour vision deficiency.',
    tags: ['Python', 'OpenCV', 'JavaScript'],
    categories: ['Web', 'Design', 'School'],
    link: 'https://color-identifier-cv.onrender.com/',
    logo: { src: '/images/color-identifier.svg', alt: 'Color Identifier logo', width: 95, height: 95 },
    logoSize: 'h-[36%]',
    background: 'bg-[#F7F5F0]'
  },
  {
    title: 'Pocketly',
    role: 'UI/UX Designer · School project',
    text: 'A simulated digital banking app built around saving. Students and young earners split their savings into Goal Pockets, set a daily spending cap, and send money to other accounts.',
    tags: ['Figma', 'GitHub', 'Vercel'],
    categories: ['Web', 'Design', 'School'],
    link: 'https://pocketly-frontend-18.vercel.app/',
    logo: { src: '/images/pocketly.svg', alt: 'Pocketly logo', width: 148, height: 148 },
    logoSize: 'h-[56%]',
    background: 'bg-[#143465]'
  },
  {
    title: 'CampusCupid',
    role: 'Frontend · School project',
    text: 'An anonymous campus dating web app for Caraga State University students. They sign up with a verified school email, build a profile, then match and chat with other students.',
    tags: ['React', 'Vite', 'Supabase'],
    categories: ['Web', 'School'],
    link: 'https://campuscupid-9trx.onrender.com/',
    logo: { src: '/images/campuscupid.svg', alt: 'CampusCupid logo', width: 108, height: 101 },
    logoSize: 'h-[38%]',
    background: 'bg-[#420503]'
  }
]
