import { useState, useRef } from 'react'
import { saveCv, useContent } from '../data/store'

export default function CvManager(){
  const {profile}=useContent()
  const input=useRef(null)
  const [file,setFile]=useState(null)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [message,setMessage]=useState('')

  function choose(event){
    const pdf=event.target.files[0]
    setMessage('')
    setFile(null)
    setError('')
    if(!pdf) return
    if(!/\.pdf$/i.test(pdf.name)||pdf.size>8*1024*1024||!pdf.size){
      event.target.value=''
      setError('Pilih PDF yang tidak kosong, maksimal 8 MB.')
      return
    }
    setFile(pdf)
  }

  async function publish(remove){
    if(remove&&!window.confirm('Hapus CV dari halaman publik?'))return
    setBusy(true)
    setError('')
    setMessage('')
    try{
      await saveCv(remove?null:file)
      setFile(null)
      input.current.value=''
      setMessage(remove?'CV sudah dihapus.':'CV sudah bisa dilihat dari beranda.')
    }catch(e){setError(e.message)}
    finally{setBusy(false)}
  }

  return <section className="cvManager records">
    <h2>Curriculum Vitae (CV)</h2>
    <p>{profile.cv ? 'CV aktif di halaman publik.' : 'Belum ada CV. Tombol Lihat CV masih nonaktif.'}</p>
    {profile.cv && <div className="cvActions">
      <a className="preview" href="/api/cv" target="_blank" rel="noopener noreferrer">Lihat CV saat ini</a>
      <button disabled={busy} onClick={()=>publish(true)}>Hapus CV</button>
    </div>}
    <label>{profile.cv?'Ganti file CV':'Pilih file CV'}
      <input ref={input} type="file" disabled={busy} accept=".pdf,application/pdf" onChange={choose}/>
    </label>
    <p>PDF hingga 8 MB. Siapa pun bisa melihat dan menyimpan file ini setelah disimpan.</p>
    <button className="button" disabled={!file||busy} onClick={()=>publish(false)}>{busy?'Memproses…':profile.cv?'Ganti CV':'Unggah CV'}</button>
    {error&&<p role="alert">{error}</p>}
    {message&&<p role="status">{message}</p>}
  </section>
}