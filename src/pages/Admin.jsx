import CvManager from '../components/CvManager'
import {useEffect, useRef, useState} from 'react'
import {Picture} from '../components/Media'
import {save, useContent} from '../data/store'
import '../styles/admin.css'

const tabs={
  projects:['Proyek','proyek','M','M3 6h7l2 2h9v12H3z'],
  categories:['Kategori','kategori','K','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
  jobs:['Pengalaman','pengalaman','P','M2 7h20v13H2z M8 7V4h8v3 M2 12h20 M12 11v3'],
  activities:['Organisasi & kegiatan','kegiatan','O','M4 6h16v15H4z M4 11h16 M8 3v5 M16 3v5'],
  skills:['Keahlian','keahlian','S','M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18'],
  profile:['Profil & beranda','profil','N','M12 3a4 4 0 1 0 .01 0 M4 21v-2a8 6 0 0 1 16 0v2z'],
  contacts:['Kontak','kontak','C','M3 5h18v14H3z M3 6l9 7 9-7']
}

const fields={
  projects:[['title','Nama proyek'],['category','Kategori','select'],['featured','Tampilkan di Proyek pilihan','checkbox'],['image','Sampul','photo'],['summary','Ringkasan','area'],['tools','Teknologi dan alat'],['text','Detail tambahan','area',true],['images','Galeri','gallery',true],['url','Tautan proyek','url',true]],
  categories:[['title','Nama kategori']],
  jobs:[['title','Nama instansi'],['role','Posisi dan periode'],['text','Deskripsi','area'],['images','Dokumentasi','gallery',true],['url','Tautan','url',true]],
  activities:[['title','Judul kegiatan'],['text','Deskripsi','area'],['image','Dokumentasi','photo',true]],
  skills:[['title','Bidang keahlian'],['text','Daftar kemampuan atau alat','area']],
  profile:[['photo','Foto profil','photo',true],['brand','Nama di navigasi'],['name','Nama baris pertama'],['surname','Nama baris kedua','text',true],['role','Bidang profesional'],['summary','Perkenalan singkat','area'],['headline','Judul tentang saya'],['about','Tentang saya','area'],['contactTitle','Judul kontak'],['contactText','Pesan kontak','area']],
  contacts:[['title','Teks yang ditampilkan'],['url','Tautan, email atau nomor telepon']]
}

function Icon({tab}){
  return <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={tabs[tab][3]}/></svg>
}

async function readImage(file){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)
    throw Error('Gunakan PNG, JPG, atau WebP hingga 8 MB per gambar.')
  const src=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(Error('Gagal membaca gambar.'))
    reader.readAsDataURL(file)
  })
  const image=new Image()
  image.src=src
  try {await image.decode()} catch {throw Error('Gambar tidak dapat dibuka.')}
  return src
}

function Upload({label,value,onChange,multiple,required}){
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const files=multiple ? value||[] : value?[value]:[]
  async function choose(event){
    const input=event.target
    setBusy(true)
    setError('')
    try{
      const images=await Promise.all(Array.from(input.files,readImage))
      if(images.length) onChange(multiple?[...files,...images]:images[0])
    }catch(e){setError(e.message)}
    finally{input.value='';setBusy(false)}
  }
  return <div className="upload">
    <label>{label}{required?' *':''}
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} disabled={busy} required={required&&!files.length} onChange={choose}/>
    </label>
    <p>{busy?'Membaca gambar…':'PNG, JPG atau WebP · Maks. 8 MB per gambar'}</p>
    {error && <p role="alert">{error}</p>}
    <div className="thumbs">{files.map((file,i)=><div key={i}>
      <Picture name={file} alt={label}/>
      {(!required||multiple)&&<button type="button" aria-label={'Hapus gambar '+(i+1)} onClick={()=>onChange(multiple?files.filter((_,j)=>j!==i):'')}>×</button>}
    </div>)}</div>
  </div>
}

