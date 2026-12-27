import { projects } from './projects.js'
import { activities } from './portfolio.js'
import details from './details.json' with {type:'json'}

export const initial = {
  profile: {
    brand:'Naysila', name:'Naysila Novia', surname:'Anggraini', photo:'profile',
    role:'Data Analyst & Information Systems',
    summary:'Lulusan Sistem Informasi Kelautan yang berfokus pada analisis data, visualisasi, dan pengembangan sistem informasi.',
    headline:'Dari data ke sistem informasi.',
    about:`Saya Naysila, fresh graduate Sistem Informasi Kelautan dari Universitas Pendidikan Indonesia. Saya suka mencari pola dalam data dan merancang cara agar orang lain mudah memahami hasilnya.

Saat magang di BRIN, saya meneliti hubungan antara fenomena upwelling dan waktu penangkapan ikan di perairan selatan Jawa. Dalam proyek analisis bisnis, saya menggunakan Excel dan Power BI untuk menelusuri tren penjualan dan retur produk.

Saya ingin berkarier sebagai analis data atau analis sistem, terutama dalam tim yang mengembangkan dashboard dan aplikasi sesuai kebutuhan pengguna.`,
    contactTitle:'Mari terhubung.',
    contactText:'Saya terbuka untuk peluang kerja di bidang analisis data dan sistem informasi.'
  },
  categories:[...new Set(projects.map(p=>p.category))].map(title=>({id:title,title})),
  projects:projects.map((p,i)=>({...p,featured:i<3,original:true,details:details[p.id],images:[]})),
  skills:[
    ['Analisis & visualisasi data','SQL · Python · Microsoft Excel · Power BI'],
    ['Sistem informasi','Pemodelan basis data · UML · Analisis kebutuhan'],
    ['Pengembangan web & UI','HTML · CSS · JavaScript · Figma · Squarespace'],
    ['Analisis spasial','ArcGIS Pro · Pemetaan data kelautan']
  ].map(([title,text])=>({id:title,title,text})),
  jobs:[
    {id:'brin',title:'Badan Riset dan Inovasi Nasional',role:'Magang riset · 6 bulan',images:['output','brin'],
    text:'Di Pusat Riset Iklim dan Atmosfer BRIN, saya menganalisis karakteristik upwelling di selatan Jawa untuk mengidentifikasi periode penangkapan ikan yang produktif dan aman. Saya mempresentasikan hasil riset dan menyusun satu draf artikel ilmiah.'},
    {id:'delos',title:'PT Delos Teknologi Maritim Jaya',role:'Proyek konsultansi · Tim',images:['delos','aqua'],
    text:'Bersama tim, saya merancang antarmuka situs Delos Aqua di Figma dan menerapkan desainnya menggunakan Squarespace.'}
  ],
  activities:activities.map(([image,title,text])=>({id:image,image,title,text})),
  contacts:[
    {id:'mail',title:'naysilanoviaa@gmail.com',url:'mailto:naysilanoviaa@gmail.com'},
    {id:'phone',title:'0838 2131 1108',url:'tel:+6283821311108'},
    {id:'ig',title:'Instagram',url:'https://www.instagram.com/naysilla_18/'}
  ]
}
