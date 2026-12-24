/* ===== PENGATURAN ===== */
const WA_NUMBER = '6281271924677'; // ganti dengan nomor WhatsApp asli (format 62...)
const IMG_DIR = 'assets/img/';     // foto asli: satu folder per paket, mis. assets/img/couple/1.jpg sampai 4.jpg

// Kontak & lokasi (contoh, ganti dengan data asli)
const CONTACT = {
  phoneDisplay: '+62 812-3456-7890',
  email: 'halo@agianstudio.com',
  tiktok: 'agianstudio',
  instagram: [['Agian Studio', 'agian.studio'], ['Agian Production', 'agianproduction'], ['Alecca Wedding Organizer', 'alecca.wo'], ['Alecca Decoration', 'alecca.decoration']]
};
// query = kata kunci yang dicari di Google Maps (nama tempat atau alamat lengkap)
const LOCATIONS = [
  { name: 'Studio 3', address: 'Jl. Tribrata, Cemp. Permai, Kec. Gading Cemp., Kota Bengkulu, Bengkulu 38211', hours: 'Setiap hari, 09.00 - 18.00', query: 'Alecca Decoration' },
  { name: 'Lokasi 2', address: 'Jl. Contoh No. 34, Kota Bengkulu', hours: 'Setiap hari, 09.00 - 18.00', query: 'Bengkulu City Center' }
];


// Video: src = tautan Reels Instagram ATAU file mp4 (mis. 'assets/video/couple.mp4'). Kosongkan jika belum ada.
// poster = nama gambar sampul di assets/img/ (tanpa ekstensi); u = foto demo sementara
const VIDEOS = [
  { title: 'Highlight Pernikahan', brand: 'Agian Production', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster: 'video/1', u: '1519741497674-611481863552' }, // video contoh
  { title: 'Sesi Keluarga', brand: 'Agian Studio', src: '', poster: 'video/2', u: '1511895426328-dc8714191300' },
  { title: 'Dekorasi Pelaminan', brand: 'Alecca Wedding Organizer', src: 'https://www.instagram.com/reel/DetSyWgyUoI/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==', poster: 'video/3', u: '1465495976277-4387d4b0b4c6' },
  { title: 'Behind the Scenes', brand: 'Agian Studio', src: '', poster: 'video/4', u: '1529634806980-85c3dd6d34ac' },
  { title: 'Agian Studio', brand: 'Agian Studio', src: '', poster: 'video/5', u: '1529634806980-85c3dd6d34ac' }
];

const BRANDS = {
  studio:     { tag: 'Studio foto untuk momen sehari-hari dan perayaan kecil.' },
  production: { tag: 'Fotografi untuk hari pernikahan dan cerita sebelum dan sesudahnya.' },
  alecca:     { tag: 'Perencanaan dan dekorasi, supaya Anda tenang di hari H.' }
};

