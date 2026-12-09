/* ===== transisi halaman (tirai) ===== */
window.addEventListener('load', () => setTimeout(() => document.body.classList.add('loaded'), 80));
window.addEventListener('pageshow', e => { if (e.persisted) { document.body.classList.remove('leaving'); document.body.classList.add('loaded'); } });

function goTo(url, delay = 600) {
  document.body.classList.add('leaving');
  setTimeout(() => (window.location.href = url), delay);
}

/* ===== SPLIT LAYER: klik panel -> melebar -> pindah halaman ===== */
const split = document.getElementById('split');
if (split) {
  split.querySelectorAll('.panel').forEach(panel => {
    panel.addEventListener('click', e => {
      e.preventDefault();
      split.classList.add(panel.dataset.side === 'left' ? 'go-left' : 'go-right');
      setTimeout(() => goTo(panel.getAttribute('href'), 500), 550);
    });
  });
}

/* link navigasi biasa ikut pakai tirai */
document.querySelectorAll('nav a, footer a.btn').forEach(a => {
  const href = a.getAttribute('href');
  if (href && !href.startsWith('#') && !a.target) {
    a.addEventListener('click', e => { e.preventDefault(); goTo(href); });
  }
});

/* ===== navbar, progress bar, tombol ke atas ===== */
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const h = document.documentElement.scrollHeight - innerHeight;
  if (nav) nav.classList.toggle('scrolled', y > 50);
  if (progress) progress.style.width = (y / h) * 100 + '%';
  if (toTop) toTop.classList.toggle('show', y > 400);
});
if (toTop) toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== animasi muncul saat scroll + counter + progress skill ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('show');
    const num = el.querySelector('[data-count]');
    if (num) countUp(num);
    io.unobserve(el);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

function countUp(el) {
  const target = +el.dataset.count, plus = el.dataset.plus ? '+' : '';
  const dur = 1800, start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? plus : '');
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

/* ===== efek mengetik di hero ===== */
const typing = document.getElementById('typing');
if (typing) {
  const words = JSON.parse(typing.dataset.words);
  let w = 0, c = 0, del = false;
  (function type() {
    const word = words[w];
    typing.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(type, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(type, del ? 30 : 70);
  })();
}

/* ===== tab profil ===== */
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  const panel = document.getElementById(tab.dataset.tab);
  panel.classList.add('active');
  panel.querySelectorAll('.fill').forEach(f => { f.style.width = '0'; setTimeout(() => (f.style.width = f.dataset.w + '%'), 50); });
}));

/* ===== lightbox galeri ===== */
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('#gallery .ph').forEach(ph => ph.addEventListener('click', () => {
    if (!ph.querySelector('img')) return;
    lb.querySelector('img').src = ph.dataset.src;
    lb.classList.add('open');
  }));
  lb.addEventListener('click', () => lb.classList.remove('open'));
}

/* ===== form dengan validasi ===== */
const form = document.getElementById('fanForm');
if (form) {
  const msgs = document.getElementById('msgs');
  const escapeHTML = s => s.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nama = form.nama.value.trim(), email = form.email.value.trim(), fav = form.fav.value, pesan = form.pesan.value.trim();
    const set = (id, t) => (document.getElementById(id).textContent = t);
    let ok = true;
    set('eNama', nama.length < 3 ? 'Nama minimal 3 huruf' : ''); if (nama.length < 3) ok = false;
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    set('eEmail', mailOk ? '' : 'Format email tidak valid'); if (!mailOk) ok = false;
    set('eFav', fav ? '' : 'Pilih salah satu momen'); if (!fav) ok = false;
    set('ePesan', pesan.length < 10 ? 'Pesan minimal 10 karakter' : ''); if (pesan.length < 10) ok = false;
    if (!ok) return;
    const div = document.createElement('div');
    div.className = 'msg';
    div.innerHTML = `<b>${escapeHTML(nama)}</b> <small>· favorit: ${escapeHTML(fav)}</small><p>${escapeHTML(pesan)}</p>`;
    msgs.prepend(div);
    form.reset();
  });
}
