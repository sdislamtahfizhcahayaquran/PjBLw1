/* Petualangan Kampung Nusantara — 6 game ala Wordwall untuk Pertemuan 1.
   Tanpa musik, tanpa emoji, tanpa gambar makhluk bernyawa. */
{
const app = document.getElementById('app');
let K = 1;
const KP = () => KAMPUNG[K];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
let timers = [];
const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
const clearAll = () => { timers.forEach(clearTimeout); timers = []; if (window._raf) cancelAnimationFrame(window._raf); clearInterval(window._iv); };

/* ---------- foto dengan cadangan ilustrasi ---------- */
const EXT = ['jpg', 'png', 'jpeg', 'webp'];
function item(id) { for (const k in KAMPUNG) { const it = KAMPUNG[k].items.find(x => x.id === id); if (it) return Object.assign({k: +k}, it); } return null; }
function sceneSvg(scene, k = K) { return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN[k][scene] || SCN[k].gunung}</svg>`; }
function pic(id, extra = '') {
  const it = item(id); if (!it) return '';
  return `<div class="ph" ${extra}><img src="gambar/kelas${it.k}/${it.id}.${EXT[0]}" alt="${esc(it.nama)}" data-i="0" data-base="gambar/kelas${it.k}/${it.id}" data-scene="${it.scene}" data-k="${it.k}" onerror="nextSrc(this)"></div>`;
}
window.nextSrc = img => {
  const i = +img.dataset.i + 1;
  if (i < EXT.length) { img.dataset.i = i; img.src = `${img.dataset.base}.${EXT[i]}`; return; }
  img.outerHTML = sceneSvg(img.dataset.scene, +img.dataset.k);
};
function kompas(angle, show) {
  const arrow = show ? (angle === null
    ? '<circle cx="200" cy="130" r="40" fill="none" stroke="#B3402E" stroke-width="8"/>'
    : `<g transform="rotate(${angle} 200 130)"><rect x="192" y="40" width="16" height="90" rx="8" fill="#B3402E"/><path d="M172 56 L200 14 L228 56Z" fill="#B3402E"/></g>`) : '';
  const t = [0, 90, 180, 270].map(d => `<rect x="196" y="18" width="8" height="22" rx="4" fill="#2B1D14" transform="rotate(${d} 200 130)"/>`).join('');
  const lab = [['U', 200, 8], ['T', 336, 136], ['S', 200, 264], ['B', 64, 136]].map(([k, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka,Tahoma,sans-serif" font-weight="700" font-size="22" fill="#2B1D14">${k}</text>`).join('');
  return `<div class="ph" style="background:#F4EBD8"><svg viewBox="0 -14 400 292" aria-label="Kompas, titik tengah adalah Depok"><circle cx="200" cy="130" r="112" fill="#FFFCF5" stroke="#2B1D14" stroke-width="6"/>${t}${arrow}<circle cx="200" cy="130" r="12" fill="#2B1D14"/>${lab}<rect x="168" y="152" width="64" height="24" rx="10" fill="#FFFCF5"/><text x="200" y="165" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,Tahoma,sans-serif" font-weight="800" font-size="15" fill="#2B1D14">Depok</text></svg></div>`;
}
function qPic(q, show = false) {
  if (q.foto) return pic(q.foto);
  if (q.scene === 'kompas' || q.t === 'kompas') return kompas(KP().angle, show);
  return `<div class="ph">${sceneSvg(q.scene || 'gunung')}</div>`;
}

/* ---------- efek ---------- */
function stamp(ok, txt, sub) {
  let s = document.querySelector('.stamp');
  if (!s) { s = document.createElement('div'); s.className = 'stamp'; document.body.appendChild(s); }
  s.className = 'stamp' + (ok ? '' : ' no');
  s.innerHTML = `<div><b>${esc(txt)}</b><small>${esc(sub || '')}</small></div>`;
  s.classList.remove('hide'); clearTimeout(s._t); s._t = setTimeout(() => s.classList.add('hide'), ok ? 1400 : 1200);
}
const praise = () => stamp(true, KP().puji[0], KP().puji[1]);
function confetti(n = 46) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = [KP().acc, '#F2B544', '#3B8DB5', '#7BA05B', '#E9D3A2'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i'); c.className = 'conf';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
    c.style.animationDelay = Math.random() * .5 + 's'; c.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    if (i % 3 === 0) c.style.clipPath = 'polygon(50% 0,100% 50%,50% 100%,0 50%)'; if (i % 3 === 1) c.style.borderRadius = '50%';
    document.body.appendChild(c); setTimeout(() => c.remove(), 3600);
  }
}
function plus(el, t) { if (!el) return; const r = el.getBoundingClientRect(); const p = document.createElement('div'); p.className = 'plus'; p.textContent = t; p.style.left = r.left + r.width / 2 - 30 + 'px'; p.style.top = r.top - 10 + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 1300); }
const STAR = (on = true) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6 l13 28 30 4 -22 21 6 30 -27 -15 -27 15 6 -30 -22 -21 30 -4z" fill="${on ? '#F2B544' : '#E6D8C0'}" stroke="${on ? '#E0962E' : '#D3C3A6'}" stroke-width="4" stroke-linejoin="round"/></svg>`;
function result(title, sub, stars, again) {
  confetti(70);
  app.querySelector('#stage').innerHTML = `<div class="result"><div class="stars">${[1, 2, 3].map(i => STAR(i <= stars)).join('')}</div><h2>${esc(title)}</h2><p>${esc(sub)}</p><div class="row" style="justify-content:center"><button class="btn" id="again">Main lagi</button><button class="btn ghost" id="toMenu">Pilih game lain</button></div></div>`;
  app.querySelector('#again').onclick = again; app.querySelector('#toMenu').onclick = () => go(`k${K}`);
}

