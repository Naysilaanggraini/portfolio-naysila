import content from '../data/public.json'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const sections = [
  ['home','Beranda'], ['projects','Proyek'], ['about','Tentang'],
  ['experience','Pengalaman'], ['contact','Hubungi saya']
]

export default function PublicLayout(){
  const {profile,contacts}=content
  const { pathname, hash } = useLocation()
  const filterState = useState('Pilihan')
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('home')

  useEffect(()=>{
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({top:0,behavior:'instant'})
    function track(){
      const current = sections.filter(([id])=>document.getElementById(id)?.getBoundingClientRect().top <= 130)
      const bottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 3
      setActive(bottom ? 'contact' : current.at(-1)?.[0] || 'projects')
    }
    track()
    window.addEventListener('scroll',track)
    return ()=>window.removeEventListener('scroll',track)
  },[hash,pathname])

  return <>
    <header onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>
      <div className="wrap bar">
        <Link className="brand" to="/#home" onClick={()=>setOpen(false)}>{profile.brand}<span>.</span></Link>
        <button className="toggle" aria-label="Menu" aria-expanded={open} aria-controls="links" onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button>
        <nav id="links" className={open?'open':''}>
          {sections.map(([id,label])=><Link key={id} to={'/#'+id}
            onClick={()=>setOpen(false)} aria-current={active===id?'location':undefined}
            className={id==='contact'?'button dark':''}>{label}{id==='contact' && <span>↗</span>}</Link>)}
        </nav>
      </div>
    </header>
    <main onClick={()=>setOpen(false)}><Outlet context={filterState}/></main>
    <footer id="contact">
      <div className="wrap">
        <div className="kicker">Kontak</div>
        <h2>{profile.contactTitle}</h2>
        <p>{profile.contactText}</p>
        <div className="contacts">
          {contacts.map(item=><a key={item.id} href={item.url}>{item.title} ↗</a>)}
        </div>
        <div className="end">{profile.name} {profile.surname}<Link to="/#home">Kembali ke atas ↑</Link></div>
      </div>
    </footer>
  </>
}