// Kunci ini memang untuk umum. Hak akses dijaga aturan di basis data (lihat basisdata/).
const sb=supabase.createClient('https://rfmyvawgcfbfqepeyrxi.supabase.co','sb_publishable_sbABiZxk5Ucw96uDSZyNWg_Arwg_4vI',{auth:{flowType:'pkce'}});
const $=s=>document.querySelector(s),isi=$('#isi');
// Semua teks dari pengguna masuk lewat textContent, tidak pernah sebagai HTML
const el=(t,o={},...anak)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(o))k=='class'?e.className=v:k.startsWith('on')?e.addEventListener(k.slice(2),v):v===true?e.setAttribute(k,''):v!=null&&v!==false&&e.setAttribute(k,v);e.append(...anak.flat().filter(x=>x!=null&&x!==false&&x!==0));return e};
const tgl=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
let saya=null,judul={},urut=0;
const simpan={tulis(v){try{sessionStorage.setItem('tilik-tanggapan',JSON.stringify(v))}catch{}},ambil(){try{const v=JSON.parse(sessionStorage.getItem('tilik-tanggapan'));sessionStorage.removeItem('tilik-tanggapan');return v}catch{return null}}};
let titipan=null;
const kabar=t=>{const k=$('#kabar');k.textContent=t||'';k.hidden=!t};
const pesan=e=>e?.code=='P0001'?e.message:e?.code=='23514'?'Tanggapan harus berisi 1 sampai 1.000 huruf.':'Maaf, belum berhasil. Periksa sambungan Anda, lalu coba lagi.';
// Menjalankan satu tindakan, lalu memuat ulang daftar
const jalankan=async(btn,f,ok)=>{btn.disabled=true;kabar('');let galat;try{({error:galat}=await f())}catch(e){galat=e}btn.disabled=false;if(galat)return kabar(pesan(galat)),false;await tampil();kabar(ok);return true};
const pengelola=()=>saya&&saya.peran!='pengguna';
const slug=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch{return''}};

const masuk=async(zine,teks)=>{
if(/Instagram|FBAN|FBAV|Line\/|TikTok/i.test(navigator.userAgent))return kabar('Google tidak mengizinkan masuk dari dalam aplikasi ini. Buka tilikzine.id di Chrome atau Safari.');
simpan.tulis({zine,teks});const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});if(error)kabar(pesan(error))};

const ambilSaya=async()=>{const{data:{session}}=await sb.auth.getSession();saya=null;if(!session)return;
const{data,error}=await sb.from('profil').select('id,nama,peran').eq('id',session.user.id).maybeSingle();if(error)throw error;
if(data)saya=data;else await sb.auth.signOut({scope:'local'})};
const bilahAkun=()=>{$('#akun').hidden=!saya;if(saya)$('#siapa').textContent='Masuk sebagai '+saya.nama;$('#kelola-btn').hidden=!pengelola()};

const formulir=(zine,induk)=>{
const id='teks-'+(induk||'baru'),area=el('textarea',{id,maxlength:1000,required:true,placeholder:induk?'Tulis balasan':'Apa yang tertinggal di benak Anda setelah membacanya?','aria-label':induk?'Balasan':null});
if(!induk&&titipan?.zine==zine){area.value=titipan.teks||'';titipan=null}
const btn=el('button',{class:'btn'},saya?'Kirim':'Masuk dengan Google');
return el('form',{class:induk?'':'kartu tulis',onsubmit:async e=>{e.preventDefault();if(!saya)return masuk(zine,area.value);
let st;await jalankan(btn,async()=>{const r=await sb.from('komentar').insert({zine,isi:area.value,...(induk?{induk}:{})}).select('status').single();st=r.data?.status;if(!r.error)area.value='';return r},'Tanggapan terkirim.')&&st=='menunggu'&&kabar('Terima kasih. Tanggapan pertama Anda akan tampil setelah disetujui.')}},
!induk&&el('label',{for:id},'Tulis tanggapan'),area,el('div',{class:'baris'},btn),
!induk&&!saya&&el('p',{class:'kecil'},'Masuk dulu untuk mengirim. Nama akun Google Anda akan tampil bersama tanggapan, email tidak. Tanggapan pertama diperiksa dulu. ',el('a',{href:'../privasi/'},'Kebijakan privasi')))};