function Editor({tab,record,close,commit,data,busy}){
  const ref=useRef(null)
  const [draft,setDraft]=useState(()=>record||{id:crypto.randomUUID(),category:tab==='projects'?data.categories[0]?.title:undefined})
  const [error,setError]=useState('')
  const [revision]=useState(data.revision)

  const change=(key,value)=>setDraft(old=>({...old,[key]:value}))
  useEffect(()=>{ref.current.showModal()},[])
  async function submit(event){
    event.preventDefault()
    if(event.currentTarget.querySelector('input[type=file]:disabled')) return setError('Tunggu hingga gambar selesai dibaca.')
    const item={...draft}
    for(const [key,label,type,optional] of fields[tab]){
      if(typeof item[key]==='string') item[key]=item[key].trim()
      if(!optional && type!=='checkbox' && !item[key]) return setError(label+' wajib diisi.')
    }
    if(tab==='categories'&&['pilihan','semua',...data.categories.filter(c=>c.id!==item.id).map(c=>c.title.toLowerCase())].includes(item.title.toLowerCase()))
      return setError('Nama kategori sudah dipakai. Pilih nama lain.')
    if(tab==='contacts'){
      if(/^[^@\s:]+@[^@\s:]+\.[^@\s:]+$/.test(item.url)) item.url='mailto:'+item.url
      if(/^\+?[0-9 -]+$/.test(item.url)) item.url='tel:'+item.url.replace(/[ -]/g,'')
    }
    if(item.url){
      const web=/^https?:\/\/[^\s]+$/i.test(item.url)&&URL.canParse(item.url)
      const contact=tab==='contacts'&&/^(mailto:[^@\s]+@[^@\s]+|tel:\+?[0-9]+)$/.test(item.url)
      if(!web&&!contact) return setError('Periksa tautan. Gunakan https:// untuk alamat situs.')
    }
    const next={group:tab,method:record?'PUT':'POST',record:item,revision}
    try{await commit(next,'Perubahan tersimpan.');close()}catch(e){setError(e.message)}
  }
  return <dialog ref={ref} className="editor" aria-labelledby="editor-title" onCancel={close}>
    <form onSubmit={submit}>
      <div className="dialogHead">
        <h2 id="editor-title">{record?'Edit':'Tambah'} {tabs[tab][1]}</h2>
        <button type="button" onClick={close} aria-label="Tutup">×</button>
      </div>
      <div className="inputs">
        {fields[tab].map(([key,label,type='text',optional])=>{
          const props={required:!optional,value:draft[key]??'',onChange:e=>change(key,e.target.value)}
          if(type==='photo'||type==='gallery')return <Upload key={key} label={label} multiple={type==='gallery'} required={!optional} value={draft[key]} onChange={v=>change(key,v)}/>
          if(type==='checkbox')return <label key={key} className="check"><input type="checkbox" checked={!!draft[key]} onChange={e=>change(key,e.target.checked)}/>{label}</label>
          return <label key={key}>{label}{optional?'':' *'}
            {type==='select'?<select {...props}>{data.categories.map(c=><option key={c.id}>{c.title}</option>)}</select>
              :type==='area'?<textarea {...props} rows={key==='about'?8:3}/>
              :<input {...props} type={type} placeholder={type==='url'?'https://':''}/>}
          </label>
        })}
        {draft.details && <details>
          <summary>Edit isi studi kasus</summary>
          <label className="check"><input type="checkbox" checked={draft.original} onChange={e=>change('original',e.target.checked)}/>Tampilkan studi kasus bawaan</label>
          {draft.original && Object.entries(draft.details).map(([key,field])=>{
            const edit=value=>setDraft(old=>({...old,details:{...old.details,[key]:{...field,value}}}))
            return field.label.startsWith('Gambar')
              ?<Upload key={key} required label={field.label} value={field.value} onChange={edit}/>
              :<label key={key}>{field.label}<textarea rows={5} value={field.value} onChange={e=>edit(e.target.value)}/></label>
          })}
        </details>}
      </div>
      <div className="dialogFoot">
        {error&&<p role="alert">{error}</p>}
        <button type="button" onClick={close}>Batal</button>
        <button className="button" disabled={busy}>Simpan</button>
      </div>
    </form>
  </dialog>
}

