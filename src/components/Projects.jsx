import {Picture, Preview} from './Media'


function Figure({name,caption,alt=caption}){
  return <figure><Picture loading="lazy" name={name} alt={alt}/>
    {caption && <figcaption>{caption}</figcaption>}</figure>
}

function Findings({items,strategy}){
  return <aside><h4>Temuan utama</h4>
    <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
    {strategy && <><h4>Rekomendasi</h4><ul><li>{strategy}</li></ul></>}
  </aside>
}

export function Details({id,details:d}){
  if(id==='pizza-sales') return <>
      <div className="split">
        <div>
          <Figure name={d.f3.value} caption="Pizza Sales Performance · Microsoft Excel"/>
          <div className="questions">
            <Figure name={d.f4.value} alt="Data pesanan pizza"/>
            <div>Pertanyaan analisis
              <ol>{d.f2.value.split('\n').filter(Boolean).map(q=><li key={q}>{q}</li>)}</ol>
            </div>
          </div>
        </div>
        <div><h4>Tujuan analisis</h4>
          <p>{d.f0.value}</p>
          <Findings items={d.f1.value.split('\n').filter(Boolean)}/>
        </div>
      </div>
    </>
  if(id==='beauty-store') return <>
      <div className="store">{['Completed','Canceled','Returned'].map((status,i)=>
        <Figure key={status} name={[d.f4.value,d.f5.value,d.f6.value][i]} caption={status+' transactions'}/>)}</div>
      <div className="beauty">
        <div><Figure name={d.f3.value} alt="Data transaksi toko kecantikan"/>
          <h4>Tujuan analisis</h4>
          <p>{d.f0.value}</p>
        </div>
        <Findings items={d.f1.value.split('\n').filter(Boolean)} strategy={d.f2.value}/>
      </div>
    </>
  if(id==='sales') return <>
      <div className="split">
        <div><Figure name={d.f3.value} caption="Sales Transaction · Power BI"/><Figure name={d.f4.value} alt="Data transaksi penjualan"/></div>
        <div><h4>Tujuan analisis</h4>
          <p>{d.f0.value}</p>
          <Findings items={d.f1.value.split('\n').filter(Boolean)} strategy={d.f2.value}/>
        </div>
      </div>
    </>
  if(id==='tunda') return <>
      <p className="topic">Analisis kesehatan terumbu karang di perairan Pulau Tunda berdasarkan kondisi oseanografi</p>
      <p>{d.f0.value}</p>
      <div className="field">
        <Figure name={d.f1.value} alt="Tabel hasil penelitian"/>
        <Figure name={d.f2.value} caption="Peta Stasiun Penelitian Terumbu Karang"/>
        <Figure name={d.f3.value} alt="Komposisi terumbu karang"/>
        <Figure name={d.f4.value} caption="Dokumentasi Pengambilan Data Lapang"/>
      </div>
    </>
  if(id==='marine-sustain') return <>
      <div className="split">
        <Figure name={d.f2.value} alt="Website MarineSustain"/>
        <div><p>{d.f0.value}</p>
          <p>{d.f1.value}</p>
          <Figure name={d.f3.value} alt="Kode sumber MarineSustain"/>
        </div>
      </div>
    </>
  if(id==='siaga') return <>
      <p>{d.f0.value}</p>
      <div className="split">
        <Figure name={d.f2.value} alt="Website TrushSiaga"/>
        <div><p>{d.f1.value}</p>
          <div className="award"><Figure name={d.f3.value} alt="Penghargaan ASIK"/>{d.f4.value}</div>
        </div>
      </div>
    </>
  if(id==='sistem') return <>
      <div className="pair">
        <Figure name={d.f2.value} alt="Diagram alur, use case dan rancangan basis data"/>
        <div><p>{d.f0.value}</p>
          <p>{d.f1.value}</p></div>
      </div>
    </>
  if(id==='travel') return <>
      <div className="designs">{[[d.f0.value,'Desain aplikasi Traveling'],[d.f1.value,'Desain website Marine Sustain']].map(([name,title])=>
        <div key={title}><Figure name={name} alt={title}/><h4>{title}</h4><Preview name={name}  label={title.includes('Traveling')?'UI Traveling':'UI Marine Sustain'}/></div>)}</div>
    </>
  if(id==='jejak') return <>
      <div className="split">
        <Figure name={d.f1.value} alt="Landing page Jejak Akar"/>
        <div><h4>Desain halaman kampanye NGO</h4>
          <p>{d.f0.value}</p>
          <Preview name="jejak" label="UI Jejak Akar" />
        </div>
      </div>
    </>
  return null
}