// [brand, slug, nama, harga mulai dari, deskripsi, fitur, id foto demo Unsplash]
const PACKAGES = [
  ['studio','couple','Couple',350000,'Sesi berdua dengan arahan pose yang santai.',['30 menit sesi','10 foto edit','Semua file asli'],'1529634806980-85c3dd6d34ac'],
  ['studio','group','Group',450000,'Untuk teman, komunitas, atau tim kecil.',['45 menit sesi','Sampai 8 orang','15 foto edit'],'1529156069898-49953e39b3ac'],
  ['studio','graduation','Graduation',400000,'Foto wisuda lengkap dengan toga dan keluarga.',['40 menit sesi','Kostum toga tersedia','12 foto edit'],'1523050854058-8df90110c9f1'],
  ['studio','family','Family',500000,'Foto keluarga yang hangat dan natural.',['45 menit sesi','Sampai 6 orang','1 cetak 10R'],'1511895426328-dc8714191300'],
  ['studio','maternity','Maternity',550000,'Mengabadikan masa kehamilan dengan lembut.',['60 menit sesi','Gaun tersedia','15 foto edit'],'1544005313-94ddf0286df2'],
  ['studio','kids','Kids',300000,'Sesi anak yang sabar dan menyenangkan.',['30 menit sesi','Properti lucu','8 foto edit'],'1503454537195-1dcabb73ffb9'],
  ['studio','photo-id','Photo ID',50000,'Pas foto rapi untuk berbagai keperluan.',['Selesai di tempat','Semua ukuran','Latar merah/biru'],'1507003211169-0a1dd7228f2d'],
  ['studio','ulang-tahun','Ulang Tahun',400000,'Dokumentasi pesta ulang tahun yang meriah.',['60 menit sesi','Dekor sederhana','12 foto edit'],'1530103043960-ef38714abb15'],
  ['studio','pet-owner','Pet & Owner',350000,'Sesi bersama hewan kesayangan.',['40 menit sesi','Sabar dengan hewan','10 foto edit'],'1587300003388-59208cc962cb'],
  ['studio','lebaran','Lebaran Package',600000,'Foto keluarga bernuansa Lebaran.',['Backdrop khusus','Sampai 10 orang','1 cetak 10R'],'1604881991720-f91add269bed'],
  ['production','prewedding','Prewedding',2500000,'Foto sebelum menikah di lokasi pilihan Anda.',['Fotografer + asisten','2 lokasi','30 foto edit'],'1519741497674-611481863552'],
  ['production','engagement','Engagement',1800000,'Dokumentasi lamaran dan tunangan.',['4 jam liputan','Foto + video singkat','Album digital'],'1511285560929-80b456fea0bc'],
  ['production','honeymoon','Honeymoon',3000000,'Fotografer menemani perjalanan bulan madu.',['Setengah hari','1 lokasi','40 foto edit'],'1469371670807-013ccf25f16a'],
  ['production','photobooth','Photobooth your event',1500000,'Photobooth untuk acara Anda, cetak langsung.',['3 jam layanan','Cetak tak terbatas','Desain frame custom'],'1492684223066-81342ee5ff30'],
  ['alecca','wedding-organizer','Wedding Organizer',7500000,'Pendampingan penuh dari persiapan sampai acara selesai.',['Konsultasi + rundown','Tim hari H','Koordinasi vendor'],'1465495976277-4387d4b0b4c6'],
  ['alecca','wedding-decoration','Wedding Decoration',5000000,'Dekorasi pelaminan dan area acara.',['Konsep + desain','Pelaminan','Dekor area tamu'],'1519225421980-715cb0215aed'],
  ['alecca','wedding-decoration','Poltekes',5000000,'Dekorasi pelaminan dan area acara.',['Konsep + desain','Pelaminan','Dekor area tamu'],'1519225421980-715cb0215aed']
];
const VARIANTS = [['Basic',1],['Plus',1.6],['Premium',2.4]];

/* ===== UTILITAS ===== */
const $ = (s, r = document) => r.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const rp = n => n.toLocaleString('id-ID');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const waLink = t => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

// Foto: coba file lokal (jpg, jpeg, png, webp) -> foto demo -> disembunyikan (blok warna) jika semuanya gagal
const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
function loadImg(img, slug, u, bases = [IMG_DIR], onMiss) {
  const tries = bases.flatMap(b => EXTS.map(e => `${b}${slug}.${e}`));
  let step = 0;
  const demo = () => u.startsWith('http') ? u : `https://images.unsplash.com/photo-${u}?auto=format&fit=crop&w=800&q=70`;
  const next = () => {
    if (step < tries.length) img.src = tries[step++];
    else if (step++ === tries.length) { if (onMiss) onMiss(); if (u) img.src = demo(); else img.style.display = 'none'; }
    else img.style.display = 'none';
  };
  img.onerror = next;
  img.loading = 'lazy';
  next();
}
document.querySelectorAll('.marq .track').forEach(t => [...t.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); t.appendChild(k); }));
document.querySelectorAll('img[data-slug]').forEach(i => loadImg(i, i.dataset.slug, i.dataset.u));

/* ===== ROLLING NUMBERS ===== */
function roll(el, value, suffix = '') {
  const s = rp(value);
  if (el.dataset.len !== String(s.length)) {
    el.innerHTML = [...s].map(c => /\d/.test(c)
      ? `<span class="d"><i>${[0,1,2,3,4,5,6,7,8,9].map(n => `<b>${n}</b>`).join('')}</i></span>`
      : `<span>${c}</span>`).join('') + (suffix ? `<span>${suffix}</span>` : '');
    el.dataset.len = s.length;
  }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.querySelectorAll('.d i').forEach((col, k) => {
      const digits = [...s].filter(c => /\d/.test(c));
      col.style.transform = `translateY(${-digits[k] * 1.1}em)`;
    });
  }));
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { roll(e.target, +e.target.dataset.n, e.target.dataset.suffix); io.unobserve(e.target); }
}), { threshold: .5 });
document.querySelectorAll('.stats .num').forEach(n => { roll(n, 0, n.dataset.suffix); n.dataset.len = ''; io.observe(n); });

