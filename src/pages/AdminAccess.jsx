import {useEffect,useState} from 'react'
import {session} from '../data/store'
import Admin from './Admin'

export default function AdminAccess(){
  const [auth,setAuth]=useState(null)
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  useEffect(()=>{
    function refresh(){session().then(setAuth).catch(e=>setError(e.message))}
    refresh()
    window.addEventListener('session-expired',refresh)
    return ()=>window.removeEventListener('session-expired',refresh)
  },[])

  async function submit(event){
    event.preventDefault()
    const inputs=Object.fromEntries(new FormData(event.currentTarget))
    if(auth.setup && inputs.password!==inputs.confirmation) return setError('Kedua kata sandi belum sama.')
    setBusy(true)
    setError('')
    try{setAuth(await session('POST',inputs))}
    catch(e){setError(e.message)}
    finally{setBusy(false)}
  }

  async function logout(){
    try{setAuth(await session('DELETE'));setError('')}
    catch{window.location.reload()}
  }

  if(auth?.loggedIn)return <Admin onLogout={logout}/>
  return <main className="access">
    <form onSubmit={submit}>
      <a className="back" href="/">← Portofolio</a>
      <h1>{auth?.setup?'Buat akun admin':'Masuk admin'}</h1>
      {!auth&&!error && <p>Memeriksa akses…</p>}
      {auth && <>
        {auth.setup && <>
          <p>Salin kode sekali pakai dari file di komputer pemilik.</p>
          <code>porto-naysila/backend/instance/kode-admin.txt</code>
          <label>Kode aktivasi<input type="password" name="code" required autoComplete="off"/></label>
        </>}
        <label>Email<input name="email" type="email" required autoComplete="username"/></label>
        <label>Kata sandi<input name="password" type="password" required minLength={auth.setup?12:1} maxLength={256} autoComplete={auth.setup?'new-password':'current-password'}/></label>
        {auth.setup && <><p>Gunakan minimal 12 karakter.</p>
          <label>Ulangi kata sandi<input type="password" name="confirmation" autoComplete="new-password" required/></label></>}
        <button className="button" disabled={busy}>{busy?'Memproses…':auth.setup?'Buat akun':'Masuk'}</button>
      </>}
      {error && <p role="alert">{error}</p>}
    </form>
  </main>
}