/* ---------- ikon game (digambar sendiri) ---------- */
const ICON = {
  kuis: `<svg viewBox="0 0 110 110"><rect x="10" y="18" width="90" height="74" rx="14" fill="#FFFCF5"/><rect x="20" y="30" width="70" height="14" rx="7" fill="#F2B544"/><rect x="20" y="52" width="32" height="14" rx="7" fill="#9CC675"/><rect x="58" y="52" width="32" height="14" rx="7" fill="#7FB8D6"/><rect x="20" y="72" width="32" height="10" rx="5" fill="#E9A08F"/><rect x="58" y="72" width="32" height="10" rx="5" fill="#C9B8E6"/></svg>`,
  roda: `<svg viewBox="0 0 110 110"><circle cx="55" cy="58" r="44" fill="#FFFCF5"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M55 58 L${55 + 40 * Math.sin(i * Math.PI / 3)} ${58 - 40 * Math.cos(i * Math.PI / 3)} A40 40 0 0 1 ${55 + 40 * Math.sin((i + 1) * Math.PI / 3)} ${58 - 40 * Math.cos((i + 1) * Math.PI / 3)}Z" fill="${['#F2B544', '#9CC675', '#7FB8D6', '#E9A08F', '#C9B8E6', '#F6D58E'][i]}"/>`).join('')}<circle cx="55" cy="58" r="8" fill="#2B1D14"/><path d="M45 6 H65 L55 22Z" fill="#2B1D14"/></svg>`,
  kotak: `<svg viewBox="0 0 110 110">${[[8, 14], [58, 14], [8, 60], [58, 60]].map(([x, y], i) => `<rect x="${x}" y="${y + 8}" width="44" height="34" rx="6" fill="${['#F2B544', '#9CC675', '#7FB8D6', '#E9A08F'][i]}"/><rect x="${x - 3}" y="${y}" width="50" height="12" rx="4" fill="#FFFCF5"/><rect x="${x + 18}" y="${y}" width="8" height="42" fill="#FFFCF5" opacity=".7"/>`).join('')}</svg>`,
  cocok: `<svg viewBox="0 0 110 110"><rect x="6" y="14" width="44" height="34" rx="8" fill="#FFFCF5"/><path d="M10 44 L24 26 L32 36 L38 30 L46 44Z" fill="#7BA05B"/><rect x="6" y="62" width="44" height="34" rx="8" fill="#FFFCF5"/><path d="M6 84 q8 -6 16 0 t16 0 t12 0 V96 H6Z" fill="#7FB8D6"/><rect x="64" y="22" width="40" height="18" rx="9" fill="#F2B544"/><rect x="64" y="70" width="40" height="18" rx="9" fill="#F2B544"/><path d="M50 31 H62 M50 79 H62" stroke="#FFFCF5" stroke-width="5" stroke-dasharray="4 3"/></svg>`,
  memori: `<svg viewBox="0 0 110 110"><rect x="10" y="16" width="40" height="54" rx="8" fill="#FFFCF5" transform="rotate(-10 30 43)"/><rect x="18" y="26" width="24" height="34" rx="4" fill="#F2B544" transform="rotate(-10 30 43)"/><rect x="56" y="30" width="40" height="54" rx="8" fill="#FFFCF5" transform="rotate(8 76 57)"/><path d="M64 70 L74 54 L80 62 L84 58 L90 70Z" fill="#7BA05B" transform="rotate(8 76 57)"/></svg>`,
  balon: `<svg viewBox="0 0 110 110">${[[32, 40, '#F2B544'], [72, 34, '#7FB8D6'], [54, 62, '#E9A08F']].map(([x, y, c]) => `<path d="M${x} ${y + 26} q-2 14 4 26" stroke="#FFFCF5" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="18" ry="22" fill="${c}"/><path d="M${x - 4} ${y + 21} h8 l-4 6z" fill="${c}"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="7" fill="#FFFCF5" opacity=".6"/>`).join('')}</svg>`
};
const GAMES = [
  {id: 'kuis', nama: 'Kuis Tim', desc: 'Cerdas cermat antarkelompok, ada rebutan.', col: '#2E6B8A'},
  {id: 'roda', nama: 'Roda Putar', desc: 'Putar roda, ceritakan tempat yang muncul.', col: '#B8572E'},
  {id: 'kotak', nama: 'Buka Kotak', desc: 'Pilih kotak misteri, jawab soal di dalamnya.', col: '#7A3E8A'},
  {id: 'cocok', nama: 'Cocokkan Gambar', desc: 'Pasangkan nama dengan fotonya.', col: '#2E7D4F'},
  {id: 'memori', nama: 'Memori Kartu', desc: 'Buka kartu, cari pasangan foto dan nama.', col: '#A8382C'},
  {id: 'balon', nama: 'Pecah Balon', desc: 'Pecahkan balon yang benar secepatnya!', col: '#B07D1A'}
];

/* ---------- navigasi ---------- */
function go(h) { location.hash = h; }
function route() {
  clearAll(); document.querySelectorAll('.modal').forEach(m => m.remove());
  const h = location.hash.slice(1); const m = h.match(/^k([1-5])(?:-(\w+))?$/);
  if (!m) { renderHome(); return; }
  K = +m[1]; document.documentElement.style.setProperty('--acc', KP().acc);
  if (!m[2]) renderMenu(); else (MODES[m[2]] || renderMenu)();
}
window.addEventListener('hashchange', route);
function shell(title, inner) {
  app.innerHTML = `<div class="wrap"><header class="top"><h1>${title}</h1><button class="back" id="back">Kembali</button></header><section id="stage">${inner}</section></div>`;
  app.querySelector('#back').onclick = () => go(location.hash.includes('-') ? `k${K}` : '');
}
function renderHome() {
  document.documentElement.style.setProperty('--acc', '#2E6B3F');
  app.innerHTML = `<div class="wrap"><header class="top"><h1>Petualangan <span>Kampung</span> Nusantara</h1></header>
  <p class="lead">PjBL Festival Kampung Nusantara · Pertemuan 1: Wilayah dan Alam. Pilih kampung kelasmu.</p>
  <div class="kgrid">${Object.entries(KAMPUNG).map(([k, v]) => `<button class="kcard" style="--k:${v.acc}" data-k="${k}">${pic(v.items[0].id)}<div class="t"><small>Kelas ${v.kelas}</small><h3>${v.nama}</h3></div></button>`).join('')}</div></div>`;
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => go('k' + b.dataset.k));
}
function renderMenu() {
  shell(`Kampung <span>${KP().nama}</span>`, `<p class="lead">Kelas ${KP().kelas} · ${esc(KP().prov)}. Pilih permainan:</p>
  <div class="ggrid">${GAMES.map(g => `<button class="gtile" style="background:${g.col}" data-g="${g.id}">${ICON[g.id]}<div><h3>${g.nama}</h3><p>${g.desc}</p></div></button>`).join('')}</div>`);
  app.querySelector('#back').onclick = () => go('');
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => go(`k${K}-${b.dataset.g}`));
}

/* =========================================================
   1. KUIS TIM — giliran per kelompok, rebutan bila salah
   ========================================================= */
function kuis() {
  let N = 3, T = 30;
  shell(`Kuis Tim · <span>${KP().nama}</span>`, `<div class="kset">
    <div class="box"><h3>Jumlah kelompok</h3><div class="seg" id="segN">${[2, 3, 4, 5].map(n => `<button data-n="${n}" aria-pressed="${n === N}">${n}</button>`).join('')}</div></div>
    <div class="box"><h3>Nama kelompok</h3><div class="names" id="names"></div></div>
    <div class="box"><h3>Waktu per soal</h3><div class="seg" id="segT">${[20, 30, 45, 60].map(t => `<button data-t="${t}" aria-pressed="${t === T}">${t}s</button>`).join('')}</div><p class="note">Kelas 1–2 disarankan 30 detik atau lebih.</p></div>
  </div><button class="btn" id="go" style="width:100%;margin-top:24px;min-height:76px;font-size:32px">Mulai kuis</button>`);
  const S = app.querySelector('#stage');
  const drawNames = () => { const old = [...S.querySelectorAll('#names input')].map(i => i.value); S.querySelector('#names').innerHTML = Array.from({length: N}, (_, i) => `<input aria-label="Nama kelompok ${i + 1}" value="${esc(old[i] || 'Kelompok ' + (i + 1))}">`).join(''); };
  drawNames();
  S.querySelector('#segN').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; N = +b.dataset.n; S.querySelectorAll('#segN button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawNames(); };
  S.querySelector('#segT').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; T = +b.dataset.t; S.querySelectorAll('#segT button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  S.querySelector('#go').onclick = () => {
    const names = [...S.querySelectorAll('#names input')].map((i, n) => i.value.trim() || 'Kelompok ' + (n + 1));
    play(names, T);
  };
  function play(names, T) {
    const list = SOAL[K]; const scores = names.map(() => 0);
    let idx = 0, who = 0, tried = [], out = [], phase = 'main', left = 0, TT = T, paused = false;
    S.innerHTML = `<div class="score" id="score"></div><div class="qstage" id="qs"><div id="qpic" class="qpic"></div><div class="qside">
      <div class="row" style="justify-content:space-between"><span class="turn" id="turn"></span><span class="num" id="num"></span></div>
      <h2 class="q" id="q"></h2><div class="timer" id="timer"><i id="bar"></i></div><div class="ans" id="ans"></div>
      <div class="info hide" id="info"></div><div class="steal hide" id="steal"></div>
      <div class="row"><button class="back" id="pause">Jeda waktu</button><button class="btn hide" id="next" style="margin-left:auto">Soal berikutnya</button></div></div></div>`;
    const $ = id => S.querySelector('#' + id);
    const btns = () => [...S.querySelectorAll('#ans button')];
    const score = (pop = -1) => $('score').innerHTML = names.map((n, i) => `<div class="chip${i === who && phase !== 'done' ? ' on' : ''}${i === pop ? ' pop' : ''}"><b>${esc(n)}</b><span class="f">${scores[i]}</span></div>`).join('');
    const turn = () => { $('turn').textContent = (phase === 'steal' ? 'Rebutan: ' : 'Giliran: ') + names[who]; $('turn').classList.toggle('steal', phase === 'steal'); score(); };
    const draw = () => { $('bar').style.transform = `scaleX(${Math.max(0, left / TT)})`; $('timer').classList.toggle('low', left <= 5); };
    const start = sec => { clearInterval(window._iv); paused = false; TT = sec; left = sec; $('pause').textContent = 'Jeda waktu'; draw(); window._iv = setInterval(() => { if (paused) return; left -= .25; draw(); if (left <= 0) answer(-1); }, 250); };
    $('pause').onclick = () => { paused = !paused; $('pause').textContent = paused ? 'Lanjutkan waktu' : 'Jeda waktu'; };
    function render() {
      const q = list[idx]; phase = 'main'; who = idx % names.length; tried = [who]; out = [];
      turn(); $('num').textContent = `Soal ${idx + 1} dari ${list.length}`; $('q').textContent = q.q;
      const isF = q.t === 'foto';
      $('qs').classList.toggle('solo', isF); $('qpic').classList.toggle('hide', isF);
      if (!isF) $('qpic').innerHTML = qPic(q);
      const order = q.t === 'bs' ? [0, 1] : shuffle(q.o.map((_, i) => i));
      $('ans').className = 'ans' + (isF ? ' fotos' : '');
      $('ans').innerHTML = order.map((oi, p) => { const L = q.t === 'bs' ? (oi ? 'S' : 'B') : 'ABCD'[p];
        return isF ? `<button data-o="${oi}" aria-label="Pilihan ${L}"><span class="lt">${L}</span>${pic(q.o[oi])}<em class="cap">${esc(item(q.o[oi]).nama)}</em></button>`
                   : `<button data-o="${oi}"><span class="lt">${L}</span>${esc(q.o[oi])}</button>`; }).join('');
      ['info', 'steal', 'next'].forEach(x => $(x).classList.add('hide')); $('pause').classList.remove('hide');
      start(T);
    }
    $('ans').onclick = e => { const b = e.target.closest('[data-o]'); if (b && !b.disabled && (phase === 'main' || phase === 'steal')) answer(+b.dataset.o); };
    function answer(o) {
      clearInterval(window._iv); const q = list[idx];
      if (o === q.a) { const pts = phase === 'steal' ? 5 : 10; scores[who] += pts; const b = btns().find(x => +x.dataset.o === o); b.classList.add('right'); praise(); confetti(); plus(b, '+' + pts); reveal(true); score(who); return; }
      if (o >= 0) { out.push(o); const b = btns().find(x => +x.dataset.o === o); b.classList.add('wrong'); b.disabled = true; }
      const others = names.map((_, i) => i).filter(i => !tried.includes(i));
      if (q.t === 'bs' || q.o.length - out.length <= 1 || !others.length) { stamp(false, o < 0 ? 'Waktu habis!' : 'Belum tepat!', 'Yuk, kita lihat jawabannya'); reveal(false); return; }
      stamp(false, o < 0 ? 'Waktu habis!' : 'Belum tepat!', 'Silakan kelompok lain mencoba');
      phase = 'pick'; btns().forEach(b => b.disabled = true); $('pause').classList.add('hide');
      $('steal').innerHTML = '<p class="sq">Silakan kelompok lain! Siapa yang mau menjawab?</p><div class="row">' + others.map(i => `<button class="team" data-s="${i}">${esc(names[i])}</button>`).join('') + '<button class="back" data-s="-1">Tidak ada, buka jawaban</button></div>';
      $('steal').classList.remove('hide');
    }
    $('steal').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const i = +b.dataset.s; $('steal').classList.add('hide');
      if (i < 0) { reveal(false); return; }
      who = i; tried.push(i); phase = 'steal'; turn(); btns().forEach(x => x.disabled = out.includes(+x.dataset.o)); $('pause').classList.remove('hide'); start(Math.max(10, Math.round(T / 2))); };
    function reveal(ok) {
      phase = 'done'; clearInterval(window._iv); const q = list[idx];
      btns().forEach(b => { const v = +b.dataset.o; b.disabled = true; if (v === q.a) b.classList.add('right'); else if (!b.classList.contains('wrong')) b.classList.add('dim'); });
      $('ans').classList.add('shown');
      if (q.t === 'kompas' || q.scene === 'kompas') $('qpic').innerHTML = kompas(KP().angle, true);
      const at = q.t === 'foto' ? item(q.o[q.a]).nama : q.o[q.a];
      $('info').textContent = (ok ? '' : 'Jawabannya: ' + at + '. ') + (q.info || (q.foto ? item(q.foto).fakta : ''));
      $('info').classList.toggle('hide', !$('info').textContent);
      $('pause').classList.add('hide'); $('next').textContent = idx + 1 < list.length ? 'Soal berikutnya' : 'Lihat juara'; $('next').classList.remove('hide'); score();
    }
    $('next').onclick = () => { idx++; if (idx < list.length) render(); else finish(); };
    function finish() {
      const max = Math.max(...scores), win = names.filter((_, i) => scores[i] === max), top = Math.max(max, 10);
      confetti(70);
      S.innerHTML = `<div class="result"><svg width="180" height="170" viewBox="0 0 200 190" aria-label="Piala juara"><circle cx="100" cy="80" r="78" fill="#F6C65B" opacity=".25"/><path d="M60 30 H140 V70 C140 98 122 116 100 116 C78 116 60 98 60 70Z" fill="#F2B544"/><path d="M60 40 H36 C36 72 50 86 66 88 M140 40 H164 C164 72 150 86 134 88" stroke="#E0962E" stroke-width="10" fill="none"/><rect x="92" y="114" width="16" height="26" fill="#E0962E"/><rect x="66" y="138" width="68" height="16" rx="4" fill="#E0962E"/><rect x="56" y="154" width="88" height="22" rx="6" fill="#8A6440"/><path d="M100 50 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2z" fill="#FFF3C9"/></svg>
        <h2>${win.length > 1 ? 'Seri! ' + esc(win.join(' & ')) : 'Juara: ' + esc(win[0])}</h2><p>${max} poin. Semua kelompok sudah belajar dengan hebat!</p>
        <div class="pod">${names.map((n, i) => `<div><b>${esc(n)}</b><span class="bar${scores[i] === max ? '' : ' lose'}" style="height:${Math.max(14, scores[i] / top * 100)}%;animation-delay:${i * .15}s">${scores[i]}</span></div>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn" id="again">Main lagi</button><button class="btn ghost" id="toMenu">Pilih game lain</button></div></div>`;
      S.querySelector('#again').onclick = kuis; S.querySelector('#toMenu').onclick = () => go(`k${K}`);
    }
    render();
  }
}

