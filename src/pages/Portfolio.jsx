
import { Link, useOutletContext } from 'react-router-dom'
import { Picture, Gallery, PreviewLink } from '../components/Media'
import content from '../data/public.json'

function Hero(){
  const {profile}=content
  const CvButton=profile.cv?'a':'button'
  return <section id="home">
    <div className="wrap hero">
      <div className="intro">
        <div className="kicker">{profile.role}</div>
        <h1>{profile.name}{profile.surname && <><br/><em>{profile.surname}</em></>}</h1>
        <p>{profile.summary}</p>
        <div className="actions">
          <Link className="button" to="/#projects">Lihat proyek <span>↓</span></Link>
          <CvButton className="button secondary" {...(profile.cv
            ? {href:profile.cv,target:'_blank',rel:'noopener noreferrer',title:'Buka PDF di tab baru'}
            : {disabled:true,title:'CV belum tersedia','aria-label':'Lihat CV (belum tersedia)'})}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M14 4h6v6M20 4 9 15M10 5H4v15h15v-6"/></svg>
            Lihat CV
          </CvButton>
        </div>
      </div>
      {profile.photo && <div className="portrait">
        <div className="frame"><Picture className={profile.photo==='profile'?'':'custom'} name={profile.photo} alt={profile.name}/></div>
        <svg className="glint" aria-hidden="true" viewBox="0 0 80 80" fill="currentColor">
          <path d="M31 12Q32 44 61 46Q32 49 31 80Q28 49 0 46Q28 44 31 12M65 0Q66 15 80 16Q66 17 65 32Q64 17 50 16Q64 15 65 0"/>
        </svg>
      </div>}
    </div>
    <svg className="wave" aria-hidden="true" viewBox="0 0 970 500" preserveAspectRatio="none">
      {Array.from({length:32},(_,i)=><path key={i} d={`M0 ${475-i*3} C320 ${535-i*12} 275 ${30+i*5} 565 ${225+i*4} S825 ${380-i*9} 985 ${8+i*6}`}/>)}
    </svg>
  </section>
}

function Work(){
  const {projects,categories}=content
  const featured=projects.filter(p=>p.featured)
  const filters=[...(featured.length?['Pilihan']:[]),'Semua',...categories.map(c=>c.title).filter(title=>projects.some(p=>p.category===title))]
  const [selected,setFilter]=useOutletContext()
  const filter=filters.includes(selected)?selected:filters[0]
  if(!projects.length) return <div id="projects"/>
  const visible=filter==='Pilihan' ? featured
    : projects.filter(item=>filter==='Semua'||item.category===filter)
  return <section className="wrap block" id="projects">
    <div className="printProjects"><h2>Proyek pilihan</h2>{(featured.length?featured:projects.slice(0,3)).map(item=><p key={item.id}><strong>{item.title}</strong> — {item.summary}</p>)}</div>
    <div className="sectionTitle">
      <h2>Proyek {filter==='Pilihan'?'pilihan':'saya'}</h2>
      <div className="filters" aria-label="Kategori proyek">
        {filters.map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}
      </div>
    </div>
    <div className="cards" aria-live="polite">
      {visible.map(item=><Link key={item.id} to={'/projects/'+item.id} className="card">
        <div className={'cover '+(item.image?.startsWith('/')?'uploaded':item.image)}><Picture name={item.image}/></div>
        <div className="copy">
          <small>{item.category}</small>
          <h3>{item.title} <span>↗</span></h3>
          <p>{item.summary}</p>
          <div className="tools">{item.tools}</div>
        </div>
      </Link>)}
    </div>
    {filter==='Pilihan' && featured.length<projects.length && <button className="more" onClick={()=>setFilter('Semua')}>Lihat semua proyek ({projects.length}) →</button>}
  </section>
}

function About(){
  const {profile,skills}=content
  return <section id="about"><div className="wrap block about">
    <div>
      <div className="kicker">Tentang saya</div>
      <h2>{profile.headline}</h2>
      {profile.about.split(/\n+/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
    </div>
    {!!skills.length && <div id="skills">
      <h3>Keahlian teknis</h3>
      {skills.map(item=><div className="skill" key={item.id}><strong>{item.title}</strong><p>{item.text}</p></div>)}
    </div>}
  </div></section>
}

function Education(){
  return <section id="education" className="wrap block">
    <h2>Pendidikan</h2>
    {content.education.map(({school,period,program,result})=>
      <article className="job" key={school}>
        <div><small>{period}</small><h3>{school}</h3></div>
        <div><p>{program}</p><strong>{result}</strong></div>
      </article>
    )}
  </section>
}

function Experience(){
  const {jobs,activities}=content
  if(!jobs.length && !activities.length) return <div id="experience"/>
  return <section id="experience"><div className="wrap block">
    <h2>Pengalaman</h2>
    {jobs.map(job=><article className="job" key={job.id}>
      <div><small>{job.role}</small><h3>{job.title}</h3><p className="period">{job.period}</p></div>
      <div><p className="multiline">{job.text}</p>
        {job.url && <PreviewLink url={job.url}/>}
        {!!job.images?.length && <details>
          <summary>Lihat hasil dan dokumentasi</summary>
          <Gallery items={job.images.map((image,i)=>({image,title:job.captions?.[i] ?? job.title+' · '+(i+1)}))}/>
        </details>}
      </div>
    </article>)}
    {!!activities.length && <details className="activities" id="volunteer"><summary>Organisasi & kegiatan sosial</summary>
      <div className="pair">{activities.map(({id,image,title,text})=>
        <article key={id}><h3>{title}</h3><Picture name={image} alt={title} loading="lazy"/><p className="multiline">{text}</p></article>)}</div>
    </details>}
  </div></section>
}

function Certificates(){
  return <section id="certificates" className="wrap block">
      <h2>Sertifikat</h2>
      {content.certificates.map(group=><details key={group.title}>
        <summary>{group.title} <span>({group.items.length})</span></summary>
        <Gallery items={group.items}/>
      </details>)}
  </section>
}

export default function Portfolio(){
  return <><Hero/><Work/><About/><Education/><Experience/><Certificates/></>
}
