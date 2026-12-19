import { ArrowDown, ArrowUpRight, Github, Mail, Phone, Download, Code2, RefreshCw, Server, Database, Check } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import SectionHeading from './components/SectionHeading.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import { projects } from './data/projects.js'

const GITHUB = 'https://github.com/roselynlagnason'

const EMAIL = 'roselynlagnason15@gmail.com'
// Files in the public folder are served from the site root.
const asset = name => import.meta.env.BASE_URL + name

const PHONE = '+63 966 859 4944'

const services = [
  { icon: Code2, title: 'Front end', text: 'Responsive interfaces with React, TypeScript and Tailwind CSS.' },
  { icon: Server, title: 'Back end & APIs', text: 'Server logic and APIs with Node.js, Express and NestJS.' },
  { icon: Database, title: 'Databases', text: 'Storing and managing data with MySQL, Supabase and Prisma.' },
  { icon: RefreshCw, title: 'Deployment', text: 'Managing code on GitHub and publishing to Vercel or a server.' },
]

const core = [
  { name: 'React', text: 'My main front-end tool. I used it in all four projects below.' },
  { name: 'JavaScript', text: 'Interactive front ends and Node.js back ends.' },
  { name: 'HTML', text: 'Clean, structured pages.' },
  { name: 'CSS', text: 'Responsive layouts, including Tailwind CSS.' },
]

const highlights = ['BS Information Technology, expected 2027', 'Attention to detail and time management', 'Adaptable and open to feedback']

export default function App() {
  return <>
    <Navbar />
    <main>
      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot"/> ASPIRING FULL-STACK DEVELOPER</div>
          <p className="hero-intro">Hello, I'm Roselyn Lagnason</p>
          <h1>Full-stack<br/><span>developer in progress.</span></h1>
          <p className="hero-description">I'm a graduating IT student in the Philippines building web apps from interface to database. I'm also open to freelance virtual assistant work.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">See my work <ArrowUpRight size={17}/></a><a className="text-link" href={asset('resume.pdf')} download="Roselyn-Lagnason-Resume.pdf">Download résumé <Download size={15}/></a></div>
        </div>
        <aside className="profile-card">
          <img className="profile-photo" src={asset('photo.jpg')} alt="Roselyn Lagnason smiling and holding a laptop"/>
          <h2>Roselyn Lagnason</h2>
          <p>Aspiring Full-Stack Developer</p>
          <ul>{highlights.map(item => <li key={item}><Check size={15}/> {item}</li>)}</ul>
          <a className="inline-link" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16}/> github.com/roselynlagnason</a>
        </aside>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section shell about-section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br/><span>Creative by choice.</span></>} />
        <div className="about-grid with-photo"><img className="about-photo" src={asset('about.jpg')} alt="Roselyn Lagnason in a black blazer"/><div className="about-lead"><p className="large-copy">I'm finishing my IT degree and working toward a career as a full-stack developer.</p></div><div className="about-detail"><p>I like seeing an idea through, from the screen to the server. I've worked on a capstone system, a login monitor, a booking system and a session manager for pickleball open play.</p><p>I learn best through experience and believe progress comes from dedication and steady improvement. I'm eager to take on new challenges and grow with the people I work with.</p><dl className="facts"><dt>Education</dt><dd>BS Information Technology, Cristal e-College (2023–present)</dd><dt>Training</dt><dd>Network Hacking and Pentesting 101, MSTCONNECT PH (October 2026)</dd></dl><a className="inline-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="section skills-section" id="skills"><div className="shell"><SectionHeading eyebrow="WHAT I BRING" title={<>Skills & <span>toolkit.</span></>} description="The parts of a web app I work on."/><div className="skills-grid">{services.map(({icon: Icon, title, text}, i) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={21}/></div><span className="skill-index">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="core-stack"><span className="core-label">CORE STACK</span><div className="core-grid">{core.map(c => <article className="core-card" key={c.name}><strong>{c.name}</strong><p>{c.text}</p></article>)}</div></div><div className="tech-strip"><span>ALSO WORK WITH</span>{['Tailwind CSS', 'TypeScript', 'Node.js', 'Express', 'NestJS', 'Prisma', 'PHP', 'MySQL', 'Supabase', 'Git', 'GitHub', 'Figma', 'VS Code', 'Vercel'].map(t => <b key={t}>{t}</b>)}</div></div></section>

      <section className="section shell projects-section" id="projects"><SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've <span>worked on.</span></>} description="Web apps from my studies and personal builds."/><div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div></section>

      <section className="contact-section" id="contact"><div className="shell contact-inner"><div><span className="eyebrow">NEED A HAND?</span><h2>Let's work<br/><span>together.</span></h2><p>I'm open to developer opportunities, freelance web projects and virtual assistant work.</p></div><div className="contact-card"><span className="contact-card-label">GET IN TOUCH</span><a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL} <Mail size={19}/></a><a className="contact-email" href={`tel:${PHONE.replaceAll(' ', '')}`}>{PHONE} <Phone size={19}/></a><div className="contact-links"><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> github.com/roselynlagnason</a></div></div></div></section>
    </main>
    <footer className="footer shell"><a className="brand" href="#home">rosel<span>yn.</span></a><p>Designed & built with care · © {new Date().getFullYear()} Roselyn Lagnason</p><a href="#home" className="back-top">Back to top ↑</a></footer>
  </>
}