/* =========================================================
   2. RODA PUTAR
   ========================================================= */
function roda() {
  let pool = KP().items.slice(), rot = 0, spinning = false;
  shell(`Roda Putar · <span>${KP().nama}</span>`, `<div class="rodawrap"><div class="wheelbox"><div class="pointer"></div><svg id="wheel" viewBox="-210 -210 420 420" aria-label="Roda putar"></svg><button class="spin" id="spin">PUTAR</button></div>
    <div class="rodaside"><h2 style="font-size:36px">Putar rodanya!</h2><p class="lead" style="margin-top:10px">Tempat yang ditunjuk panah harus diceritakan: <b>apa itu, ada di mana, dan apa yang kamu tahu tentangnya</b>.</p><p class="note" id="sisa"></p><button class="back" id="reset">Kembalikan semua tempat</button></div></div>`);
  const W = app.querySelector('#wheel');
  const cols = ['#F2B544', '#9CC675', '#7FB8D6', '#E9A08F', '#C9B8E6', '#F6D58E', '#8FD3C1', '#F0B3C8'];
  function draw() {
    const n = pool.length, seg = 360 / n;
    W.innerHTML = pool.map((it, i) => {
      const a0 = (i * seg - 90) * Math.PI / 180, a1 = ((i + 1) * seg - 90) * Math.PI / 180, r = 200;
      const mid = (i + .5) * seg;
      const big = seg > 180 ? 1 : 0;
      const path = n === 1 ? `<circle r="200" fill="${cols[0]}"/>` : `<path d="M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 ${big} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}Z" fill="${cols[i % cols.length]}" stroke="#FFFCF5" stroke-width="3"/>`;
      const label = it.nama.length > 18 ? it.nama.slice(0, 17) + '…' : it.nama;
      return `${path}<text transform="rotate(${mid - 90}) translate(112 0)" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka,Tahoma,sans-serif" font-weight="600" font-size="${n > 6 ? 17 : 20}" fill="#2B1D14">${esc(label)}</text>`;
    }).join('') + '<circle r="30" fill="#2B1D14"/><circle r="200" fill="none" stroke="#2B1D14" stroke-width="8"/>';
    app.querySelector('#sisa').textContent = `${pool.length} tempat di roda.`;
  }
  draw();
  app.querySelector('#spin').onclick = () => {
    if (spinning || !pool.length) return; spinning = true;
    rot += 360 * 5 + Math.random() * 360;
    W.style.transition = 'transform 4.6s cubic-bezier(.15,.7,.2,1)'; W.style.transform = `rotate(${rot}deg)`;
    later(() => {
      spinning = false; const seg = 360 / pool.length; const th = ((360 - (rot % 360)) % 360); const i = Math.floor(th / seg) % pool.length; const it = pool[i];
      confetti(30);
      const m = document.createElement('div'); m.className = 'modal';
      m.innerHTML = `<div class="mbox"><div class="mgrid">${pic(it.id)}<div><p class="eyebrow">Roda berhenti di…</p><h2 style="font-size:44px;margin:6px 0 14px">${esc(it.nama)}</h2><p style="font-size:22px">${esc(it.fakta)}</p><p class="ask">Ayo ceritakan: apa yang kamu tahu tentang tempat ini?</p>
        <div class="row" style="margin-top:18px"><button class="btn" id="mOk">Putar lagi</button><button class="btn ghost" id="mDel">Hapus dari roda</button></div></div></div></div>`;
      document.body.appendChild(m);
      m.querySelector('#mOk').onclick = () => m.remove();
      m.querySelector('#mDel').onclick = () => { pool.splice(i, 1); m.remove(); rot = 0; W.style.transition = 'none'; W.style.transform = 'rotate(0)'; draw(); if (!pool.length) result('Semua tempat sudah diceritakan!', `Hebat, Kampung ${KP().nama}!`, 3, roda); };
    }, 4700);
  };
  app.querySelector('#reset').onclick = () => { pool = KP().items.slice(); rot = 0; W.style.transition = 'none'; W.style.transform = 'rotate(0)'; draw(); };
}

