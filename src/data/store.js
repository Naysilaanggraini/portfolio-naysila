import { useSyncExternalStore } from 'react'

const listeners=new Set()
const channel=typeof BroadcastChannel==='function' ? new BroadcastChannel('porto-api') : null
let current, csrf, sequence=0

function update(data){
  current=data
  listeners.forEach(fn=>fn())
}
function subscribe(fn){
  listeners.add(fn)
  return ()=>listeners.delete(fn)
}
export function useContent(){
  return useSyncExternalStore(subscribe,()=>current)
}

async function api(path,method='GET',body){
  const headers={}
  if(method!=='GET') headers['X-CSRF-Token']=csrf || ''
  if(body && !(body instanceof FormData)){
    headers['Content-Type']='application/json'
    body=JSON.stringify(body)
  }
  let response
  try{response=await fetch('/api/'+path,{method,headers,body,cache:'no-store'})}
  catch{throw Error('Tidak dapat terhubung ke Flask. Periksa server lokal.')}
  const result=await response.json().catch(()=>null)
  if(!response.ok || !result){
    if([401,403].includes(response.status)&&path!=='session')
      window.dispatchEvent(new Event('session-expired'))
    throw Error(result?.error || 'API tidak tersedia. Periksa Flask dan MySQL.')
  }
  return result
}

export async function session(method='GET',credentials){
  const result=await api('session',method,credentials)
  csrf=result.csrf
  return result
}

export async function reload(){
  const ticket=++sequence
  try{
    const data=await api('content')
    if(ticket===sequence && current?.revision!==data.revision) update(data)
  }catch(e){
    if(ticket===sequence && !current?.revision) update({error:e.message})
  }
}
reload()
if(channel) channel.onmessage=reload
window.addEventListener('focus',reload)
setInterval(()=>{if(!document.hidden)reload()},30000)

async function upload(value){
  if(!value?.startsWith('data:image/'))return value
  const form=new FormData()
  form.append('file',await (await fetch(value)).blob(),'image')
  return (await api('media','POST',form)).url
}

export async function save({group,method,record,revision}){
  const item=structuredClone(record)
  const suffix=method==='POST'?'':'/'+encodeURIComponent(group==='profile'?'1':item.id)
  if(method!=='DELETE'){
    for(const key of ['photo','image'])if(item[key])item[key]=await upload(item[key])
    if(item.images)for(const [i,value] of item.images.entries())item.images[i]=await upload(value)
    for(const field of Object.values(item.details||{})){
      if(field.label.startsWith('Gambar'))field.value=await upload(field.value)
    }
  }
  const data=await api('content/'+group+suffix,method,{item,revision})
  sequence++
  update(data)
  channel?.postMessage('saved')
}

export async function saveCv(file){
  if(file){
    const form=new FormData()
    form.append('file',file)
    await api('cv','PUT',form)
  }else{
    await api('cv','DELETE')
  }
  await reload()
  channel?.postMessage('saved')
}
