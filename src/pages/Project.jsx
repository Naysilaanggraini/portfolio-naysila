import { Link, Navigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import content from '../data/public.json'
import { Gallery, PreviewLink } from '../components/Media'


export default function Project(){
  const {id} = useParams()

  const {profile,projects}=content
  const project = projects.find(item=>item.id===id)
  useEffect(()=>{
    const old=document.title
    if(project) document.title=project.title+' | '+profile.name+' '+profile.surname
    return ()=>{document.title=old}
  },[project,profile])
  if(!project) return <Navigate to="/#projects" replace/>
  return <section className="wrap detail">
    <div className="kicker">{project.category}</div>
    <h1>{project.title}</h1>
    <p>{project.summary}</p>
    <article>
      <div className="story">
        <div className="tools">{project.tools}</div>
        {project.sections.map(({title,text})=><section key={title}>
          <h3>{title}</h3>
          {Array.isArray(text) ? <ul>{text.filter(Boolean).map(line=><li key={line}>{line}</li>)}</ul>
            : <p className="multiline">{text}</p>}
        </section>)}
      </div>
      {project.url && <PreviewLink url={project.url}/>}
      <Gallery items={project.images.slice(0,5)}/>
    </article>
    <Link className="button" to="/#projects">← Kembali ke proyek</Link>
  </section>
}