/* =========================================================
   3. BUKA KOTAK
   ========================================================= */
function kotak() {
  const list = shuffle(SOAL[K]); const opened = new Set();
  shell(`Buka Kotak · <span>${KP().nama}</span>`, `<p class="lead">Pilih satu kotak misteri. Di dalamnya ada soal!</p><div class="boxes" id="boxes"></div>`);
  const B = app.querySelector('#boxes');
  const cols = ['#F2B544', '#9CC675', '#7FB8D6', '#E9A08F', '#C9B8E6', '#8FD3C1'];
  const draw = () => B.innerHTML = list.map((q, i) => `<button class="mbx${opened.has(i) ? ' open' : ''}" data-i="${i}" style="--c:${cols[i % cols.length]}" aria-label="Kotak ${i + 1}"><svg viewBox="0 0 120 110" aria-hidden="true"><rect x="12" y="40" width="96" height="62" rx="8" fill="var(--c)"/><rect x="52" y="40" width="16" height="62" fill="#FFFCF5" opacity=".75"/><g class="lid"><rect x="4" y="24" width="112" height="22" rx="6" fill="var(--c)" stroke="#FFFCF5" stroke-width="3"/><rect x="52" y="24" width="16" height="22" fill="#FFFCF5" opacity=".75"/><path d="M60 24 C40 2 28 14 46 24 M60 24 C80 2 92 14 74 24" stroke="#FFFCF5" stroke-width="6" fill="none"/></g></svg><b>${i + 1}</b></button>`).join('');
  draw();
  B.onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (opened.has(i)) return;
    b.classList.add('opening'); opened.add(i);
    later(() => { draw(); showQ(list[i], i); }, 500);
  };
  function showQ(q, i) {
    const m = document.createElement('div'); m.className = 'modal';
    const isF = q.t === 'foto';
    const opts = q.t === 'bs' ? [0, 1] : shuffle(q.o.map((_, k) => k));
    m.innerHTML = `<div class="mbox"><p class="eyebrow">Kotak ${i + 1}</p><h2 style="font-size:38px;margin:6px 0 16px">${esc(q.q)}</h2>
      ${isF ? '' : `<div style="max-width:560px;margin:0 auto 16px">${qPic(q)}</div>`}
      <div class="ans${isF ? ' fotos' : ''}">${opts.map((oi, p) => { const L = q.t === 'bs' ? (oi ? 'S' : 'B') : 'ABCD'[p];
        return isF ? `<button data-o="${oi}"><span class="lt">${L}</span>${pic(q.o[oi])}<em class="cap">${esc(item(q.o[oi]).nama)}</em></button>` : `<button data-o="${oi}"><span class="lt">${L}</span>${esc(q.o[oi])}</button>`; }).join('')}</div>
      <div class="info hide" id="mInfo"></div>
      <div class="row" style="margin-top:18px;justify-content:flex-end"><button class="btn" id="mShow">Tunjukkan jawaban</button><button class="btn ghost hide" id="mClose">Tutup</button></div></div>`;
    document.body.appendChild(m);
    const A = m.querySelector('.ans');
    const reveal = () => { A.querySelectorAll('button').forEach(b => { b.disabled = true; if (+b.dataset.o === q.a) b.classList.add('right'); else b.classList.add('dim'); }); A.classList.add('shown');
      const inf = m.querySelector('#mInfo'); inf.textContent = q.info || (q.foto ? item(q.foto).fakta : ''); inf.classList.toggle('hide', !inf.textContent);
      m.querySelector('#mShow').classList.add('hide'); m.querySelector('#mClose').classList.remove('hide'); };
    A.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
      if (+b.dataset.o === q.a) { b.classList.add('right'); praise(); confetti(); reveal(); }
      else { b.classList.add('wrong'); b.disabled = true; stamp(false, 'Belum tepat!', 'Coba pilih yang lain'); } };
    m.querySelector('#mShow').onclick = reveal;
    m.querySelector('#mClose').onclick = () => { m.remove(); if (opened.size === list.length) result('Semua kotak terbuka!', `Hebat, Kampung ${KP().nama}!`, 3, kotak); };
  }
}

