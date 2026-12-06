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
  resume: 'https://drive.google.com/', // TODO: Google Drive resume link (opens in new tab)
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
    title: 'Project Management Tool: Designing a single home for managing projects',
    kind: 'Web app',
    blurb:
      'Our teams needed a single, dependable home for managing projects. I designed an internal web app that helps teams plan, organize and track their work so tasks get completed on time with an intuitive, easy-to-navigate experience that simplifies the complexity of project management.',
    url: 'https://www.behance.net/gallery/244242147/Project-Management-Tool',
    color: '#FFD9D2',
    tags: ['Product design', 'User flows', 'Wireframing', 'Design system'],
    image: '/work/project-management.jpg',
    bg: 'linear-gradient(135deg,#F2C0B0 0%,#E0694B 55%,#C63A21 100%)',
  },
  {
    id: '02',
    title: 'IMS Care: Shaping an all-in-one patient portal',
    kind: 'Web, tablet, mobile app & mobile browser',
    blurb:
      'An all-in-one portal that helps patients manage their healthcare: scheduling appointments, messaging providers, paying bills and accessing medical documents. It works across web, tablet, mobile app and mobile browser.',
    url: 'https://www.behance.net/gallery/244242865/Patient-Portal',
    color: '#DCE4F7',
    tags: ['Product design', 'Cross-platform', 'Developer hand-off'],
    image: '/work/ims-care.jpg',
    bg: 'linear-gradient(135deg,#BFD0F2 0%,#5C86DA 55%,#1A4AAA 100%)',
  },
  {
    id: '03',
    title: 'Vaccine Reminder App: Making family vaccinations easy to keep track of',
    kind: 'Mobile app',
    blurb:
      'A mobile app for parents and guardians to manage vaccination schedules, featuring multiple child profiles, auto-generated timelines, dose tracking with proof upload, and timely reminders.',
    url: 'https://www.behance.net/gallery/244240503/Vaccine-Reminder-App',
    color: '#FFEDEA',
    tags: ['Product design', 'Mobile app', 'User flows'],
    image: '/work/vaccine.jpg',
    bg: 'linear-gradient(135deg,#FFE0EE 0%,#FF9FCF 55%,#E86AA8 100%)',
  },
  {
    id: '04',
    title: 'Meditab Employee Management: Designing an internal portal for everyday work',
    kind: 'Internal tool',
    blurb:
      'An internal portal that simplifies the daily operations of managing employees, from logging work hours and requesting time off to assigning tasks and running performance reviews. It also supports workplace culture through recognition and community features.',
    url: 'https://www.behance.net/gallery/244241547/Employee-Portal',
    color: '#E3E4EA',
    tags: ['Product design', 'Internal tool', 'Wireframing'],
    image: '/work/employee.jpg',
    bg: 'linear-gradient(135deg,#F3DDB5 0%,#E0A04A 55%,#B8701F 100%)',
  },
]

// TODO(Shreya): placeholder skills inferred from "UX design and graphic design" — edit freely.
export const toolbox = [
  'User research', 'Wireframing', 'Prototyping', 'UI design', 'Design systems',
  'Usability testing', 'Graphic design', 'Branding', 'Visual storytelling', 'Interaction design',
]

