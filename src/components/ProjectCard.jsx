import { ArrowUpRight, Github, Layers3 } from 'lucide-react'
export default function ProjectCard({ project }) {
  return <article className="project-card">
    {project.image && <a className="project-shot" href={import.meta.env.BASE_URL + project.image} target="_blank" rel="noreferrer"><img src={import.meta.env.BASE_URL + project.image} alt={`${project.title} screenshot`} loading="lazy"/></a>}
    {!project.image && <div className="project-shot project-shot-fallback" aria-hidden="true"><span>{project.title.charAt(0)}</span><small>{project.title}</small></div>}
    <div className="project-top"><span className="project-number">{project.number}</span><span className="project-icon"><Layers3 size={20}/></span></div>
    <span className="project-category">{project.category}</span>
    <h3>{project.title}</h3>{project.subtitle && <span className="project-subtitle">{project.subtitle}</span>}<p>{project.description}</p>
    <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    {(project.demo || project.code) && <div className="project-actions">
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
      {project.code && <a href={project.code} target="_blank" rel="noreferrer">Source <Github size={15}/></a>}
    </div>}
  </article>
}