/* =========================================================
   4. COCOKKAN GAMBAR
   ========================================================= */
function cocok() {
  const set = pick(KP().items, Math.min(6, KP().items.length)); let sel = null, done = 0, salah = 0, t0 = Date.now();
  shell(`Cocokkan Gambar · <span>${KP().nama}</span>`, `<p class="lead">Klik sebuah nama, lalu klik foto yang cocok. Bisa juga ditarik ke fotonya.</p>
    <div class="mgridc" id="cards">${shuffle(set).map(it => `<div class="mc" data-id="${it.id}">${pic(it.id)}<div class="slot">?</div></div>`).join('')}</div>
    <div class="chips" id="chips">${shuffle(set).map(it => `<button class="chip2" draggable="true" data-id="${it.id}">${esc(it.nama)}</button>`).join('')}</div>`);
  const C = app.querySelector('#cards'), H = app.querySelector('#chips');
  H.onclick = e => { const b = e.target.closest('.chip2'); if (!b || b.disabled) return; H.querySelectorAll('.chip2').forEach(x => x.classList.toggle('sel', x === b && !x.classList.contains('sel'))); sel = b.classList.contains('sel') ? b : null; };
  H.addEventListener('dragstart', e => { const b = e.target.closest('.chip2'); if (b) { sel = b; e.dataTransfer.setData('text', b.dataset.id); } });
  C.addEventListener('dragover', e => { if (e.target.closest('.mc')) e.preventDefault(); });
  C.addEventListener('drop', e => { e.preventDefault(); const c = e.target.closest('.mc'); if (c && sel) tryMatch(c); });
  C.onclick = e => { const c = e.target.closest('.mc'); if (c && sel) tryMatch(c); };
  function tryMatch(c) {
    if (c.classList.contains('ok')) return;
    if (c.dataset.id === sel.dataset.id) {
      c.classList.add('ok'); c.querySelector('.slot').textContent = sel.textContent; sel.disabled = true; sel.classList.remove('sel'); sel.classList.add('used');
      plus(c, '+1'); done++; sel = null;
      if (done === set.length) { praise(); const dt = Math.round((Date.now() - t0) / 1000); later(() => result('Semua cocok!', `Waktu ${dt} detik · salah ${salah} kali`, salah === 0 ? 3 : salah <= 2 ? 2 : 1, cocok), 1300); }
    } else { salah++; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); stamp(false, 'Belum cocok!', 'Coba foto yang lain'); }
  }
}