/* ===== TAB BRAND + KATALOG ===== */
const grid = $('#grid'), tabs = $('.tabs'), ind = $('.ind'), tagline = $('#tagline');
let current = 'studio';

function moveInd() {
  const on = $('.tabs button.on');
  ind.style.left = on.offsetLeft + 'px';
  ind.style.width = on.offsetWidth + 'px';
}
function render(brand) {
  grid.innerHTML = '';
  PACKAGES.filter(p => p[0] === brand).forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card'; card.style.setProperty('--i', i); card.tabIndex = 0;
    card.innerHTML = `<div class="ph"><img alt="Paket ${p[2]}"></div>
      <div class="meta"><h3>${p[2]}</h3><p class="from">Mulai dari <strong>Rp ${rp(p[3])}</strong></p></div>`;
    loadImg($('img', card), p[1] + '/1', p[6]);
    card.onclick = () => openDetail(p, card);
    card.onkeydown = e => { if (e.key === 'Enter') openDetail(p, card); };
    grid.appendChild(card);
  });
}
async function setBrand(brand) {
  if (brand === current) return;
  current = brand;
  tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.brand === brand));
  document.body.dataset.brand = brand;
  moveInd();
  tagline.classList.add('swap');
  grid.querySelectorAll('.card').forEach(c => c.classList.add('out'));
  await wait(reduce ? 0 : 230);
  tagline.textContent = BRANDS[brand].tag; tagline.classList.remove('swap');
  render(brand);
}
tabs.querySelectorAll('button').forEach(b => b.onclick = () => setBrand(b.dataset.brand));
tagline.textContent = BRANDS.studio.tag;
render('studio');
document.fonts.ready.then(moveInd);
addEventListener('resize', moveInd);

/* ===== DETAIL PAKET (shared element) ===== */
const dlg = $('#dlg'), dimg = $('#dimg');
let activeCardImg = null, activePkg = null, mult = 1;
const vt = fn => (!reduce && document.startViewTransition) ? document.startViewTransition(fn) : (fn(), { finished: Promise.resolve() });