const butir=(k,kelola)=>{const milik=saya?.id==k.penulis,pr=k.profil||{nama:'Pembaca',peran:'pengguna'},bw=pr.peran=='binwaris',tb=(t,f)=>el('button',{class:'teks',type:'button',onclick:f},t);
const atur=s=>e=>jalankan(e.target,()=>sb.rpc('moderasi',{p_id:k.id,p_status:s}),s=='tampil'?'Tanggapan ditampilkan.':'Tanggapan disembunyikan.');
const tempat=el('div');
const aksi=[
!kelola&&saya&&k.status=='tampil'&&tb('Balas',()=>{if(tempat.firstChild)return tempat.replaceChildren();const f=formulir(k.zine,k.id);tempat.append(el('div',{class:'balas'},f));f.querySelector('textarea').focus()}),
pengelola()&&k.status!='tampil'&&tb('Tampilkan',atur('tampil')),pengelola()&&k.status!='sembunyi'&&tb('Sembunyikan',atur('sembunyi')),
saya?.peran=='binwaris'&&!k.induk&&k.status=='tampil'&&tb(k.disematkan?'Lepas sematan':'Sematkan',e=>jalankan(e.target,()=>sb.rpc('sematkan',{p_id:k.id,p_sematkan:!k.disematkan}),k.disematkan?'Sematan dilepas.':'Tanggapan disematkan.')),
milik&&tb('Hapus',e=>confirm('Hapus tanggapan ini? Balasan di bawahnya ikut terhapus.')&&jalankan(e.target,()=>sb.from('komentar').delete().eq('id',k.id),'Tanggapan dihapus.'))].filter(Boolean);
return el('article',{class:'k'+(bw?' bw':'')},el('div',{class:'kepala'},el('span',{class:'bulat','aria-hidden':'true'},bw?'B':[...pr.nama][0].toUpperCase()),el('span',{class:'nama'},bw?'Bin Waris':pr.nama),
bw&&el('span',{class:'cap bw'},'Penulis'),pr.peran=='admin'&&el('span',{class:'cap'},'Pengelola'),k.disematkan&&el('span',{class:'cap sm'},'Disematkan'),k.status=='menunggu'&&el('span',{class:'cap tg'},'Menunggu persetujuan'),k.status=='sembunyi'&&el('span',{class:'cap tg'},'Disembunyikan'),
el('time',{class:'kecil',datetime:k.dibuat},tgl(k.dibuat))),kelola&&el('p',{class:'kecil'},'Untuk ',el('a',{href:'#'+k.zine},judul[k.zine]||k.zine)),el('p',{class:'isi'},k.isi),aksi.length&&el('div',{class:'baris'},aksi),tempat)};

const KOLOM='id,zine,induk,isi,status,disematkan,dibuat,penulis,profil(nama,peran)';
const halZine=async z=>{
const{data,error}=await sb.from('komentar').select(KOLOM).eq('zine',z).order('dibuat',{ascending:false}).limit(1000);if(error)throw error;
const akar=data.filter(k=>!k.induk).sort((a,b)=>b.disematkan-a.disematkan);
return[formulir(z),el('section',{class:'bagian'},el('h2',{},akar.length?'Tanggapan pembaca':'Belum ada tanggapan'),!akar.length&&el('p',{class:'sub'},'Jadilah yang pertama menanggapi zine ini.'),
el('div',{class:'daftar'},akar.map(k=>{const b=data.filter(x=>x.induk==k.id).reverse();return el('div',{class:'kartu'},butir(k),b.length&&el('div',{class:'balas'},b.map(x=>butir(x))))})))]};
const halKelola=async()=>{
const{data,error}=await sb.from('komentar').select(KOLOM).eq('status','menunggu').order('dibuat').limit(200);if(error)throw error;
const h=[el('section',{class:'bagian'},el('h2',{},'Menunggu persetujuan'),!data.length&&el('p',{class:'sub'},'Semua tanggapan sudah diperiksa.'),el('div',{class:'daftar'},data.map(k=>el('div',{class:'kartu'},butir(k,true)))))];
if(saya.peran=='admin'){const r=await sb.rpc('daftar_pengguna');if(r.error)throw r.error;
const atur=(u,p,d,t,tanya)=>el('button',{class:'teks',onclick:e=>confirm(tanya)&&jalankan(e.target,()=>sb.rpc('atur_pengguna',{p_id:u.id,p_peran:p,p_diblokir:d}),'Tersimpan.')},t);
h.push(el('section',{class:'bagian'},el('h2',{},'Pengguna'),el('div',{class:'daftar'},r.data.map(u=>el('div',{class:'kartu k'},el('div',{class:'kepala'},el('span',{class:'nama'},u.nama),el('span',{class:'cap'+(u.peran=='binwaris'?' bw':'')},{pengguna:'Pengguna',binwaris:'Bin Waris',admin:'Admin'}[u.peran]),u.diblokir&&el('span',{class:'cap tg'},'Diblokir')),
el('p',{class:'kecil isi'},`${u.email}\nBergabung ${tgl(u.dibuat)}, ${u.jumlah} tanggapan`),u.id!=saya.id&&u.peran!='binwaris'&&el('div',{class:'baris'},
atur(u,u.peran,!u.diblokir,u.diblokir?'Buka blokir':'Blokir',(u.diblokir?'Buka blokir ':'Blokir ')+u.nama+'?'),!u.diblokir&&atur(u,u.peran=='admin'?'pengguna':'admin',false,u.peran=='admin'?'Cabut admin':'Jadikan admin',(u.peran=='admin'?'Cabut peran admin dari ':'Jadikan admin: ')+u.nama+'?')))))))}
return h};