export default function Admin({onLogout}){
  const data=useContent()
  const [tab,setTab]=useState('projects')
  const [editing,setEditing]=useState(false)
  const [query,setQuery]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const rows=tab==='profile'?[data.profile]:data[tab]
  const matches=rows.filter(r=>[r.title,r.category,r.role].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(()=>{
    const old=document.title
    document.title='Kelola portofolio'
    return ()=>{document.title=old}
  },[])
  async function commit(next,notice){
    setBusy(true)
    try {await save(next);setMessage(notice);setQuery('')}
    finally {setBusy(false)}
  }
  async function remove(item){
    if(tab==='categories'&&data.projects.some(p=>p.category===item.title)){
      setMessage('Kategori masih digunakan. Pindahkan proyek ke kategori lain dahulu.')
      return
    }
    if(!window.confirm('Hapus “'+item.title+'” dari portofolio?'))return
    try {await commit({group:tab,method:'DELETE',record:item,revision:data.revision},'Berhasil dihapus.')}
    catch(e){setMessage(e.message)}
  }
  const cannotAdd=tab==='projects'&&!data.categories.length
  return <div className="admin">
    <div className="sidebar">
      <a className="brand" href="/">{data.profile.brand}<span>.</span></a>
      <small>Kelola portofolio</small>
      <div className="tablist">{Object.entries(tabs).map(([key,[label]])=>
        <button key={key} aria-pressed={tab===key} onClick={()=>{setTab(key);setMessage('');setQuery('')}}>
          <Icon tab={key}/>{label}
        </button>)}</div>
    </div>
    <main>
      <div className="topline"><span>Editor MySQL</span><button onClick={onLogout}>Keluar</button><a href="/" target="_blank" rel="noreferrer">Lihat portofolio ↗</a></div>
      <div className="manager">
        <div className="adminHeading"><h1>{tabs[tab][0]}</h1>
          {tab!=='profile'&&<button className="button" disabled={busy||cannotAdd} onClick={()=>setEditing(null)}>＋ Tambah {tabs[tab][1]}</button>}
        </div>
        <p>Perubahan yang disimpan langsung tampil di portofolio publik.</p>
        {cannotAdd&&<p>Buat kategori sebelum menambahkan proyek.</p>}
        {message&&<p role="status">{message}</p>}
        <div className="records">
          {tab!=='profile'&&<div className="search">
            <input type="search" aria-label="Cari" placeholder={'Cari '+tabs[tab][1]+'…'} value={query} onChange={e=>setQuery(e.target.value)}/>
            <span>{matches.length} {tabs[tab][1]}</span>
          </div>}
          {!matches.length&&<p className="empty">{query?'Tidak ada hasil.':'Belum ada data. Gunakan tombol tambah di atas.'}</p>}
          {matches.map(item=>{
            const image=item.photo||item.image||item.images?.[0]
            return <div className="record" key={item.id||'profile'}>
              {image?<Picture name={image} loading="lazy"/>:<div className="symbol"><Icon tab={tab}/></div>}
              <div className="recordInfo">
                <strong>{item.title||item.name+' '+item.surname}</strong>
                <p>{item.category||item.role||item.text||item.url||data.projects.filter(p=>p.category===item.title).length+' proyek'}</p>
              </div>
              {item.featured&&<span className="featured">Pilihan</span>}
              <div className="rowActions">
                <button disabled={busy} onClick={()=>setEditing(item)}>Edit</button>
                {tab!=='profile'&&<button className="remove" disabled={busy} onClick={()=>remove(item)}>Hapus</button>}
              </div>
            </div>
          })}
        </div>
        {tab==='profile' && <CvManager/>}
      </div>
    </main>
    {editing!==false&&<Editor tab={tab} record={editing} data={data} commit={commit} busy={busy} close={()=>setEditing(false)}/>}
  </div>
}