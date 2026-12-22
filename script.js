(function(){
var $=function(i){return document.getElementById(i)},root=document.documentElement;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
/* tema */
var sv=null;try{sv=localStorage.getItem('t')}catch(e){}
root.setAttribute('data-theme',sv||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('th').onclick=function(){var t=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',t);try{localStorage.setItem('t',t)}catch(e){}};
/* data */
var PIPE=[['Masalah nyata','identifikasi dan framing','Mulai dari kesenjangan antara kondisi saat ini dan yang diharapkan. Problem statement yang baik memuat kondisi saat ini, masalah, dampak, dan solusi yang diharapkan.'],
['Analisis kebutuhan','IPO dan functional requirement','Tentukan Input (data apa), Process (apa yang dilakukan sistem), dan Output (hasil yang bisa diverifikasi), lalu rinci kebutuhan fungsionalnya.'],
['Model matematika','notasi formal','Sederhanakan masalah menjadi elemen yang dapat dihitung: variabel, hubungan, dan aturan eksplisit. Contoh: G = (V, E, W).'],
['Algoritma','langkah sistematis','Urutan langkah yang terdefinisi dan tidak ambigu, menghasilkan output benar untuk setiap input valid.'],
['Pseudocode','bahasa universal','Logika algoritma yang bisa dipahami tanpa mengenal sintaks Python, dan dapat dipetakan ke kode baris per baris.'],
['Implementasi Python','program modular','Struktur data dan fungsi yang memetakan tiap lapisan: input → model → algoritma → output.'],
['Testing & validasi','verifikasi sistematis','Testing memeriksa kode terhadap kasus uji. Validasi memeriksa apakah model dan data benar-benar sesuai masalah nyata.'],
['Presentasi ilmiah','komunikasi dan demo','Jelaskan masalah, model, konsep, algoritma, demo, hasil testing, evaluasi, dan kesimpulan, lalu pertahankan keputusan teknismu.']];
var pp=$('pipe');PIPE.forEach(function(p,i){var b=el('button','',"<b>"+(i+1)+"</b>"+p[0]+"<br><small>"+p[1]+"</small>");b.onclick=function(){sel(i)};pp.appendChild(b)});
function sel(i){[].forEach.call(pp.children,function(c,j){c.classList.toggle('on',i===j)});var d=$('pdesc');d.style.animation='none';void d.offsetWidth;d.style.animation='rise .5s';d.innerHTML='<h3>'+(i+1)+'. '+PIPE[i][0]+'</h3><p>'+PIPE[i][2]+'</p>'}sel(0);
[['🌐 Masalah','Apa masalah yang ingin diselesaikan? Harus konkret, terukur, dan punya konteks nyata.'],['📐 Model','Bagaimana masalah direpresentasikan secara matematis? Variabel, relasi, dan struktur didefinisikan di sini.'],['💻 Solusi','Bagaimana model diubah menjadi algoritma dan program? Pseudocode dan Python mengekspresikan model.']].forEach(function(l){$('layers').appendChild(el('div','card','<h3>'+l[0]+'</h3><p>'+l[1]+'</p>'))});
var PT=[
{n:'Project Initiation',c:[['Apa itu PjBL','Belajar lewat penyelesaian proyek nyata. Kesalahan umum: "yang penting programnya jalan". Model matematika adalah inti proyek, program adalah ekspresinya.'],
['Problem statement','Baik: "Bagaimana menentukan rute terpendek antara dua gedung kampus berdasarkan jarak antar gedung menggunakan teori graf dan algoritma shortest path?" Buruk: "Kami ingin membuat aplikasi navigasi." (terlalu umum, tanpa batasan, tanpa kebutuhan pengguna).'],
['Analisis IPO','Smart Campus Navigation. Input: daftar gedung, jalur, jarak, titik awal, titik tujuan. Process: model graf dan algoritma Dijkstra. Output: rute terpendek dan total jarak.'],
['Functional requirement','Memasukkan gedung sebagai vertex, hubungan sebagai edge, jarak sebagai weight; menentukan titik awal dan tujuan; mencari shortest path dengan Dijkstra; menampilkan rute dan total jarak.'],
['Batasan masalah','Contoh: 10 gedung sebagai simpul, jalan dua arah (undirected), bobot dalam meter, tanpa kondisi lalu lintas, tanpa data real-time. Batasan membuat solusi terfokus dan bisa diverifikasi.'],
['Toolbox matematis','Logika (proposisi, boolean, operator), Himpunan (union, intersection, difference), Relasi & Fungsi (domain, range, pemetaan), Bilangan (modulus, prima, FPB, KPK), Graf (vertex, edge, BFS, DFS, path).'],
['Kriteria proyek','Dapat dimodelkan (minimal dua konsep Modul 1–3), memiliki IPO jelas, dan dapat diimplementasikan di Python dan diuji. Skala tepat: bukan "marketplace dengan fitur lengkap".'],
['Proposal & canvas','Enam komponen proposal yang tertera: Judul, Latar Belakang, Identifikasi & Rumusan Masalah, Tujuan & Batasan, Model Matematika & Konsep, Rancangan Algoritma & Rencana Implementasi. Project Canvas: Problem, User, Input, Output, Model, Concept, Algorithm, Implementation, Testing.']],
o:'Output: Proposal proyek berisi Problem Statement, Requirement Analysis, Mathematical Concept, Mathematical Model, dan Initial Algorithm.'},
{n:'Development',c:[['Alur wajib','Masalah → Model → Algoritma → Pseudocode → Python. Tidak boleh melompat dari problem langsung ke coding.'],
['Mengapa perlu model','Menyederhanakan masalah jadi elemen yang bisa dihitung, menentukan variabel dan aturan eksplisit, memberi dasar formal bagi algoritma, dan memudahkan validasi.'],
['Model → struktur data','Graf G=(V,E,W) menjadi dictionary adjacency list berbobot. Himpunan A∩B menjadi A &amp; B. Fungsi f(x)=x²+2x+1 menjadi def f(x). Relasi menjadi list pasangan tuple.'],
['Algoritma & pseudocode','Contoh cek prima: INPUT n; IF n&lt;2 bukan prima; FOR i dari 2 sampai √n: IF n mod i = 0 bukan prima; OUTPUT prima. Cukup sampai √n karena faktor terbesar yang perlu diperiksa tidak melebihi √n.'],
['Struktur modular','main.py berisi input_data(), mathematical_model(), algorithm(), process(), output(), main(). Tiap fungsi memetakan satu lapisan pipeline dan bisa diuji sendiri.'],
['3 pertanyaan wajib','Setiap anggota harus bisa menjawab: (1) konsep matematika diskrit apa yang dipakai? (2) di bagian mana konsep itu muncul dalam algoritma? (3) di bagian mana ia muncul dalam kode Python?']],
o:'Output: model matematika terverifikasi, algoritma dan pseudocode, program Python modular, dan output awal dari skenario uji pertama.'},
{n:'Testing & Dokumentasi',c:[['Testing','Menjalankan sistem dengan data tertentu untuk membandingkan hasil aktual dengan yang diharapkan. Contoh uji prima: 2 → Prima, 7 → Prima, 10 → Bukan, 1 → Bukan, 0 → Bukan.'],
['Tiga jenis test','Positive (data normal, mis. 7 → Prima), Negative (data tidak valid, mis. "ABC" → error handling), Boundary (nilai batas, mis. n=0, 1, 2).'],
['Debugging','Syntax error (dicegat interpreter), runtime error (mis. bagi nol atau index di luar batas), logic error (jalan tanpa error tetapi hasil salah, paling sulit dan terkait model matematis). Contoh: age &gt; 17 yang seharusnya age &gt;= 17.'],
['Testing vs validasi','Testing: apakah program sesuai semua kasus uji? Validasi: apakah model dan hasil sesuai masalah nyata? Jarak A→B yang salah dicatat membuat hasil tidak valid walau algoritmanya benar.'],
['Evaluasi algoritma','Correctness, efisiensi (waktu dan memori), dan scalability. Cek prima naif memeriksa 2 sampai n−1 dengan kompleksitas O(n), versi optimal sampai √n dengan O(√n).'],
['Enam pertanyaan evaluasi','Benar di semua test case? Ada input yang membuatnya gagal? Perilaku bila data 10× lebih besar? Masih efisien pada skala lebih besar? Apa keterbatasannya? Apa yang bisa dikembangkan?'],
['Dokumentasi 8 bab','Bab 1 Pendahuluan, 2 Analisis Masalah, 3 Model Matematika, 4 Algoritma, 5 Implementasi, 6 Testing, 7 Evaluasi, 8 Kesimpulan. Dokumentasi bukan sekadar screenshot, melainkan catatan ilmiah yang bisa dipahami, direplikasi, dievaluasi, dan dikembangkan.'],
['Notasi model','Variabel &amp; himpunan: x, y, z ∈ A. Relasi: R ⊆ A × B. Fungsi: f : A → B. Graf: G = (V, E) atau G = (V, E, W).']],
o:'Output: program Python teruji, dokumentasi delapan bab, tabel test case dengan hasil aktual, analisis evaluasi, visualisasi bila relevan, dan README untuk replikasi.'},
{n:'Presentasi Final',c:[['Tujuan','Membuktikan bahwa kamu paham solusi dari akar matematis sampai ekspresi komputasional: komunikasi ilmiah, demonstrasi nyata, dan pertahanan teknis.'],
['Alur 11 slide','1 Masalah, 2 Tujuan, 3 Model matematika, 4 Konsep matematika diskrit (plus justifikasi), 5 Algoritma (visual), 6 Pseudocode, 7 Implementasi, 8 Demo, 9 Hasil testing, 10 Evaluasi, 11 Kesimpulan.'],
['Implementasi di slide','Jangan tampilkan 300 baris kode lalu membacanya. Tampilkan struktur data model, fungsi inti algoritma, satu atau dua snippet terpenting, dan output program.'],
['Demo','Gunakan minimal dua input berbeda agar terbukti program bekerja umum, bukan untuk satu kasus saja.'],
['Tabel testing','Tampilkan T1 positive, T2 boundary, T3 negative dengan expected vs actual dan status Pass sebagai bukti verifikasi sistematis.'],
['Evaluasi & kesimpulan','Evaluasi: kelebihan, kekurangan, pengembangan. Kesimpulan: apakah masalah terselesaikan (acu hasil testing dan validasi) dan apa kontribusi matematika diskrit dibanding solusi ad-hoc.']],
o:'Penilaian: Project + Presentation + Demonstration. Tidak ada UAS.'}];
var tb=$('tabs');PT.forEach(function(p,i){var b=el('button','tab',p.n);b.onclick=function(){pt(i)};tb.appendChild(b)});
function pt(i){[].forEach.call(tb.children,function(c,j){c.classList.toggle('on',i===j)});var g=$('pcards');g.innerHTML='';PT[i].c.forEach(function(c,k){var d=el('div','card tl','<h3>'+c[0]+'</h3><p>'+c[1]+'</p>');d.style.animation='rise .5s '+(k*60)+'ms backwards';g.appendChild(d)});$('pout').innerHTML=PT[i].o}pt(0);
[['Smart Navigation','Teori graf','Bagaimana menemukan rute terpendek antar gedung berdasarkan jarak aktual? Model: G=(V,E,W), V={R,F,P,L,M}, E={RF,RP,FL,PL,LM}, W: E → ℝ⁺. Algoritma Dijkstra.'],
['Rekomendasi Mata Kuliah','Himpunan, relasi, fungsi','M={AI,DB,NLP,ML}, P={Python,Data,AI}, rekomendasi = M ∩ P. Relasi R ⊆ M×C; bila satu mahasiswa dipetakan ke banyak mata kuliah, ia bukan fungsi.'],
['Sistem Penjadwalan','Himpunan, relasi, KPK, logika','Server A tiap 12 menit, server B tiap 18 menit. Pertemuan pertama: KPK(12,18) = 36 menit.'],
['Analisis Jaringan Komputer','Graf & matriks','Router dengan koneksi terbanyak (degree), pemetaan lewat adjacency matrix, dan rute terpendek antar perangkat.'],
['Sistem Verifikasi Data','Fungsi, bilangan bulat, modulus','Validasi nomor identitas dengan aritmetika modular, mis. digit_check = n mod 10, dan hash sederhana.']].forEach(function(p){$('proj').appendChild(el('div','card','<h3>'+p[0]+'</h3><p><b>'+p[1]+'</b></p><p>'+p[2]+'</p>'))});
/* lab */
var lt=$('ltabs');['Dijkstra','Bilangan prima','KPK','Himpunan'].forEach(function(n,i){var b=el('button','tab'+(i?'':' on'),n);b.onclick=function(){[].forEach.call(lt.children,function(c,j){c.classList.toggle('on',i===j);$('l'+j).hidden=i!==j});var c=$('l'+i);c.style.animation='none';void c.offsetWidth;c.style.animation='rise .5s'};lt.appendChild(b)});
var N={R:[70,160],F:[230,55],P:[230,265],L:[400,160],M:[550,160]},E=[['R','F',120],['R','P',200],['F','L',150],['P','L',90],['L','M',80]],gs=$('gsvg'),NS='http://www.w3.org/2000/svg';
function s(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
E.forEach(function(e){var a=N[e[0]],b=N[e[1]];var l=s('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:'edge',id:'e'+e[0]+e[1]});gs.appendChild(l);var t=s('text',{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2-10,class:'w'});t.textContent=e[2]+' m';gs.appendChild(t)});
for(var k in N){var g=s('g',{class:'node',id:'n'+k});g.appendChild(s('circle',{cx:N[k][0],cy:N[k][1],r:26}));var t=s('text',{x:N[k][0],y:N[k][1]});t.textContent=k;g.appendChild(t);gs.appendChild(g);[$('gs'),$('ge')].forEach(function(o){var op=el('option','',k+' ('+{R:'Rektorat',F:'Fakultas',P:'Perpustakaan',L:'Laboratorium',M:'Masjid'}[k]+')');op.value=k;o.appendChild(op)})}
$('ge').value='M';var gt=[];
$('gb').onclick=function(){gt.forEach(clearTimeout);gt=[];var a=$('gs').value,b=$('ge').value;[].forEach.call(gs.querySelectorAll('.node,.edge'),function(x){x.classList.remove('v','p')});
var d={},pr={},vis={},ord=[];for(var k in N)d[k]=Infinity;d[a]=0;
while(1){var u=null;for(var k in N)if(!vis[k]&&(u===null||d[k]<d[u]))u=k;if(u===null||d[u]===Infinity)break;vis[u]=1;ord.push(u);if(u===b)break;E.forEach(function(e){var v=e[0]===u?e[1]:e[1]===u?e[0]:null;if(v&&!vis[v]&&d[u]+e[2]<d[v]){d[v]=d[u]+e[2];pr[v]=u}})}
var path=[],c=b;while(c){path.unshift(c);c=pr[c]}
$('gr').innerHTML='Memproses simpul...';ord.forEach(function(u,i){gt.push(setTimeout(function(){$('n'+u).classList.add('v')},i*450))});
gt.push(setTimeout(function(){if(path[0]!==a){$('gr').textContent='Tidak ada rute.';return}path.forEach(function(u,i){$('n'+u).classList.add('p');if(i){var x=document.getElementById('e'+path[i-1]+u)||document.getElementById('e'+u+path[i-1]);x&&x.classList.add('p')}});$('gr').innerHTML='<b>Rute:</b> '+path.join(' → ')+'<br><b>Total jarak:</b> '+d[b]+' m<br><small>Urutan simpul diproses Dijkstra: '+ord.join(', ')+'</small>'},ord.length*450+200))};
function prime(){var n=Math.floor(+$('pn').value),r=$('pr');if(isNaN(n)){r.textContent='Masukkan bilangan bulat.';return}var p=n>=2,c1=0,c2=0;if(p){for(var i=2;i<n;i++){c1++;if(n%i===0){p=false;break}}for(var j=2;j<=Math.floor(Math.sqrt(n));j++){c2++;if(n%j===0)break}}r.innerHTML='<b>'+n+(p?' adalah bilangan prima':' bukan bilangan prima')+'</b><br>Algoritma naif O(n): '+c1+' pengecekan<br>Algoritma optimal O(√n): '+c2+' pengecekan'}
$('pn').oninput=prime;prime();
function gcd(a,b){return b?gcd(b,a%b):a}
function kpk(){var a=Math.max(1,Math.floor(+$('ka').value)||1),b=Math.max(1,Math.floor(+$('kb').value)||1),l=a/gcd(a,b)*b,m=[];for(var i=1;i<=5;i++)m.push(l*i);$('kr').innerHTML='<b>KPK('+a+', '+b+') = '+l+' menit</b><br>Kedua server bertemu pada menit: '+m.join(', ')+', ...'}
$('ka').oninput=$('kb').oninput=kpk;kpk();
var M=['AI','DB','NLP','ML'],P={Python:1,Data:1,AI:1};
['AI','DB','NLP','ML','Python','Data'].forEach(function(x){var c=el('button','chip'+(P[x]?' on':''),x);c.onclick=function(){if(P[x])delete P[x];else P[x]=1;c.classList.toggle('on');sets()};$('sc').appendChild(c)});
function sets(){var i=M.filter(function(x){return P[x]});$('sr').innerHTML='M = {'+M.join(', ')+'}<br>P = {'+Object.keys(P).join(', ')+'}<br><b>M ∩ P = {'+i.join(', ')+'}</b>'+(i.length?'':' (himpunan kosong, tidak ada rekomendasi)')}sets();
/* tanya jawab */
[['Apa masalah yang diselesaikan?','Jawaban harus spesifik (menyebut konteks dan domain), terukur (ada parameter yang bisa dikuantifikasi), dan sesuai implementasi program.'],
['Mengapa dapat dimodelkan secara matematis?','Hubungan objek masalah dan konsep matematis harus jelas, tidak dipaksakan. Contoh: gedung → vertex, jalan → edge, jarak → weight.'],
['Konsep apa yang digunakan?','Jangan hanya bilang "teori graf". Sebut subkonsepnya, mis. weighted graph untuk jaringan jalan dan Dijkstra yang bekerja pada bobot non-negatif untuk shortest path.'],
['Bagaimana model matematikanya?','Tulis G=(V,E,W) lalu definisikan komponennya: V himpunan gedung, E ⊆ V×V himpunan jalur, W: E → ℝ⁺ fungsi bobot jarak. Pahami alasan tiap komponen, jangan menghafal.'],
['Bagaimana algoritmanya?','Jelaskan logika secara verbal, bukan hanya menunjuk kode. Tunjukkan mengapa tiap langkah diperlukan.'],
['Mengapa algoritma ini dipilih?','Bukan "karena contoh di internet". Contoh: masalah butuh shortest path pada bobot non-negatif, Dijkstra menjamin optimal dengan kompleksitas O((V+E) log V) yang efisien untuk graf kampus.'],
['Bagaimana implementasinya?','Jelaskan struktur data (mengapa adjacency list dibanding matrix, apa trade-off-nya), fungsi utama per tahap pipeline, baris inti algoritma, dan verifikasi output.'],
['Bagaimana validasi hasilnya?','Tunjukkan tabel test case (input, expected, actual), bandingkan dengan perhitungan manual, dan pastikan data akurat mewakili masalah nyata.'],
['Apa keterbatasan solusi?','Mengakui keterbatasan adalah nilai plus. Contoh: hanya jarak statis, belum memperhitungkan kemacetan atau perubahan jalur secara dinamis.']].forEach(function(q,i){var d=el('div','qa rv','<button><span>'+(i+1)+'. '+q[0]+'</span><span class="pl">＋</span></button><div>'+q[1]+'</div>');d.firstChild.onclick=function(){d.classList.toggle('on')};$('qa').appendChild(d)});
var R=[['Identifikasi & Analisis Masalah',15,'Ketepatan framing masalah'],['Model Matematika',20,'Relevansi dan ketepatan notasi'],['Algoritma & Pseudocode',15,'Kejelasan dan ketepatan logika'],['Implementasi Python',20,'Kualitas kode dan kesesuaian model'],['Testing & Validasi',10,'Kelengkapan dan sistematisitas'],['Dokumentasi',5,'Kelengkapan dan keterbacaan'],['Presentasi & Demo',10,'Kejelasan komunikasi ilmiah'],['Tanya Jawab',5,'Kedalaman pemahaman individual']];
R.forEach(function(r){$('bars').appendChild(el('div','','<b>'+r[0]+'</b> <span>· '+r[2]+'</span> <b style="float:right">'+r[1]+'%</b><i data-w="'+r[1]*4.5+'"></i>'))});
[['🔢 Matematika adalah fondasi','Program yang baik berakar pada model matematika yang tepat.'],['🔗 Setiap lapisan terhubung','Masalah → Model → Algoritma → Program → Output adalah rantai logis tak terputus.'],['🧪 Berjalan ≠ benar','Kebenaran harus dibuktikan lewat testing dan validasi, bukan diasumsikan.'],['📋 Keterbatasan adalah pemahaman','Mengakui batas model dan solusi adalah tanda kematangan berpikir ilmiah.']].forEach(function(p){$('pr4').appendChild(el('div','card','<h3>'+p[0]+'</h3><p>'+p[1]+'</p>'))});
/* reveal & progress */
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');[].forEach.call(e.target.querySelectorAll('[data-w]'),function(b){b.style.width=Math.min(100,b.dataset.w)+'%'});io.unobserve(e.target)}})},{threshold:.08});[].forEach.call(rv,function(x){io.observe(x)})}else{[].forEach.call(rv,function(x){x.classList.add('in')});[].forEach.call(document.querySelectorAll('[data-w]'),function(b){b.style.width=b.dataset.w+'%'})}
addEventListener('scroll',function(){var h=document.documentElement;$('bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
/* kursor */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
var g=el('div','cg');document.body.appendChild(g);var tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty;
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;g.style.opacity='.14';var hr=$('hero').getBoundingClientRect();if(hr.bottom>0){var px=(e.clientX/innerWidth-.5),py=(e.clientY/innerHeight-.5);[].forEach.call(document.querySelectorAll('.sym'),function(s){var d=+s.style.getPropertyValue('--d');s.style.transform='translate('+(px*d*2)+'px,'+(py*d*2)+'px)'})}
var c=e.target.closest&&e.target.closest('.card');if(!c)return;var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');if(c.classList.contains('lab')||c.classList.contains('bars'))return;c.style.transform='perspective(700px) rotateX('+(((y/r.height)-.5)*-8)+'deg) rotateY('+(((x/r.width)-.5)*8)+'deg) translateY(-3px)'});
document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('.card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
document.addEventListener('pointerleave',function(){g.style.opacity='0'});
(function l(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;g.style.transform='translate3d('+(cx-170)+'px,'+(cy-170)+'px,0)';requestAnimationFrame(l)})()}

/* mata anggota mengikuti kursor */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
var avs=document.querySelectorAll('.av');
addEventListener('pointermove',function(e){
[].forEach.call(avs,function(a){var r=a.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/220);
a.style.transform='translate('+(dx/d*k*6)+'px,'+(dy/d*k*6)+'px)';
[].forEach.call(a.querySelectorAll('.pu'),function(p){p.style.transform='translate('+(dx/d*4)+'px,'+(dy/d*4)+'px)'})})
},{passive:true})}

/* ===== kode python (input & output diisi sendiri) ===== */
var CODES=[
{n:'Dijkstra',f:'dijkstra',d:'Rute terpendek antar gedung kampus (R = Rektorat, F = Fakultas, P = Perpustakaan, L = Laboratorium, M = Masjid). Graf G = (V, E, W) disimpan sebagai adjacency list berbobot; bobot jarak adalah angka contoh.',
q:[['Titik awal','mis. R','Titik awal (R/F/P/L/M): '],['Titik tujuan','mis. M','Titik tujuan (R/F/P/L/M): ']],
c:`import heapq

# Model: G = (V, E, W), bobot dalam meter (angka contoh)
graph = {
    "R": {"F": 120, "P": 200},
    "F": {"R": 120, "L": 150},
    "P": {"R": 200, "L": 90},
    "L": {"F": 150, "P": 90, "M": 80},
    "M": {"L": 80},
}

def dijkstra(graph, start, goal):
    dist = {v: float("inf") for v in graph}
    prev = {}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        if u == goal:
            break
        for v, w in graph[u].items():
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                prev[v] = u
                heapq.heappush(pq, (nd, v))
    path, node = [], goal
    while node != start:
        path.append(node)
        node = prev[node]
    path.append(start)
    return path[::-1], dist[goal]

start = input("Titik awal (R/F/P/L/M): ").strip().upper()
goal = input("Titik tujuan (R/F/P/L/M): ").strip().upper()

if start not in graph or goal not in graph:
    print("Titik tidak dikenal")
else:
    route, total = dijkstra(graph, start, goal)
    print("Rute:", " -> ".join(route))
    print("Total jarak:", total, "m")`,
run:function(v){var G={R:{F:120,P:200},F:{R:120,L:150},P:{R:200,L:90},L:{F:150,P:90,M:80},M:{L:80}},h=Object.prototype.hasOwnProperty,a=v[0].trim().toUpperCase(),b=v[1].trim().toUpperCase();
if(!h.call(G,a)||!h.call(G,b))return['Titik tidak dikenal'];
var d={},pr={},vis={},k,u,w,nd;for(k in G)d[k]=Infinity;d[a]=0;
while(true){u=null;for(k in G)if(!vis[k]&&(u===null||d[k]<d[u]))u=k;if(u===null||d[u]===Infinity)break;vis[u]=1;if(u===b)break;for(w in G[u]){nd=d[u]+G[u][w];if(nd<d[w]){d[w]=nd;pr[w]=u}}}
var p=[],n=b;while(n!==a){p.push(n);n=pr[n]}p.push(a);p.reverse();
return['Rute: '+p.join(' -> '),'Total jarak: '+d[b]+' m']}},
{n:'Bilangan prima',f:'prima',d:'Cek bilangan prima yang hanya memeriksa pembagi sampai akar n, sehingga kompleksitasnya O(√n), bukan O(n).',
q:[['Bilangan n','mis. 97','Masukkan bilangan n: ']],
c:`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

try:
    n = int(input("Masukkan bilangan n: "))
    if is_prime(n):
        print(f"{n} adalah bilangan prima")
    else:
        print(f"{n} bukan bilangan prima")
except ValueError:
    print("Input harus berupa bilangan bulat")`,
run:function(v){return cPrime(v[0])}},
{n:'KPK server',f:'kpk',d:'Penjadwalan dua server periodik. Pertemuan pertama keduanya terjadi pada KPK dari kedua periode.',
q:[['Periode server A (menit)','mis. 12','Periode server A (menit): '],['Periode server B (menit)','mis. 18','Periode server B (menit): ']],
c:`from math import gcd

def kpk(a, b):
    return a * b // gcd(a, b)

try:
    a = int(input("Periode server A (menit): "))
    b = int(input("Periode server B (menit): "))
    if a < 1 or b < 1:
        raise ValueError
    l = kpk(a, b)
    print(f"KPK({a}, {b}) = {l} menit")
    print("Server bertemu pada menit:", [l * i for i in range(1, 6)])
except ValueError:
    print("Masukkan bilangan bulat positif")`,
run:function(v){var a=cInt(v[0]),b=cInt(v[1]);if(a===null||b===null||a<1n||b<1n)return['Masukkan bilangan bulat positif'];
if(v[0].trim().length>30||v[1].trim().length>30)return['(Simulasi dibatasi sampai 30 digit)'];
function g(x,y){while(y){var t=x%y;x=y;y=t}return x}var l=a*b/g(a,b),m=[];for(var i=1n;i<=5n;i++)m.push(String(l*i));
return['KPK('+a+', '+b+') = '+l+' menit','Server bertemu pada menit: ['+m.join(', ')+']']}},
{n:'Himpunan',f:'himpunan',d:'Operasi himpunan untuk rekomendasi mata kuliah. M adalah himpunan mata kuliah, P adalah kompetensi mahasiswa. Pisahkan elemen dengan koma.',
q:[['Himpunan M','mis. AI, DB, NLP, ML','Himpunan M (pisahkan dengan koma): '],['Himpunan P','mis. Python, Data, AI','Himpunan P (pisahkan dengan koma): ']],
c:`M = {x.strip() for x in input("Himpunan M (pisahkan dengan koma): ").split(",") if x.strip()}
P = {x.strip() for x in input("Himpunan P (pisahkan dengan koma): ").split(",") if x.strip()}

print("M ∩ P =", sorted(M & P))
print("M ∪ P =", sorted(M | P))
print("M − P =", sorted(M - P))
print("P − M =", sorted(P - M))`,
run:function(v){function st(s){var o=new Set();s.split(',').forEach(function(x){x=x.trim();if(x)o.add(x)});return o}
var M=st(v[0]),P=st(v[1]);function L(f){return cList(Array.from(f).sort())}
return['M ∩ P = '+L(cFilter(M,function(x){return P.has(x)})),'M ∪ P = '+L(new Set(Array.from(M).concat(Array.from(P)))),'M − P = '+L(cFilter(M,function(x){return!P.has(x)})),'P − M = '+L(cFilter(P,function(x){return!M.has(x)}))]}},
{n:'Struktur modular',f:'main',d:'Kerangka main.py: setiap fungsi memetakan satu lapisan pipeline (input, model, algoritma, proses, output) sehingga bisa diuji sendiri.',
q:[['Bilangan n','mis. 97','Masukkan bilangan n: ']],
c:`def input_data():
    return int(input("Masukkan bilangan n: "))

def mathematical_model(n):
    # n prima jika n > 1 dan tidak ada d (2 <= d <= akar n) dengan n mod d = 0
    batas = int(n ** 0.5) if n >= 0 else 0
    return {"n": n, "batas": batas}

def algorithm(model):
    n, batas = model["n"], model["batas"]
    if n < 2:
        return False
    for d in range(2, batas + 1):
        if n % d == 0:
            return False
    return True

def process(n):
    return algorithm(mathematical_model(n))

def output(n, hasil):
    if hasil:
        print(f"{n} adalah bilangan prima")
    else:
        print(f"{n} bukan bilangan prima")

def main():
    try:
        n = input_data()
    except ValueError:
        print("Input harus berupa bilangan bulat")
        return
    output(n, process(n))

if __name__ == "__main__":
    main()`,
run:function(v){return cPrime(v[0])}},
{n:'Test case',f:'testing',d:'Pengujian sistematis: isi data uji dan hasil yang kamu harapkan, lalu program membandingkan expected dengan actual. Coba data normal (positive), nilai batas (boundary), dan input tidak valid (negative).',
q:[['Data uji','mis. 7 atau ABC','Data uji: '],['Hasil yang diharapkan','True / False / Input tidak valid','Hasil yang diharapkan (True/False/Input tidak valid): ']],
c:`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

def safe_is_prime(x):
    try:
        return is_prime(int(x))
    except ValueError:
        return "Input tidak valid"

data = input("Data uji: ")
expected = input("Hasil yang diharapkan (True/False/Input tidak valid): ").strip()

actual = safe_is_prime(data)
status = "Pass" if str(actual) == expected else "Fail"
print(f"input={data}, expected={expected}, actual={actual} -> {status}")`,
run:function(v){var n=cInt(v[0]),act;if(n===null)act='Input tidak valid';else if(n>1000000000000n)return['(Simulasi dibatasi sampai 10^12)'];else act=cIsPrime(n)?'True':'False';
var e=v[1].trim();return['input='+v[0]+', expected='+e+', actual='+act+' -> '+(act===e?'Pass':'Fail')]}}
];
function cInt(s){return /^\s*[+-]?\d+\s*$/.test(s)?BigInt(s.trim()):null}
function cIsPrime(n){if(n<2n)return false;var nn=Number(n),lim=Math.floor(Math.sqrt(nn));for(var i=2;i<=lim;i++)if(nn%i===0)return false;return true}
function cPrime(s){var n=cInt(s);if(n===null)return['Input harus berupa bilangan bulat'];if(n>1000000000000n)return['(Simulasi di browser dibatasi sampai 10^12. Jalankan kodenya di Python untuk angka lebih besar.)'];return[n+(cIsPrime(n)?' adalah bilangan prima':' bukan bilangan prima')]}
function cFilter(S,f){var o=[];S.forEach(function(x){if(f(x))o.push(x)});return o}
function cRepr(s){var q=(s.indexOf("'")>-1&&s.indexOf('"')===-1)?'"':"'";return q+s.replace(/\\/g,'\\\\').split(q).join('\\'+q)+q}
function cList(a){return'['+a.map(cRepr).join(', ')+']'}
var cRE=/(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(def|return|if|else|elif|for|while|in|import|from|continue|break|not|and|or|print|True|False|None|try|except|raise|is)\b|\b(\d+\.?\d*)\b|\b([A-Za-z_]\w*)(?=\()/gm;
function cEsc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function cHl(src){var out='',last=0,m;cRE.lastIndex=0;while((m=cRE.exec(src))){out+=cEsc(src.slice(last,m.index));var k=m[1]?'c':m[2]?'s':m[3]?'k':m[4]?'n':'f';out+='<span class="t'+k+'">'+cEsc(m[0])+'</span>';last=cRE.lastIndex}return out+cEsc(src.slice(last))}
var ctabs=$('ctabs'),cur=0;
CODES.forEach(function(x,i){x.c=x.c.replace(/\r/g,'');var b=el('button','tab',x.n);b.onclick=function(){cShow(i)};ctabs.appendChild(b)});
function cIdle(){var o=$('cout');o.className='idle';o.textContent='Isi input di atas, lalu tekan Jalankan.'}
function cShow(i){var x=CODES[i];cur=i;[].forEach.call(ctabs.children,function(b,j){b.classList.toggle('on',i===j)});
$('cname').textContent='kode_'+x.f+'.py';$('cdesc').textContent=x.d;
$('cbody').innerHTML=cHl(x.c).split('\n').map(function(l,k){return '<span class="ln" style="--i:'+Math.min(k,40)+'">'+l+'</span>'}).join('');
var ci=$('cin');ci.innerHTML='';x.q.forEach(function(q,k){var d=el('div','','<label>'+q[0]+'</label>'),inp=el('input');inp.type='text';inp.id='ci'+k;inp.placeholder=q[1];inp.autocomplete='off';inp.onkeydown=function(e){if(e.key==='Enter')cRun()};d.appendChild(inp);ci.appendChild(d)});
cIdle()}
function cRun(){var x=CODES[cur],v=x.q.map(function(q,k){return $('ci'+k).value}),out=[];
x.q.forEach(function(q,k){out.push(q[2]+v[k])});
try{out=out.concat(x.run(v))}catch(e){out.push('Terjadi kesalahan: '+e.message)}
var o=$('cout');o.className='';o.textContent=out.join('\n');var t=document.querySelector('.term');t.style.animation='none';void t.offsetWidth;t.style.animation='rise .5s'}
$('crun').onclick=cRun;
$('creset').onclick=function(){[].forEach.call(document.querySelectorAll('#cin input'),function(i){i.value=''});cIdle()};
cShow(0);
$('ccopy').onclick=function(){var b=this,txt=CODES[cur].c;
function done(){b.textContent='Tersalin ✓';setTimeout(function(){b.textContent='Salin kode'},1600)}
function fb(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(ta)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fb)}else{fb()}};
})();
