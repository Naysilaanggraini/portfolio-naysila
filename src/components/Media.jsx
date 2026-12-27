import ratios from '../data/ratios.json'
import { useRef } from 'react'

const images = import.meta.glob('../assets/portfolio/*.png', {eager:true, import:'default'})

export function Picture({name, alt='', ...props}) {
  if(!name) return null
  if(name.startsWith("data:image/") || name.startsWith("/")) return <img {...props} src={name} alt={alt}/>
  return <img style={{aspectRatio:ratios[name]}} {...props} src={images['../assets/portfolio/'+name+'.png']} alt={alt} />
}

export function Preview({name, label, url}) {
  const modal = useRef(null)
  if(url) return <a href={url} target="_blank" rel="noreferrer">{label}</a>
  return <>
    <button className="preview" onClick={()=>modal.current.showModal()}>Lihat pratinjau {label}</button>
    <dialog ref={modal} aria-label={label} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <button aria-label="Tutup" onClick={()=>modal.current.close()}>×</button>
      <Picture name={name} alt={label} loading="lazy"/>
    </dialog>
  </>
}


function GalleryItem({image,title}){
  const modal=useRef(null)
  return <figure>
    <button className="thumbnail" aria-label={'Perbesar '+title} onClick={()=>modal.current.showModal()}>
      <Picture name={image} alt={title} loading="lazy"/>
    </button>
    <figcaption>{title}</figcaption>
    <dialog ref={modal} aria-label={title} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <button aria-label="Tutup" onClick={()=>modal.current.close()}>×</button>
      <Picture name={image} alt={title} loading="lazy"/>
    </dialog>
  </figure>
}

export function Gallery({items}){
  return <div className="gallery">{items.map(item=><GalleryItem key={item.image} {...item}/>)}</div>
}

export function PreviewLink({url}){
  return <a className="button previewLink" href={url} target="_blank" rel="noopener noreferrer">
    {url.startsWith('https://www.figma.com/') ? 'Pratinjau di Figma' : 'Lihat situs Lentera'}
    <span aria-hidden="true">↗</span>
  </a>
}