const tampil=async()=>{const n=++urut,z=slug();let anak,j='Tanggapan',sub=[];
try{
if(z=='kelola'&&pengelola()){j='Kelola tanggapan';anak=await halKelola()}
else if(judul[z]){j=judul[z];sub=[el('a',{href:'../#'+z},'Kembali ke zine')];anak=await halZine(z)}
else{sub=['Pilih zine yang ingin Anda tanggapi.'];anak=[el('ul',{class:'daftar pilih'},Object.entries(judul).map(([s,t])=>el('li',{},el('a',{class:'kartu',href:'#'+s},t,el('span',{'aria-hidden':'true'},'→')))))]}
}catch(e){console.error(e);anak=[el('p',{class:'sub'},'Tanggapan belum bisa dimuat. Coba muat ulang halaman ini.')]}
if(n!=urut)return;
// Tulisan yang belum terkirim tidak boleh hilang saat daftar dimuat ulang
const lama=$('#teks-baru');const draf=lama&&isi.dataset.z==z?lama.value:'';
$('#judul').textContent=j;document.title=j+(judul[z]?' | Tanggapan':'')+' | Tilik Zine';$('#sub').replaceChildren(...sub);isi.replaceChildren(...anak);isi.dataset.z=z;if(draf&&$('#teks-baru'))$('#teks-baru').value=draf};

$('#keluar').onclick=async()=>{await sb.auth.signOut({scope:'local'});saya=null;bilahAkun();await tampil();kabar('Anda sudah keluar.')};
$('#kelola-btn').onclick=()=>location.hash='kelola';
$('#hapus-akun').onclick=async e=>{if(!confirm('Hapus akun dan semua tanggapan Anda? Ini tidak bisa dibatalkan.'))return;e.target.disabled=true;const{error}=await sb.rpc('hapus_akun');e.target.disabled=false;if(error)return kabar(pesan(error));await sb.auth.signOut({scope:'local'});saya=null;bilahAkun();await tampil();kabar('Akun dan semua tanggapan Anda sudah dihapus.')};
addEventListener('hashchange',()=>{kabar('');tampil();scrollTo(0,0)});
(async()=>{
// Daftar zine dibaca dari beranda, supaya zine baru otomatis muncul di sini
try{const d=new DOMParser().parseFromString(await(await fetch('../index.html')).text(),'text/html');d.querySelectorAll('[data-src^="zine/"]').forEach(a=>judul[a.getAttribute('href').slice(1)]=a.dataset.title)}catch(e){console.error(e)}
const q=new URLSearchParams(location.search);
try{await ambilSaya()}catch(e){console.error(e)}
if(q.has('code')||q.has('error')){titipan=simpan.ambil();history.replaceState(null,'',location.pathname+(titipan?.zine?'#'+titipan.zine:''))}
bilahAkun();await tampil();
if(q.has('error')||q.has('code')&&!saya)kabar('Belum berhasil masuk. Silakan coba lagi.');
})();