/* =========================================================
   5. MEMORI KARTU
   ========================================================= */
function memori() {
  const set = pick(KP().items, 6); let open = [], lock = false, moves = 0, found = 0;
  const cards = shuffle(set.flatMap(it => [{id: it.id, kind: 'foto'}, {id: it.id, kind: 'nama'}]));
  shell(`Memori Kartu · <span>${KP().nama}</span>`, `<div class="row" style="justify-content:space-between;margin-bottom:16px"><p class="lead" style="margin:0">Buka 2 kartu. Cari pasangan <b>foto</b> dan <b>namanya</b>!</p><p class="pillc">Langkah: <b id="mv">0</b> · Pasangan: <b id="fd">0</b>/6</p></div>
    <div class="mem" id="mem">${cards.map((c, i) => `<button class="mcard" data-i="${i}" aria-label="Kartu ${i + 1}"><div class="in"><div class="back2"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 10 L90 50 L50 90 L10 50Z" fill="none" stroke="#FFFCF5" stroke-width="5" opacity=".7"/><path d="M50 30 L70 50 L50 70 L30 50Z" fill="#FFFCF5" opacity=".7"/></svg></div><div class="front">${c.kind === 'foto' ? pic(c.id) : `<div class="nm">${esc(item(c.id).nama)}</div>`}</div></div></button>`).join('')}</div>`);
  const M = app.querySelector('#mem');
  M.onclick = e => {
    const b = e.target.closest('.mcard'); if (!b || lock || b.classList.contains('flip')) return;
    b.classList.add('flip'); open.push(b);
    if (open.length < 2) return;
    moves++; app.querySelector('#mv').textContent = moves;
    const [x, y] = open.map(o => cards[+o.dataset.i]);
    if (x.id === y.id) { open.forEach(o => o.classList.add('match')); plus(open[1], '+1'); open = []; found++; app.querySelector('#fd').textContent = found;
      if (found === 6) { praise(); later(() => result('Semua pasangan ketemu!', `${moves} langkah`, moves <= 10 ? 3 : moves <= 15 ? 2 : 1, memori), 1300); } }
    else { lock = true; later(() => { open.forEach(o => o.classList.remove('flip')); open = []; lock = false; }, 1000); }
  };
}

/* =========================================================
   6. PECAH BALON
   ========================================================= */
function balon() {
  shell(`Pecah Balon · <span>${KP().nama}</span>`, `<div class="bhead"><div><p class="eyebrow">Misi</p><h2 style="font-size:32px">Pecahkan balon tempat & alam di <span style="color:var(--acc)">${esc(KP().prov)}</span>!</h2></div>
    <div class="row"><p class="pillc">Skor: <b id="sc">0</b></p><p class="pillc">Waktu: <b id="tm">60</b></p></div></div>
    <div class="sky" id="sky"><div class="startbox" id="sb"><p class="lead">Balon yang benar: +1 · balon yang salah: −1</p><button class="btn" id="st">Mulai!</button></div></div>`);
  const sky = app.querySelector('#sky');
  const good = KP().items.map(i => i.nama);
  const bad = Object.entries(KAMPUNG).filter(([k]) => +k !== K).flatMap(([, v]) => v.items.map(i => i.nama));
  const cols = ['#F2B544', '#7FB8D6', '#E9A08F', '#9CC675', '#C9B8E6', '#F0B3C8'];
  let score = 0, left = 60, balloons = [], last = 0, spawnT = 0;
  app.querySelector('#st').onclick = () => {
    app.querySelector('#sb').remove();
    window._iv = setInterval(() => { left--; app.querySelector('#tm').textContent = left; if (left <= 0) end(); }, 1000);
    const step = t => {
      const dt = last ? Math.min(50, t - last) : 16; last = t; spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = 1050 - Math.min(400, (60 - left) * 8); }
      const H = sky.clientHeight;
      balloons.forEach(b => { if (b.dead) return; b.y -= b.v * dt / 16; b.x += Math.sin((t / 600) + b.ph) * .3; b.el.style.transform = `translate(${b.x}px,${b.y}px)`; if (b.y < -220) { b.dead = true; b.el.remove(); } });
      balloons = balloons.filter(b => !b.dead);
      window._raf = requestAnimationFrame(step);
    };
    window._raf = requestAnimationFrame(step);
  };
  function spawn() {
    const isGood = Math.random() < .5; const txt = isGood ? good[Math.floor(Math.random() * good.length)] : bad[Math.floor(Math.random() * bad.length)];
    const el = document.createElement('button'); el.className = 'bln'; el.style.setProperty('--c', cols[Math.floor(Math.random() * cols.length)]);
    el.innerHTML = `<span>${esc(txt)}</span>`;
    const W = sky.clientWidth; const b = {el, good: isGood, x: Math.random() * (W - 170), y: sky.clientHeight + 10, v: 1.1 + Math.random() * .9 + (60 - left) / 60, ph: Math.random() * 6};
    el.style.transform = `translate(${b.x}px,${b.y}px)`;
    el.onclick = () => { if (b.dead) return; b.dead = true;
      if (b.good) { score++; el.classList.add('popped'); plus(el, '+1'); } else { score--; el.classList.add('wrongb'); plus(el, '−1'); }
      app.querySelector('#sc').textContent = score; setTimeout(() => el.remove(), 350); };
    sky.appendChild(el); balloons.push(b);
  }
  function end() {
    clearInterval(window._iv); cancelAnimationFrame(window._raf);
    result(`Skor: ${score}`, score >= 12 ? 'Luar biasa, kamu penjelajah sejati!' : score >= 6 ? 'Bagus! Ayo coba lagi biar makin tinggi.' : 'Ayo coba lagi, kamu pasti bisa!', score >= 12 ? 3 : score >= 6 ? 2 : 1, balon);
  }
}

const MODES = {kuis, roda, kotak, cocok, memori, balon};
route();
}