const PHOTOS = 4;
// Isi tambahan per brand. Plus = Basic + tambahan Plus, Premium = Plus + tambahan Premium (contoh)
const EXTRAS = {
  studio: [[], ['Tambahan waktu sesi 15 menit', 'Tambahan 5 foto edit', '1 cetak 4R'], ['Ganti kostum 2 kali', 'Retouch semua foto', '1 cetak 10R berbingkai']],
  production: [[], ['Tambahan 1 jam liputan', 'Tambahan 10 foto edit', 'Album cetak 20 halaman'], ['Tim fotografer 2 orang', 'Video highlight 1 menit', 'Album cetak premium + box']],
  alecca: [[], ['Tim hari H bertambah 2 orang', 'Revisi konsep 2 kali', 'Technical meeting dengan vendor'], ['Koordinator pribadi sejak persiapan', 'Simulasi acara sebelum hari H', 'Laporan akhir dan evaluasi vendor']]
};
const VNOTE = ['Pilihan hemat untuk kebutuhan inti.', 'Lebih lengkap: waktu dan hasil bertambah.', 'Paling lengkap, tanpa repot.'];
let cur = 0;
// foto ke-k ada di assets/img/<slug>/<k>.jpg; foto demo: yang pertama tema Unsplash, sisanya acak tapi berbeda tiap paket
const photo = (p, k) => [`${p[1]}/${k + 1}`, k === 0 ? p[6] : `https://picsum.photos/seed/${p[1]}-${k + 1}/800/1000`];
function showPhoto(k) {
  cur = (k + PHOTOS) % PHOTOS;
  const [slug, u] = photo(activePkg, cur);
  $('#thumbs').querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === cur));
  dimg.style.opacity = 0;
  setTimeout(() => {
    dimg.style.display = '';
    dimg.onload = () => dimg.style.opacity = 1;
    loadImg(dimg, slug, u);
  }, 180);
}
function setVariant(k) {
  mult = VARIANTS[k][1];
  const items = activePkg[5].map(t => [t, 0]).concat(EXTRAS[activePkg[0]].slice(1, k + 1).flat().map(t => [t, 1]));
  $('#dfeat').innerHTML = items.map(([t, n], i) => `<li class="${n ? 'new' : ''}" style="--i:${i}">${t}</li>`).join('');
  $('#vnote').textContent = VNOTE[k];
  $('#vars').querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === k));
  roll($('#dprice'), Math.round(activePkg[3] * mult / 1000) * 1000);
  $('#dwa').href = waLink(`Halo, saya tertarik paket ${activePkg[2]} (${VARIANTS[k][0]}). Boleh tahu detailnya?`);
}
function openDetail(p, card) {
  activePkg = p; activeCardImg = $('img', card);
  $('#dname').textContent = p[2]; $('#ddesc').textContent = p[4];
  $('#dfeat').innerHTML = p[5].map(f => `<li>${f}</li>`).join('');
  $('#vars').innerHTML = VARIANTS.map((v, i) => `<button data-k="${i}">${v[0]}</button>`).join('');
  $('#vars').querySelectorAll('button').forEach(b => b.onclick = () => setVariant(+b.dataset.k));
  const th = $('#thumbs');
  th.innerHTML = [0, 1, 2, 3].map(k => `<button aria-label="Foto ${k + 1}"><img alt=""></button>`).join('');
  th.querySelectorAll('button').forEach((b, k) => { loadImg($('img', b), ...photo(p, k)); b.onclick = () => showPhoto(k); });
  th.children[0].classList.add('on'); cur = 0;
  dimg.onload = null; dimg.style.display = ''; dimg.style.opacity = 1;
  dimg.src = activeCardImg.currentSrc || activeCardImg.src;
  $('#dprice').dataset.len = '';
  activeCardImg.style.viewTransitionName = 'pkg';
  vt(() => {
    activeCardImg.style.viewTransitionName = '';
    dimg.style.viewTransitionName = 'pkg';
    dlg.showModal();
    setVariant(0);
  }).finished.then(() => dimg.style.viewTransitionName = '');
}
function closeDetail() {
  if (!dlg.open) return;
  if (reduce || !document.startViewTransition) { dlg.close(); return; }
  dimg.style.viewTransitionName = 'pkg';
  const t = document.startViewTransition(() => {
    dimg.style.viewTransitionName = '';
    activeCardImg.style.viewTransitionName = 'pkg';
    dlg.close();
  });
  t.finished.then(() => activeCardImg.style.viewTransitionName = '');
}
$('#close').onclick = closeDetail;
dlg.addEventListener('cancel', e => { e.preventDefault(); closeDetail(); });
dlg.addEventListener('click', e => { if (e.target === dlg) closeDetail(); });

/* ===== KARTU BRAND ===== */
document.querySelectorAll('[data-go]').forEach(b => b.onclick = async () => {
  await setBrand(b.dataset.go);
  $('#paket').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});

/* ===== MENU MOBILE ===== */
const burger = $('#burger'), menu = $('#menu');
function toggleMenu(open) {
  burger.classList.toggle('on', open);
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  menu.setAttribute('aria-hidden', !open);
}
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
matchMedia('(min-width:901px)').addEventListener('change', () => toggleMenu(false));

/* ===== GALERI DI DETAIL PAKET ===== */
$('#prev').onclick = () => showPhoto(cur - 1);
$('#next').onclick = () => showPhoto(cur + 1);
addEventListener('keydown', e => {
  if (!dlg.open) return;
  if (e.key === 'ArrowLeft') showPhoto(cur - 1);
  if (e.key === 'ArrowRight') showPhoto(cur + 1);
});
let sx = null;
$('.dimg').addEventListener('pointerdown', e => sx = e.clientX);
$('.dimg').addEventListener('pointerup', e => {
  if (sx !== null && Math.abs(e.clientX - sx) > 50) showPhoto(cur + (e.clientX < sx ? 1 : -1));
  sx = null;
});

