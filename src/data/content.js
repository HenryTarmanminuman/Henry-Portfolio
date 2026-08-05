// Central store for every piece of real content from the original site.
// Nothing here is invented — copy is carried over from the previous
// index.html / about-us.html / services.html / portfolio.html / contact.html.

export const profile = {
  name: 'Henry Tarman Minuman',
  role: 'Web Developer',
  greeting: 'Hello Everybody, I am',
  tagline:
    'Welcome to my home page, where creativity meets innovation! This is where my passion for web development comes alive, showcasing my skills and dedication to delivering exceptional digital experiences.',
  aboutBioHome:
    "For Henry, the world of programming and web development is a constant source of inspiration and motivation. He's always looking for new challenges and opportunities to grow, and is excited to see where his passion for coding and web development will take him next.",
  aboutBioFull:
    "As a passionate web developer, I've turned my curiosity into a career. Thanks to my parents, Mr. and Mrs. Tarman, I've grown through various projects, loving every step of bringing websites to life.",
  aboutIntro:
    'Henry Tarman Minuman — a web developer & a student at Ghana Telecom University.',
  date: '5th December, 2024',
  phone: '+233 59 766 2401',
  email: 'minumanking4@gmail.com',
  altEmail: 'henrytarman@gmail.com',
  location: 'Nakpanduri (Kpemale)',
  socials: [
    { label: 'Facebook', href: '#', icon: 'facebook' },
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  ],
}

export const stats = [
  { icon: 'database', value: '$2.5M', label: 'Total Donation' },
  { icon: 'book', value: '1465', label: 'Total Projects' },
  { icon: 'users', value: '3965', label: 'Total Volunteers' },
]

export const skills = [
  { name: 'After Effects', value: 85 },
  { name: 'Photoshop', value: 90 },
  { name: 'Illustrator', value: 70 },
  { name: 'Sublime', value: 95 },
  { name: 'Sketch', value: 75 },
]

export const experience = [
  { period: 'March 2023 — Present', place: 'Nakpanduri (Kpemale)', title: 'Senior Web Developer', org: 'Japaak' },
  { period: 'March 2023 — Present', place: 'Accra', title: 'Senior Web Developer', org: 'Abeka' },
  { period: 'March 2023 — Present', place: 'Nakpanduri', title: 'Senior Web Developer', org: 'Tesano' },
]

export const education = [
  { period: 'May 2024 — Present', place: 'Accra', title: 'Senior Web Developer', org: 'Colorlib' },
  { period: 'March 2024 — Present', place: 'Nakpanduri', title: 'Senior Web Developer', org: 'Colorlib' },
  { period: 'March 2024 — Present', place: 'Accra', title: 'Senior Web Developer', org: 'Accra' },
]

export const services = [
  {
    icon: 'city',
    title: 'Architecture',
    text: 'If you are looking at blank cassettes on the web, you may be very confused at the difference in price. You may see some for as low as $17 each.',
  },
  {
    icon: 'skyline',
    title: 'Interior Design',
    text: 'If you are looking at blank cassettes on the web, you may be very confused at the difference in price. You may see some for as low as $17 each.',
  },
  {
    icon: 'sketch',
    title: 'Concept Design',
    text: 'If you are looking at blank cassettes on the web, you may be very confused at the difference in price. You may see some for as low as $17 each.',
  },
]

export const servicesIntro = {
  title: 'Offerings to My Clients',
  text: 'If you are looking at blank cassettes on the web, you may be very confused at the difference in price. You may see some for as low as $.17 each.',
}

export const galleryFilters = [
  { key: '*', label: 'All' },
  { key: 'brand', label: 'Vector' },
  { key: 'manipul', label: 'Raster' },
  { key: 'creative', label: 'UI/UX' },
  { key: 'design', label: 'Printing' },
]

export const projects = [
  { id: 1, title: '3D Helmet Design', category: 'Client Project', tags: ['brand', 'manipul', 'design'], img: 'project-1.jpg' },
  { id: 2, title: '2D Vinyl Design', category: 'Client Project', tags: ['brand', 'manipul', 'creative'], img: 'project-2.jpg' },
  { id: 3, title: 'Creative Poster Design', category: 'Client Project', tags: ['manipul', 'creative', 'design'], img: 'project-3.jpg' },
  { id: 4, title: 'Embosed Logo Design', category: 'Client Project', tags: ['brand', 'creative', 'design'], img: 'project-4.jpg' },
  { id: 5, title: '3D Disposable Bottle', category: 'Client Project', tags: ['brand', 'manipul', 'design'], img: 'project-5.jpg' },
  { id: 6, title: '3D Logo Design', category: 'Client Project', tags: ['brand', 'creative'], img: 'project-6.jpg' },
]

export const testimonials = [
  {
    name: 'Fanny Spencer',
    rating: 4.5,
    text: 'As conscious traveling paupers we must always be concerned about our dear Mother Earth. If you think about it, you travel across her face.',
  },
  {
    name: 'Fanny Spencer',
    rating: 4.5,
    text: 'As conscious traveling paupers we must always be concerned about our dear Mother Earth. If you think about it, you travel across her face.',
  },
  {
    name: 'Fanny Spencer',
    rating: 4.5,
    text: 'As conscious traveling paupers we must always be concerned about our dear Mother Earth. If you think about it, you travel across her face.',
  },
]

export const contactInfo = [
  { icon: 'home', title: 'Accra, Ghana', text: 'Nakpanduri (Kpemale)' },
  { icon: 'phone', title: '+233 59 766 2401 / 055 730 5252', text: 'Mon to Fri, 9am to 6pm' },
  { icon: 'mail', title: 'minumanking4@gmail.com', text: 'Send me your query anytime!' },
]

export const footer = {
  aboutTitle: 'About Me',
  aboutText:
    'Do you want to be even more successful? Learn to love learning and growth. The more effort you put into improving your skills,',
  newsletterTitle: 'Newsletter',
  newsletterText: 'Stay updated with my latest work',
  followTitle: 'Follow Me',
  followText: "Let's be social",
  socials: [
    { label: 'Facebook', href: '#', icon: 'facebook' },
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'Dribbble', href: '#', icon: 'dribbble' },
    { label: 'Behance', href: '#', icon: 'behance' },
  ],
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]
