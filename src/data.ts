// Content sourced from Shreya's Notion page "Portfolio Content".
// TODO(Shreya): replace the placeholder contact/resume values below.
export const profile = {
  name: 'Shreya',
  role: 'Product Designer',
  tagline: 'A Product Designer crafting clean, delightful user experiences that feel human and effortless.',
  intro:
    "I thrive on creating solutions that feel as good as they look. Whether it's an app or a website, I bring technology to life by making it intuitive, engaging and enjoyable. Every click, tap and swipe should spark joy and that's what I aim to deliver.",
  email: 'skathiria28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shreya-kathiria/',
  behance: 'https://www.behance.net/sckathiria',
  resume: 'https://drive.google.com/file/d/1J0u7kM_hyrfYnnwXyhibg2lsKzVbPzyV/view?usp=sharing', // Google Drive resume (opens in new tab)
}

export type Project = {
  id: string
  title: string
  kind: string
  blurb: string
  url: string
  color: string
  tags: string[]
  image: string
  bg: string
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Project Management Tool: One place to keep work moving',
    kind: 'Web app',
    blurb:
      'Our teams needed a single, dependable home for managing projects. We designed an easy-to-navigate web app for planning, tracking and collaborating, with reporting and goal setting built in.',
    url: 'https://www.behance.net/gallery/244242147/Project-Management-Tool',
    color: '#FFD9D2',
    tags: ['Product design', 'User flows', 'Design system'],
    image: '/work/project-management-v2.jpg',
    bg: 'linear-gradient(135deg,#F2C0B0 0%,#E0694B 55%,#C63A21 100%)',
  },
  {
    id: '02',
    title: 'IMS Care: Healthcare, all in one place',
    kind: 'Web, tablet, mobile app & mobile browser',
    blurb:
      'An all-in-one portal that helps patients manage their healthcare: scheduling appointments, messaging providers, paying bills and accessing medical documents.',
    url: 'https://www.behance.net/gallery/244242865/Patient-Portal',
    color: '#DCE4F7',
    tags: ['Product design', 'Cross-platform', 'Developer hand-off'],
    image: '/work/ims-care-v2.jpg',
    bg: 'linear-gradient(135deg,#BFD0F2 0%,#5C86DA 55%,#1A4AAA 100%)',
  },
  {
    id: '03',
    title: 'Vaccine Reminder App: Helping families never miss a dose',
    kind: 'Mobile app',
    blurb:
      'A mobile app for parents and guardians to manage vaccination schedules, featuring multiple child profiles, auto-generated timelines, dose tracking with proof upload, and timely reminders.',
    url: 'https://www.behance.net/gallery/244240503/Vaccine-Reminder-App',
    color: '#FFEDEA',
    tags: ['Product design', 'Mobile app', 'User flows'],
    image: '/work/vaccine-v2.jpg',
    bg: 'linear-gradient(135deg,#FFE0EE 0%,#FF9FCF 55%,#E86AA8 100%)',
  },
]

// TODO(Shreya): placeholder skills inferred from "UX design and graphic design" — edit freely.
export const toolbox = [
  'User research', 'Wireframing', 'Prototyping', 'UI design', 'Design systems',
  'Usability testing', 'Graphic design', 'Branding', 'Visual storytelling', 'Interaction design',
]


export const experience = [
  { role: 'UI/UX Designer', company: 'Meditab Software Inc.', date: 'Dec 2023 – Present' },
  { role: 'UI/UX Design Intern', company: 'WebEarl Technologies', date: 'May 2023 – Jun 2023' },
]