/* ===== FOOTER: LOKASI & KONTAK ===== */
$('#locs').innerHTML = LOCATIONS.map(l => `<article class="loc">
  <iframe loading="lazy" title="Peta ${l.name}" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(l.query)}&output=embed"></iframe>
  <div><h3>${l.name}</h3><p>${l.address}</p><p>${l.hours}</p>
  <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.query)}">Buka di Google Maps</a></div>
</article>`).join('');
const ICON = {
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.3 2.3 1.9 4 4.5 4.2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
};
const social = (href, icon, label, ext = true) =>
  `<a href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''} aria-label="${label}" data-tip="${label}">${ICON[icon]}</a>`;
$('#contacts').innerHTML = [
  ...CONTACT.instagram.map(([n, h]) => social(`https://instagram.com/${h}`, 'instagram', `Instagram ${n}`)),
  social(`https://tiktok.com/@${CONTACT.tiktok}`, 'tiktok', `TikTok @${CONTACT.tiktok}`),
  social(`mailto:${CONTACT.email}`, 'mail', CONTACT.email, false),
  social(`tel:+${WA_NUMBER}`, 'phone', CONTACT.phoneDisplay, false)
].join('');

/* ===== SECTION VIDEO ===== */
if (!document.startViewTransition) document.documentElement.classList.add('novt');
const vgrid = $('#vgrid'), vdlg = $('#vdlg'), vstage = $('#vstage');
const isMp4 = src => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '');
let activeVph = null;
// Cover kartu: file mp4 memakai frame pertama video otomatis; Reels memakai gambar sampul (poster)
vgrid.innerHTML = VIDEOS.map(v => `<article class="vcard" tabindex="0">
  <div class="ph"><img alt="${v.title}">${isMp4(v.src) ? `<video muted playsinline preload="metadata" src="${v.src}#t=0.1"></video>` : ''}<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div>
  <div class="meta"><h3>${v.title}</h3><p class="from">${v.brand || ''}</p></div></article>`).join('');
vgrid.querySelectorAll('.vcard').forEach((c, i) => {
  const v = VIDEOS[i];
  // sampul: gambar Anda di assets/img/video/ (atau assets/video/); kalau tidak ada dan src mp4, pakai frame video
  loadImg($('img', c), v.poster, v.u, [IMG_DIR, 'assets/'], () => c.classList.add('use-frame'));
  const cover = $('video', c);
  if (cover) cover.onerror = () => cover.remove();
  c.onclick = () => openVideo(v, c);
  c.onkeydown = e => { if (e.key === 'Enter') openVideo(v, c); };
});
function openVideo(v, card) {
  const src = v.src || '';
  const ig = src.match(/instagram\.com\/(?:reels?|p)\/([\w-]+)/);
  vdlg.classList.remove('wide');
  let html;
  if (ig) html = `<iframe src="https://www.instagram.com/reel/${ig[1]}/embed" title="${v.title}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen scrolling="no"></iframe>`;
  else if (isMp4(src)) { vdlg.classList.add('wide'); html = `<video src="${src}" controls autoplay playsinline></video>`; }
  else html = '<p class="vempty">Video belum diisi. Tempel tautan Reels atau file .mp4 di daftar VIDEOS pada script.js.</p>';
  const show = () => { vstage.innerHTML = html; vdlg.showModal(); };
  activeVph = card && $('.ph', card);
  if (!activeVph) return show();
  // shared element: sampul kartu "membesar" menjadi jendela video
  activeVph.style.viewTransitionName = 'vid';
  vt(() => { activeVph.style.viewTransitionName = ''; vstage.style.viewTransitionName = 'vid'; show(); })
    .finished.then(() => vstage.style.viewTransitionName = '');
}
function closeVideo() {
  if (!vdlg.open) return;
  const ph = activeVph;
  if (!ph || reduce || !document.startViewTransition) { vdlg.close(); return; }
  vstage.style.viewTransitionName = 'vid';
  document.startViewTransition(() => {
    vstage.style.viewTransitionName = '';
    ph.style.viewTransitionName = 'vid';
    vdlg.close();
  }).finished.then(() => ph.style.viewTransitionName = '');
}
vdlg.addEventListener('close', () => vstage.innerHTML = '');
vdlg.addEventListener('cancel', e => { e.preventDefault(); closeVideo(); });
$('#vclose').onclick = closeVideo;
vdlg.addEventListener('click', e => { if (e.target === vdlg) closeVideo(); });
