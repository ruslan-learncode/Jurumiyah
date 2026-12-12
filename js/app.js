/* Logika aplikasi Modul Interaktif Matn Al-Ajrumiyyah.
   Data materi, latihan, dan basis pengetahuan ada di js/data-*.js yang dimuat lebih dulu. */
/* =========================================================
   SETTINGS: DARK MODE + FONT SLIDER
   ========================================================= */
const settingsPanel = document.getElementById('settingsPanel');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettings = document.getElementById('closeSettings');

settingsBtn.addEventListener('click', () => settingsPanel.classList.toggle('open'));
closeSettings.addEventListener('click', () => settingsPanel.classList.remove('open'));

try{ localStorage.setItem('_t','1'); localStorage.removeItem('_t'); }
catch(e){ const m={}; Object.defineProperty(window,'localStorage',{value:{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}}}); }
const DEFAULTS = { theme:'light', arabicSize:1.9, lineHeight:2.6 };
let settings = {...DEFAULTS, ...(JSON.parse(localStorage.getItem('ajrumiyyah-settings') || 'null') || {})};

function applySettings(){
  const dk = settings.theme === 'dark' || (settings.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.body.classList.toggle('dark', dk);
  // color-scheme membuat kolom isian, scrollbar, dan kontrol bawaan ikut gelap.
  document.documentElement.classList.toggle('theme-dark', dk);
  document.documentElement.style.setProperty('--arabic-size', settings.arabicSize + 'rem');
  document.documentElement.style.setProperty('--arabic-size-matn', (settings.arabicSize * 0.9) + 'rem');
  document.documentElement.style.setProperty('--arabic-line', settings.lineHeight);

  document.getElementById('fontSizeLabel').textContent = settings.arabicSize.toFixed(1) + 'rem';
  document.getElementById('lineHeightLabel').textContent = settings.lineHeight.toFixed(1);
  document.getElementById('fontSlider').value = settings.arabicSize;
  document.getElementById('lineSlider').value = settings.lineHeight;

  document.querySelectorAll('.theme-btn').forEach(b => {
    b.style.outline = b.dataset.theme === settings.theme ? '2px solid var(--gold)' : 'none';
  });

  // Update range fill
  updateRangeFill(document.getElementById('fontSlider'));
  updateRangeFill(document.getElementById('lineSlider'));

  localStorage.setItem('ajrumiyyah-settings', JSON.stringify(settings));
}

function updateRangeFill(slider){
  const val = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.setProperty('--val', val + '%');
}

document.querySelectorAll('.theme-btn').forEach(b => {
  b.addEventListener('click', () => { settings.theme = b.dataset.theme; applySettings(); });
});
document.getElementById('fontSlider').addEventListener('input', e => { settings.arabicSize = parseFloat(e.target.value); applySettings(); });
document.getElementById('lineSlider').addEventListener('input', e => { settings.lineHeight = parseFloat(e.target.value); applySettings(); });

document.getElementById('resetSettings').addEventListener('click', () => {
  settings = {...DEFAULTS};
  applySettings();
});
document.getElementById('clearProgress').addEventListener('click', () => {
  if (confirm('Hapus semua progres belajar? Tindakan ini tidak bisa dibatalkan.')){
    localStorage.removeItem('ajrumiyyah-progress');
    localStorage.removeItem('ajrumiyyah-srs');
    location.reload();
  }
});
applySettings();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (settings.theme === 'auto') applySettings(); });

/* =========================================================
   QUOTES OF THE DAY
   ========================================================= */
const QUOTES = [
  { ar:'الْعِلْمُ نُورٌ يُهْتَدَى بِهِ', id:'Ilmu adalah cahaya yang menjadi petunjuk.' },
  { ar:'مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ', id:'Barangsiapa menempuh jalan menuntut ilmu, Allah mudahkan jalannya ke surga.' },
  { ar:'تَعَلَّمُوا الْعَرَبِيَّةَ فَإِنَّهَا مِنْ دِينِكُمْ', id:'Pelajarilah bahasa Arab, karena ia bagian dari agamamu.' },
  { ar:'الْأَدَبُ فَوْقَ الْعِلْمِ', id:'Adab itu di atas ilmu.' },
  { ar:'خَيْرُ الْعِلْمِ مَا نَفَعَ', id:'Sebaik-baik ilmu adalah yang bermanfaat.' },
  { ar:'لَا يَسْتَحِي مِنَ السُّؤَالِ إِلَّا الْجَاهِلُ', id:'Tidak malu bertanya kecuali orang bodoh.' },
  { ar:'الصَّبْرُ مِفْتَاحُ الْفَرَجِ', id:'Sabar adalah kunci kelapangan.' },
  { ar:'اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ', id:'Tuntutlah ilmu dari buaian hingga liang lahat.' },
  { ar:'نِعْمَ الْعِلْمُ النَّحْوُ، إِذْ يَتَعَلَّمُ بِهِ كِتَابُ اللهِ', id:'Sebaik-baik ilmu adalah Nahwu, karena dengannya kitab Allah dapat dipelajari.' },
  { ar:'مَنْ أَرَادَ الدُّنْيَا فَعَلَيْهِ بِالْعِلْمِ', id:'Barangsiapa menginginkan dunia, hendaklah ia berilmu.' },
  { ar:'لَا خَيْرَ فِي عِلْمٍ لَا نَفْعَ فِيهِ', id:'Tiada kebaikan pada ilmu yang tidak bermanfaat.' },
  { ar:'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ مِنَ الْمُؤْمِنِ الضَّعِيفِ', id:'Mukmin yang kuat lebih baik dari mukmin yang lemah.' },
  { ar:'أَحَبُّ الْعِلْمِ إِلَى اللهِ مَا عُمِلَ بِهِ', id:'Ilmu yang paling dicintai Allah adalah yang diamalkan.' },
  { ar:'الْوَقْتُ كَالسَّيْفِ إِنْ لَمْ تَقْطَعْهُ قَطَعَكَ', id:'Waktu itu seperti pedang; jika tidak kau tebas, ia yang menebasmu.' }
];

function renderQuote(){
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
  const q = QUOTES[day % QUOTES.length];
  const box = document.getElementById('quoteBox');
  box.classList.remove('quote-fade');
  void box.offsetWidth;
  box.classList.add('quote-fade');
  box.innerHTML = `<span class="ar-display text-yellow-300 text-base block mb-2" style="direction:rtl">${q.ar}</span>"${q.id}"`;
}
renderQuote();

/* =========================================================
   LATAR BELAKANG (canvas ringan, tanpa pustaka)
   Animasi hanya berjalan di layar lebar, saat tab terlihat,
   dan bila pengguna tidak meminta "kurangi gerakan".
   ========================================================= */
(() => {
  const wrap = document.getElementById('bgWrap');
  const canvas = document.createElement('canvas');
  wrap.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wideScreen = window.matchMedia('(min-width: 1024px)');
  let stars = [], w = 0, h = 0, raf = 0, last = 0;

  function resize(){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = [];
    const step = 140;
    const cols = Math.ceil(w / step) + 2, rows = Math.ceil(h / step) + 2;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) stars.push({
      x: i * step - step / 2, y: j * step - step / 2,
      r: 34 + ((i + j) % 3) * 9, phase: i * 0.7 + j * 1.3,
      speed: 0.0016 + ((i + j) % 5) * 0.0006, gold: (i + j) % 4 === 0
    });
  }

  function octagram(x, y, r, rot, col, sw){
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.strokeStyle = col; ctx.lineWidth = sw;
    for (let k = 0; k < 2; k++){
      ctx.beginPath();
      for (let i = 0; i < 4; i++){
        const a = Math.PI / 2 * i + k * Math.PI / 4;
        i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.stroke();
    }
    ctx.restore();
  }

  function draw(t){
    const dark = document.body.classList.contains('dark');
    const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
    const stops = dark ? ['#0a1410', '#0d1a14', '#050e0a'] : ['#f7f3e9', '#f2f5ec', '#eee9db'];
    g.addColorStop(0, stops[0]); g.addColorStop(0.5, stops[1]); g.addColorStop(1, stops[2]);
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (const s of stars){
      const rot = t * s.speed + s.phase;
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.0011 + s.phase);
      if (s.gold){
        ctx.globalAlpha = 0.10 + pulse * 0.07;
        octagram(s.x, s.y, s.r, rot, dark ? '#e8cf7a' : '#c9a227', 0.9);
      } else {
        ctx.globalAlpha = dark ? 0.08 : 0.055 + pulse * 0.035;
        octagram(s.x, s.y, s.r, rot, dark ? '#2f6e47' : '#143023', 0.8);
      }
    }
    ctx.globalAlpha = 1;
  }

  const shouldAnimate = () => !reduceMotion.matches && wideScreen.matches && !document.hidden;
  function loop(now){
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 24) return; // 24 fps sudah cukup halus
    last = now; draw(now);
  }
  function refresh(){
    cancelAnimationFrame(raf); raf = 0;
    if (shouldAnimate()) raf = requestAnimationFrame(loop);
    else draw(4000); // satu gambar diam, tanpa beban baterai
  }

  resize(); refresh();
  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { resize(); refresh(); }, 150); });
  document.addEventListener('visibilitychange', refresh);
  reduceMotion.addEventListener?.('change', refresh);
  wideScreen.addEventListener?.('change', refresh);
  // Gambar ulang saat tema gelap/terang berganti.
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

/* =========================================================
   KONFETI (canvas ringan, hanya berjalan saat ada partikel)
   ========================================================= */
const confettiBurst = (() => {
  const wrap = document.getElementById('fxWrap');
  const canvas = document.createElement('canvas');
  wrap.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const PALETTE = ['#c9a227','#e8cf7a','#2f6e47','#143023','#dcb84d','#9cc6a9','#f2e3b3'];
  const rand = (a, b) => a + Math.random() * (b - a);
  let parts = [], raf = 0, w = 0, h = 0;

  function resize(){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function step(){
    ctx.clearRect(0, 0, w, h);
    for (let i = parts.length - 1; i >= 0; i--){
      const q = parts[i];
      q.vy += 0.19; q.vx *= 0.995; q.x += q.vx; q.y += q.vy; q.rot += q.vr; q.life -= 1;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, q.life * 3.2 / 255));
      ctx.fillStyle = q.col; ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
      ctx.restore();
      if (q.life <= 0 || q.y > h + 60) parts.splice(i, 1);
    }
    raf = parts.length ? requestAnimationFrame(step) : (ctx.clearRect(0, 0, w, h), 0);
  }
  resize();
  window.addEventListener('resize', resize);
  return (x, y, n = 70) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) n = Math.min(n, 20);
    for (let i = 0; i < n; i++){
      const ang = rand(-Math.PI, 0) + rand(-0.6, 0.6), spd = rand(3, 12);
      parts.push({
        x, y, vx: Math.cos(ang) * spd * rand(0.5, 1.4), vy: Math.sin(ang) * spd,
        w: rand(5, 12), h: rand(8, 18), rot: rand(0, Math.PI * 2), vr: rand(-0.24, 0.24),
        col: PALETTE[Math.floor(Math.random() * PALETTE.length)], life: rand(70, 130)
      });
    }
    if (!raf) raf = requestAnimationFrame(step);
  };
})();

/* =========================================================
   PROGRESS TRACKING (localStorage)
   ========================================================= */
function getProgress(){
  return JSON.parse(localStorage.getItem('ajrumiyyah-progress') || 'null') || {
    xp: 0, streak: 0, bestStreak: 0,
    quizzes: [],      // { date, correct, total }
    babViews: {},     // { babId: count }
    quizByBab: {},    // { babId: {correct, wrong} }
    dailyActivity: {},// { "YYYY-MM-DD": count }
    totalAnswers: 0, correctAnswers: 0
  };
}
function saveProgress(p){ localStorage.setItem('ajrumiyyah-progress', JSON.stringify(p)); }
let progress = getProgress();

function dayKey(d = new Date()){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function recordActivity(){
  const d = dayKey();
  progress.dailyActivity[d] = (progress.dailyActivity[d] || 0) + 1;
  saveProgress(progress);
}

function updateSideStats(){
  document.getElementById('sideXP').textContent = progress.xp;
  document.getElementById('sideStreak').textContent = progress.bestStreak;
  const mastery = progress.totalAnswers ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100) : 0;
  document.getElementById('sideMastery').textContent = mastery + '%';
}

/* =========================================================
   BAB DATA (all 28)
   ========================================================= */
// Ikon dan isi materi tiap bab (BAB_DATA, pembahasan, syarah tambahan): js/data-materi.js

/* Render all bab */
const contentArea = document.getElementById('contentArea');
BAB_DATA.forEach(b => {
  const sec = document.createElement('section');
  sec.id = b.id;
  sec.dataset.title = b.title;
  sec.dataset.num = b.num;
  sec.className = 'bab-card reveal scroll-mt-24 p-6 md:p-9';
  let html = `
    <header class="bab-head">
      <div class="bab-num w-12 h-12 rounded-xl grid place-items-center text-sm shrink-0">${b.num}</div>
      <div class="min-w-0">
        <p class="bab-head-kicker">Bab ${b.num} dari ${BAB_DATA.length}</p>
        <h2 class="bab-head-title font-display text-xl md:text-2xl">${b.title}</h2>
      </div>
      <p class="bab-head-ar" lang="ar" dir="rtl">${b.ar}</p>
    </header>`;

  if (b.matn && b.matn.length){
    html += `
      <div class="matn-box p-6 md:p-8 mb-5">
        <p class="text-[10px] tracking-[.24em] uppercase text-yellow-400/70 mb-4">Teks Arab Matn</p>
        <div class="matn-text">${b.matn.map(l=>`<span class="line">${l}</span>`).join('')}</div>
      </div>`;
  }

  if (b.terjemah){
    html += `
      <div class="terjemah-box p-5 mb-5">
        <p class="text-[10px] tracking-[.24em] uppercase font-bold mb-2" style="color:var(--gold)">Terjemahan Indonesia</p>
        <div class="leading-relaxed text-[15px]" style="color:var(--text-main)">${b.terjemah}</div>
      </div>`;
  }

  const syarahBab = b.syarah || BAB_SYARAH_TAMBAHAN[b.id];
  if (syarahBab){
    html += `
      <div class="syarah-box p-5 mb-5">
        <p class="text-[10px] tracking-[.24em] uppercase font-bold mb-3" style="color:var(--emerald-text)">Pembahasan & Syarah</p>
        <div class="leading-relaxed text-[15px]" style="color:var(--text-soft)">${syarahBab}</div>
      </div>`;
  }

  const pembahasan = BAB_PEMBAHASAN[b.id];
  if (pembahasan){
    html += `
      <div class="syarah-box p-5 mb-5">
        <p class="text-[10px] tracking-[.24em] uppercase font-bold mb-3" style="color:var(--emerald-text)">Pembahasan Terarah</p>
        <div class="leading-relaxed text-[15px]" style="color:var(--text-soft)">${pembahasan}</div>
        <p class="mt-4 pt-3 border-t text-xs leading-relaxed" style="border-color:var(--border);color:var(--text-mute)">
          Rujukan dan daftar sumber lengkap tersedia di <button type="button" data-open-about class="underline font-semibold" style="color:var(--emerald-text)">Tentang Aplikasi</button>.
        </p>
      </div>`;
  }

  if (b.table){
    html += `
      <div class="tbl-wrap">
        <table class="tbl">
          <thead><tr>${b.table.headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${b.table.rows.map(r=>`<tr>${r.map(c=>{const hasArabic=/[\u0600-\u06FF]/.test(c);return `<td${hasArabic?' class="tbl-ar" lang="ar" dir="rtl"':''}>${c}</td>`}).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;
  }

  sec.innerHTML = html;
  sec.querySelectorAll('.syarah-box .ar').forEach(example => {
    const words = example.textContent.trim().split(/\s+/).filter(Boolean);
    if (words.length >= 2) example.classList.add('ar-example');
  });
  contentArea.appendChild(sec);

  // Track views
  const observer = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)){
      progress.babViews[b.id] = (progress.babViews[b.id] || 0) + 1;
      recordActivity(); updateSideStats(); updateAnalytics();
      observer.disconnect(); // hitung sekali per kunjungan
    }
  }, { threshold: 0.15 });
  observer.observe(sec);
});

/* =========================================================
   SIDEBAR NAV
   ========================================================= */
const sideNav = document.getElementById('sideNav');
const sections = Array.from(document.querySelectorAll('section[data-num]'));
const navIconSvg = {
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 7h8M8 10h6"/></svg>',
  modules:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10a4 4 0 0 1 3.8 2.8l1 3.2a2.7 2.7 0 0 1-4.4 2.8l-2-1.8H8.6l-2 1.8a2.7 2.7 0 0 1-4.4-2.8l1-3.2A4 4 0 0 1 7 8z"/><path d="M7 11v4M5 13h4M16 12h.01M18.5 14.5h.01"/></svg>',
  quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6M8.5 11l1.5 1.5 3-3M8.5 17H16"/></svg>',
  parser:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 7v8M7 11h8"/></svg>',
  cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="14" height="16" rx="2"/><path d="M16 4V3H5a2 2 0 0 0-2 2v12h3M10 9h6M10 13h6"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h17"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/></svg>',
  bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6M2 12h2M20 12h2"/></svg>'
};
const navIcon = name => `<span class="nav-group-icon" aria-hidden="true">${navIconSvg[name]}</span>`;
sideNav.innerHTML = `
  <div class="nav-group"><button type="button" class="nav-group-toggle" aria-expanded="false" aria-controls="navMateriItems"><span class="nav-group-title">${navIcon('book')}Materi</span><span class="nav-group-count">${sections.length} bab</span><span class="nav-group-chevron">›</span></button><div id="navMateriItems" class="nav-group-items hidden"></div></div>
  <div class="nav-group"><button type="button" class="nav-group-toggle" aria-expanded="false" aria-controls="navModulItems"><span class="nav-group-title">${navIcon('modules')}Modul</span><span class="nav-group-count">4 fitur</span><span class="nav-group-chevron">›</span></button><div id="navModulItems" class="nav-group-items hidden"></div></div>
  <div class="nav-group"><button type="button" class="nav-group-toggle" aria-expanded="false" aria-controls="navGamifikasiItems"><span class="nav-group-title">${navIcon('game')}Gamifikasi</span><span class="nav-group-count">1 fitur</span><span class="nav-group-chevron">›</span></button><div id="navGamifikasiItems" class="nav-group-items hidden"></div></div>
  <div class="nav-group"><button type="button" class="nav-group-toggle" aria-expanded="false" aria-controls="navUjiItems"><span class="nav-group-title">${navIcon('quiz')}Uji Kompetensi</span><span class="nav-group-count">1 fitur</span><span class="nav-group-chevron">›</span></button><div id="navUjiItems" class="nav-group-items hidden"></div></div>`;
sideNav.querySelectorAll('.nav-group-toggle').forEach(button => button.addEventListener('click', () => {
  const items = document.getElementById(button.getAttribute('aria-controls'));
  const expanded = button.getAttribute('aria-expanded') === 'true';
  sideNav.querySelectorAll('.nav-group-toggle').forEach(other => {
    if (other === button) return;
    other.setAttribute('aria-expanded','false');
    document.getElementById(other.getAttribute('aria-controls')).classList.add('hidden');
  });
  button.setAttribute('aria-expanded', String(!expanded));
  items.classList.toggle('hidden', expanded);
}));

sections.forEach(sec => {
  const a = document.createElement('a');
  a.href = '#' + sec.id;
  a.className = 'nav-item block px-5 py-2.5';
  a.innerHTML = `
    <span class="inline-flex items-center gap-3">
      <span class="text-[10px] font-bold w-6 h-6 rounded-md grid place-items-center shrink-0" style="background:rgba(201,162,39,.15);border:1px solid rgba(201,162,39,.3);color:#e8cf7a">${sec.dataset.num}</span>
      <span class="leading-snug text-[13px]">${sec.dataset.title}</span>
    </span>`;
  a.addEventListener('click', () => closeSidebar());
  document.getElementById('navMateriItems').appendChild(a);
});

const featureLinks = [
  { href:'#parser', label:'Analisis I\'rab', icon:'parser', group:'navModulItems' },
  { href:'#flashcard', label:'Kartu Hafalan', icon:'cards', group:'navModulItems' },
  { href:'#analytics', label:'Progres Belajar', icon:'chart', group:'navModulItems' },
  { href:'#chatbot', label:'Ustadz AI', icon:'bot', group:'navModulItems' },
  { href:'#game', label:'Tantangan I\'rab', icon:'game', group:'navGamifikasiItems' },
  { href:'#latihan', label:'Kuis Kompetensi', icon:'quiz', group:'navUjiItems' }
];
featureLinks.forEach(l => {
  const a = document.createElement('a');
  a.href = l.href;
  a.className = 'nav-item block px-5 py-2.5 font-semibold';
  a.style.color = '#e8cf7a';
  a.innerHTML = `<span class="inline-flex items-center gap-3">
    <span class="nav-feature-icon" aria-hidden="true">${navIconSvg[l.icon]}</span>
    <span class="leading-snug text-[13px]">${l.label}</span></span>`;
  a.addEventListener('click', () => closeSidebar());
  document.getElementById(l.group).appendChild(a);
});

const navLinks = Array.from(sideNav.querySelectorAll('a[href^="#"]'));

// Open selected chapter in a focused reader instead of scrolling across the full page.
const babReaderBackdrop = document.createElement('div');
babReaderBackdrop.id = 'babReaderBackdrop';
babReaderBackdrop.setAttribute('aria-hidden','true');
const babReader = document.createElement('div');
babReader.id = 'babReader';
babReader.setAttribute('aria-hidden','true');
babReader.innerHTML = `<section id="babReaderPanel" role="dialog" aria-modal="true" aria-labelledby="babReaderTitle">
  <header id="babReaderHeader"><span id="babReaderNum" class="bab-num w-10 h-10 rounded-lg grid place-items-center text-xs shrink-0"></span><h2 id="babReaderTitle"></h2><button id="babReaderClose" type="button" aria-label="Tutup materi bab">×</button></header>
  <div id="babReaderBody"></div>
  <footer id="babReaderFooter"><button id="babReaderPrev" type="button" class="bab-reader-nav">← Bab sebelumnya</button><span id="babReaderCount" class="text-xs font-semibold" style="color:var(--text-mute)"></span><button id="babReaderNext" type="button" class="bab-reader-nav">Bab berikutnya →</button></footer>
</section>`;
document.body.append(babReaderBackdrop, babReader);
let activeBabIndex = 0;
let babReaderReturnFocus = null;
function renderBabReader(index){
  activeBabIndex = Math.max(0, Math.min(BAB_DATA.length - 1, index));
  const bab = BAB_DATA[activeBabIndex];
  const source = document.getElementById(bab.id);
  document.getElementById('babReaderNum').textContent = bab.num;
  document.getElementById('babReaderTitle').textContent = `Bab ${bab.num} — ${bab.title}`;
  document.getElementById('babReaderBody').innerHTML = source ? source.innerHTML : '';
  document.getElementById('babReaderCount').textContent = `Bab ${activeBabIndex + 1} dari ${BAB_DATA.length}`;
  document.getElementById('babReaderPrev').disabled = activeBabIndex === 0;
  document.getElementById('babReaderNext').disabled = activeBabIndex === BAB_DATA.length - 1;
  document.getElementById('babReaderBody').scrollTop = 0;
}
function openBabReader(id, trigger){
  const index = BAB_DATA.findIndex(bab => bab.id === id);
  if (index < 0) return;
  babReaderReturnFocus = trigger || document.activeElement;
  renderBabReader(index);
  babReaderBackdrop.classList.add('open');
  babReader.classList.add('open');
  babReaderBackdrop.setAttribute('aria-hidden','false');
  babReader.setAttribute('aria-hidden','false');
  document.body.classList.add('bab-reader-open');
  document.getElementById('babReaderClose').focus({preventScroll:true});
}
function closeBabReader(){
  babReaderBackdrop.classList.remove('open');
  babReader.classList.remove('open');
  babReaderBackdrop.setAttribute('aria-hidden','true');
  babReader.setAttribute('aria-hidden','true');
  document.body.classList.remove('bab-reader-open');
  if (babReaderReturnFocus && babReaderReturnFocus.isConnected) babReaderReturnFocus.focus({preventScroll:true});
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#bab-"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  if (!BAB_DATA.some(bab => bab.id === id)) return;
  event.preventDefault();
  openBabReader(id, link);
});
document.getElementById('babReaderClose').addEventListener('click', closeBabReader);
babReaderBackdrop.addEventListener('click', closeBabReader);
document.getElementById('babReaderPrev').addEventListener('click', () => renderBabReader(activeBabIndex - 1));
document.getElementById('babReaderNext').addEventListener('click', () => renderBabReader(activeBabIndex + 1));
document.addEventListener('keydown', event => {
  if (!babReader.classList.contains('open')) return;
  if (event.key === 'Escape') closeBabReader();
  if (event.key === 'ArrowLeft') renderBabReader(activeBabIndex - 1);
  if (event.key === 'ArrowRight') renderBabReader(activeBabIndex + 1);
});

const aboutBackdrop = document.createElement('div');
aboutBackdrop.className = 'about-backdrop';
aboutBackdrop.setAttribute('aria-hidden','true');
const aboutWrap = document.createElement('div');
aboutWrap.className = 'about-dialog-wrap';
aboutWrap.setAttribute('aria-hidden','true');
aboutWrap.innerHTML = `<section class="about-dialog" role="dialog" aria-modal="true" aria-labelledby="aboutAppTitle">
  <header class="about-dialog-head"><span class="bab-num w-10 h-10 rounded-lg grid place-items-center shrink-0">ن</span><h2 id="aboutAppTitle" class="font-display font-bold text-lg">Tentang Aplikasi</h2><button type="button" class="about-dialog-close" aria-label="Tutup">×</button></header>
  <div class="p-5 md:p-7 space-y-5 text-sm leading-relaxed">
    <p style="color:var(--text-soft)">Modul Interaktif Al-Ajrumiyyah ini dikembangkan oleh santri <strong style="color:var(--text-main)">Pesantren Peradaban</strong> dengan bimbingan asatidz, sebagai teman belajar bagi santri, pelajar, dan siapa pun yang ingin mengenal dasar-dasar bahasa Arab.</p>
    <p style="color:var(--text-soft)">Sumber utama materi adalah kitab <em>Matn Al-Ajrumiyyah</em> karya Abu 'Abdillah Muhammad bin Muhammad bin Dawud Al-Sanhaji Al-Fasi, yang lebih dikenal sebagai Ibnu Ajurrum. Materi disusun bertahap dengan teks, terjemahan, syarah, contoh, serta fitur latihan dan pembelajaran interaktif. Harapannya, aplikasi ini membantu pengguna memahami struktur kalimat Arab dan membangun bekal awal untuk melanjutkan kajian Nahwu dengan lebih terarah.</p>
    <section class="rounded-xl border p-4" style="border-color:var(--border);background:var(--bg-soft);color:var(--text-soft)">
      <h3 class="font-bold mb-2" style="color:var(--text-main)">Sumber Rujukan</h3>
      <p>Materi dan penjelasan disusun dengan merujuk pada karya-karya berikut:</p>
      <ol class="mt-3 space-y-2 list-decimal pl-5">
        <li><em>Matn Al-Ajrumiyyah</em>, karya Ibnu Ajurrum. <a class="font-bold underline" style="color:var(--emerald-text)" href="al-jurmiyah.pdf" target="_blank" rel="noopener">Lihat teks rujukan (PDF)</a>.</li>
        <li><em>At-Tuhfah as-Saniyyah bi Syarh al-Muqaddimah al-Ajurrumiyyah</em>, karya Muhammad Muhyiddin 'Abd al-Hamid. <a class="font-bold underline" style="color:var(--emerald-text)" href="https://d1.islamhouse.com/data/ar/ih_books/single3/ar_Explanation_alagormiah_AbdulHamid.pdf" target="_blank" rel="noopener">Buka PDF</a>.</li>
        <li><em>Sharh al-Ajrumiyyah</em>, karya <strong>عَبْدُ المَلِكِ بْنُ جَمَالِ الدِّينِ العِصَامِي</strong> (<em>'Abd al-Malik bin Jamal ad-Din al-'Isami</em>) (naskah syarah untuk pembanding kaidah). <a class="font-bold underline" style="color:var(--emerald-text)" href="https://saaid.org/book/22/17026.pdf" target="_blank" rel="noopener">Buka PDF</a>.</li>
      </ol>
      <p class="mt-3 text-xs">Uraian berbahasa Indonesia dalam aplikasi merupakan ringkasan dan parafrasa untuk keperluan belajar. Untuk pembahasan lengkap, silakan merujuk ke karya aslinya; atribusi dan tautan sumber disertakan sebagai rujukan.</p>
    </section>
    <div><h3 class="font-bold mb-2" style="color:var(--text-main)">Tim Pengembang</h3><ol class="about-team space-y-2" style="color:var(--text-soft)"><li>1. Nabila Urfa Rosyida (Ketua Tim, Santri)</li><li>2. Nayla Muna Annazula (Anggota)</li><li>3. Muhamad Ruslanudin, S.Pd., Gr. (Pembimbing)</li></ol></div>
    <div class="rounded-xl border p-4" style="border-color:var(--border);background:var(--bg-soft);color:var(--text-soft)"><strong style="color:var(--text-main)">Kritik dan saran</strong><br>Masukan Anda membantu kami menyempurnakan materi dan pengalaman belajar. Kirim email ke <a class="font-bold underline" style="color:var(--emerald-text)" href="mailto:ruslanudinm@gmail.com">nabilaurfarosyida@gmail.com </a> atau <a class="font-bold underline" style="color:var(--emerald-text)" href="mailto:ruslanudinm@gmail.com">ruslanudinm@gmail.com</a>.</div>
  </div>
</section>`;
document.body.append(aboutBackdrop, aboutWrap);
const aboutAppBtn = document.getElementById('aboutAppBtn');
const aboutCloseBtn = aboutWrap.querySelector('.about-dialog-close');
let aboutReturnFocus = null;
function openAbout(){
  aboutReturnFocus = document.activeElement;
  aboutBackdrop.classList.add('open'); aboutWrap.classList.add('open');
  aboutBackdrop.setAttribute('aria-hidden','false'); aboutWrap.setAttribute('aria-hidden','false');
  document.body.classList.add('about-open');
  aboutCloseBtn.focus({preventScroll:true});
}
function closeAbout(){
  aboutBackdrop.classList.remove('open'); aboutWrap.classList.remove('open');
  aboutBackdrop.setAttribute('aria-hidden','true'); aboutWrap.setAttribute('aria-hidden','true');
  document.body.classList.remove('about-open');
  if (aboutReturnFocus && aboutReturnFocus.isConnected) aboutReturnFocus.focus({preventScroll:true});
}
aboutAppBtn.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); openAbout(); closeSidebar(); });
document.addEventListener('click', event => {
  if (event.target.closest('[data-open-about]')) openAbout();
});
aboutCloseBtn.addEventListener('click', closeAbout);
aboutBackdrop.addEventListener('click', closeAbout);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && aboutWrap.classList.contains('open')) closeAbout(); });

/* =========================================================
   SIDEBAR BEHAVIOR
   ========================================================= */
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const menuBtn = document.getElementById('menuBtn');
const toggleSidebar = document.getElementById('toggleSidebar');
const toggleIcon = document.getElementById('toggleIcon');
let sidebarCollapsed = false;

function openSidebar(){ sidebar.classList.remove('-translate-x-full'); overlay.classList.remove('hidden'); }
function closeSidebar(){ if (window.innerWidth < 1024){ sidebar.classList.add('-translate-x-full'); overlay.classList.add('hidden'); } }
menuBtn?.addEventListener('click', openSidebar);
overlay?.addEventListener('click', closeSidebar);

toggleSidebar?.addEventListener('click', () => {
  sidebarCollapsed = !sidebarCollapsed;
  document.body.classList.toggle('sidebar-collapsed', sidebarCollapsed);
  if (sidebarCollapsed){ toggleIcon.innerHTML = '<path d="M9 18l6-6-6-6"/>'; toggleSidebar.style.left = '1rem'; }
  else { toggleIcon.innerHTML = '<path d="M15 18l-6-6 6-6"/>'; toggleSidebar.style.left = '18rem'; }
});

/* =========================================================
   SCROLL / PROGRESS / REVEAL
   ========================================================= */
const readBar = document.getElementById('readBar');
const toTop = document.getElementById('toTop');
function onScroll(){
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  readBar.style.width = pct + '%';
  toTop.style.opacity = h.scrollTop > 500 ? '1' : '0';
  toTop.style.pointerEvents = h.scrollTop > 500 ? 'auto' : 'none';

  let current = null;
  for (const sec of sections){ if (sec.getBoundingClientRect().top <= 180) current = sec.id; }
  ['parser','game','flashcard','analytics','latihan','chatbot'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 180) current = id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold:0.06 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* =========================================================
   I'RAB PARSER ENGINE
   ========================================================= */
function stripDiacritics(text){
  return text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
}

const hasHarakat = s => /[\u064B-\u0652]/.test(s);
const norm = s => stripDiacritics(s).replace(/[أإآٱ]/g, 'ا').replace(/[ى]/g, 'ي').replace(/[ؤ]/g, 'و').replace(/[ئ]/g, 'ي').replace(/[ـ،؛,:!?؟.!]/g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HARF_JAR = new Set(['من','الي','عن','علي','في','الباء','الكاف','اللام','ب','ك','ل','رب','مذ','منذ','حتي']);
const HARF_NASB = new Set(['ان','لن','اذن','كي','حتي','لامكي','لامالجحود','فاءالسببية','واوالمعية','او']);
const HARF_JAZM = new Set(['لم','لما','الم','الما','لامالامر','لاالناهية','ان','من','ما','مهما','اذما','اي','متي','ايان','اين','اني','حيثما','كيفما']);
const KANA_WORDS = new Set(['كان','اصبح','امسي','اضحي','ظل','بات','صار','ليس','مازال','مانفك','مافتي','مابرح','مادام']);
const INNA_WORDS = new Set(['ان','ان','لكن','كان','ليت','لعل']);
const PARTICLES = new Set([...HARF_JAR,...HARF_NASB,...HARF_JAZM,'و','ف','ثم','او','ام','اما','بل','لا','هل','قد','سوف','السين','الا','غير','سوي','سوى','يا','أن','إن']);
const VERB_PREFIXES = new Set(['ا','ن','ي','ت']);

function finalHaraka(token){
  const marks = [...token.matchAll(/[\u064B-\u0652]/g)];
  return marks.length ? marks[marks.length - 1][0] : '';
}

function inferToken(token, tokenIndex, tokens, previous){
  const clean = norm(token), finalMark = finalHaraka(token), previousClean = previous ? norm(previous.token) : '';
  const secondPrevious = tokenIndex > 1 ? norm(tokens[tokenIndex - 2].token) : '';
  const harakaMap = {'ٌ':'rafa','ُ':'rafa','ً':'nashab','َ':'nashab','ٍ':'jar','ِ':'jar','ْ':'jazam'};
  const isParticle = PARTICLES.has(clean) || HARF_JAR.has(clean) || HARF_NASB.has(clean) || HARF_JAZM.has(clean);
  const isMudhari = /^[نيتأ].+/.test(clean) && clean.length > 3;
  const isPast = !isParticle && !clean.startsWith('ال') && (finalMark === 'َ' || /(?:تُ|تَ|تِ|نا|وا|نَ)$/.test(clean));
  let type = isParticle ? 'harf' : (isMudhari || isPast ? 'fi\'il' : 'isim');
  let irab = harakaMap[finalMark] || '—';
  let label = '';

  if (isPast) irab = '—';

  if (isParticle){
    if (HARF_JAR.has(clean)) label = 'Harf jar; kata sesudahnya menjadi majrur';
    else if (HARF_NASB.has(clean)) label = 'Harf nashab; fi\'il mudhari\' sesudahnya menjadi manshub';
    else if (HARF_JAZM.has(clean)) label = 'Harf jazm; fi\'il mudhari\' sesudahnya menjadi majzum';
    else if (KANA_WORDS.has(clean)) label = 'Fi\'il naqish; merafa\'kan isim dan menashabkan khabar';
    else if (INNA_WORDS.has(clean)) label = 'Harf ناسخ; menashabkan isim dan merafa\'kan khabar';
    else label = 'Harf mabni';
    return { type, irab:'—', label };
  }

  if (previous && HARF_JAR.has(previousClean)) { irab = 'jar'; label = 'Isim majrur setelah harf jar'; }
  else if (previous && HARF_NASB.has(previousClean) && type === 'fi\'il') { irab = 'nashab'; label = 'Fi\'il mudhari\' manshub setelah amil nashab'; }
  else if (previous && HARF_JAZM.has(previousClean) && type === 'fi\'il') { irab = 'jazam'; label = 'Fi\'il mudhari\' majzum setelah amil jazm'; }
  else if (previousClean === 'الا') { irab = 'nashab'; label = 'Mustatsna manshub setelah إِلَّا'; }
  else if (previousClean === 'ان' || previousClean === 'ان') { irab = 'nashab'; label = 'Isim إِنَّ/أَنَّ manshub'; }
  else if (secondPrevious === 'ان' || secondPrevious === 'ان') { irab = 'rafa'; label = 'Khabar إِنَّ/أَنَّ marfu\''; }
  else if (previousClean && KANA_WORDS.has(previousClean)) { irab = 'rafa'; label = 'Isim kana wa akhawatuha marfu\''; }
  else if (secondPrevious && KANA_WORDS.has(secondPrevious)) { irab = 'nashab'; label = 'Khabar kana wa akhawatuha manshub'; }
  else if (irab === '—' && type === 'fi\'il') { label = isMudhari ? 'Fi\'il mudhari\'; i\'rab ditentukan oleh amil dan harakat akhir' : 'Fi\'il madhi/amar mabni'; }
  else if (irab === '—') { label = 'Isim; tentukan kedudukan dari amil dan susunan kalimat'; }

  if (irab === '—' && finalMark && !isPast) irab = harakaMap[finalMark];
  if (irab === 'rafa' && previous && previous.analysis.type === 'fi\'il' && !KANA_WORDS.has(previousClean)) label = 'Fa\'il marfu\' setelah fi\'il';
  if (irab === 'nashab' && previous && previous.analysis.type === 'fi\'il' && tokenIndex > 1) label = 'Maf\'ul bih manshub setelah fi\'il muta\'addi';
  return { type, irab, label: label || 'Perkiraan berdasarkan harakat akhir dan konteks' };
}

function parseKalimat(text){
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  const parsed = [];
  tokens.forEach((token, tokenIndex) => {
    const analysis = inferToken(token, tokenIndex, parsed, parsed[tokenIndex - 1]);
    parsed.push({ token, clean:norm(token), analysis });
  });
  return parsed;
}

function renderParserOutput(tokens){
  const out = document.getElementById('parserOutput');
  if (!tokens.length){ out.innerHTML = ''; return; }

  const colorMap = { rafa:'irab-rafa', nashab:'irab-nashab', jar:'irab-jar', jazam:'irab-jazam' };
  const labelMap = { rafa:'RAFA\'', nashab:'NASHAB', jar:'JAR', jazam:'JAZAM' };

  let html = `
    <div class="p-4 rounded-xl mb-4" style="background:var(--bg-soft);border:1px solid var(--border)">
      <p class="text-[10px] uppercase tracking-wider font-bold mb-3" style="color:var(--text-mute)">Kalimat Ter-i'rab</p>
      <div class="flex flex-wrap justify-end gap-2" style="direction:rtl">
        ${tokens.map((t,i)=>{
          const cls = t.analysis.irab !== '—' ? colorMap[t.analysis.irab] : '';
          const badge = t.analysis.irab !== '—' ? `<sup class="text-[9px] font-bold">${labelMap[t.analysis.irab]}</sup>` : '';
          return `<button class="token ${cls} border" data-token-idx="${i}">${esc(t.token)}${badge}</button>`;
        }).join('')}
      </div>
    </div>

    <div class="space-y-2">
      ${tokens.map((t,i)=>{
        const cls = t.analysis.irab !== '—' ? colorMap[t.analysis.irab] : '';
        const badge = t.analysis.irab !== '—' ? `<span class="text-[10px] px-2 py-0.5 rounded font-bold ml-2 ${cls} border">${labelMap[t.analysis.irab]}</span>` : '';
        return `
          <div class="p-3 rounded-lg flex items-start gap-3 token-detail" style="background:var(--bg-soft);border:1px solid var(--border)">
            <span class="ar-display text-2xl shrink-0" style="color:var(--text-main)">${esc(t.token)}</span>
            <div class="flex-1 text-sm" style="color:var(--text-soft)">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[10px] uppercase font-bold" style="color:var(--text-mute)">${t.analysis.type}</span>
                ${badge}
              </div>
              <p class="mt-1">${t.analysis.label}</p>
            </div>
          </div>`;
      }).join('')}
    </div>`;

  out.innerHTML = html;
  out.querySelectorAll('.token').forEach(b => b.addEventListener('click', () => {
    const d = out.querySelectorAll('.token-detail')[b.dataset.tokenIdx];
    d.scrollIntoView({ behavior:'smooth', block:'center' });
    d.style.outline = '2px solid var(--gold)'; setTimeout(() => d.style.outline = '', 1200);
  }));
}

const parserInput = document.getElementById('parserInput');
const parserExamples = document.getElementById('parserExamples');
const parserOutput = document.getElementById('parserOutput');
const parserStatus = document.getElementById('parserStatus');

function clearParserResults(status){
  parserOutput.replaceChildren();
  parserStatus.textContent = status;
}

function selectParserSentence(sentence, status){
  parserInput.value = sentence;
  clearParserResults(status);
}

document.getElementById('parseBtn').addEventListener('click', () => {
  const text = parserInput.value.trim();
  if (!text){
    clearParserResults('Pilih contoh latihan, ambil kalimat acak, atau tulis kalimat Arab terlebih dahulu.');
    parserInput.focus();
    return;
  }
  const tokens = parseKalimat(text);
  if (!tokens.length){
    clearParserResults('Kalimat belum berisi kata yang bisa dianalisis.');
    return;
  }
  renderParserOutput(tokens);
  parserStatus.textContent = `Analisis selesai untuk ${tokens.length} kata. Klik kata pada hasil untuk menyorot penjelasannya.`;
  recordActivity();
  updateSideStats();
  updateAnalytics();
});

parserInput.addEventListener('input', () => {
  parserExamples.value = '';
  clearParserResults(parserInput.value.trim()
    ? 'Kalimat siap dianalisis. Tekan tombol Analisis I\'rab untuk melihat hasilnya.'
    : 'Pilih contoh latihan, ambil kalimat acak, atau tulis kalimat Arab terlebih dahulu.');
});

parserExamples.addEventListener('change', () => {
  if (parserExamples.value){
    selectParserSentence(parserExamples.value, 'Contoh dipilih. Tekan tombol Analisis I\'rab untuk melihat hasilnya.');
  }
});
document.getElementById('randomParserBtn').addEventListener('click', () => {
  const examples = [...parserExamples.options].filter(option => option.value);
  if (!examples.length) return;
  let choice = examples[Math.floor(Math.random() * examples.length)];
  if (examples.length > 1 && choice.value === parserExamples.value){
    const currentIndex = examples.indexOf(choice);
    choice = examples[(currentIndex + 1 + Math.floor(Math.random() * (examples.length - 1))) % examples.length];
  }
  parserExamples.value = choice.value;
  selectParserSentence(choice.value, 'Kalimat acak dipilih. Tekan tombol Analisis I\'rab untuk melihat hasilnya.');
});

/* =========================================================
   DRAG & DROP GAME
   ========================================================= */
const DRAG_ROUNDS = [
  { words: [
    { text:'زَيْدٌ', zone:'rafa' }, { text:'عَمْرًا', zone:'nashab' },
    { text:'بِزَيْدٍ', zone:'jar' }, { text:'لَمْ يَكْتُبْ', zone:'jazam' }
  ]},
  { words: [
    { text:'الرَّجُلُ', zone:'rafa' }, { text:'الْفَرَسَ', zone:'nashab' },
    { text:'فِي الْبَيْتِ', zone:'jar' }, { text:'لَنْ يَذْهَبَ', zone:'nashab' }
  ]},
  { words: [
    { text:'الْقَوْمُ', zone:'rafa' }, { text:'الْكِتَابَ', zone:'nashab' },
    { text:'مِنَ الْمَسْجِدِ', zone:'jar' }, { text:'إِنَّ زَيْدًا', zone:'nashab' }
  ]},
  { words: [
    { text:'الْمُسْلِمُونَ', zone:'rafa' }, { text:'الْعَاقِلُ', zone:'rafa' },
    { text:'لَمْ يَقْعُدْ', zone:'jazam' }, { text:'عَلَى الْكُرْسِيِّ', zone:'jar' }
  ]},
  { words: [
    { text:'الطَّالِبَانِ', zone:'rafa' }, { text:'الرَّغِيفَ', zone:'nashab' },
    { text:'إِلَى السُّوقِ', zone:'jar' }, { text:'لَا تَكْتُبْ', zone:'jazam' }
  ]}
];

let gameState = { round:0, score:0, lives:3, currentWords:[], placed:{} };

function startRound(){
  if (gameState.round >= DRAG_ROUNDS.length){
    document.getElementById('dragPool').innerHTML = '<p class="text-sm font-bold" style="color:var(--text-mute)">' + ICON('star') + ' Semua ronde selesai! Klik Ulangi untuk bermain lagi.</p>';
    return;
  }
  const round = DRAG_ROUNDS[gameState.round];
  gameState.currentWords = round.words.map(w => ({...w, id:Math.random().toString(36).slice(2)}));
  gameState.placed = {};

  const pool = document.getElementById('dragPool');
  pool.innerHTML = '';
  // Shuffle
  const shuffled = [...gameState.currentWords].sort(() => Math.random() - 0.5);
  shuffled.forEach(w => {
    const el = document.createElement('div');
    el.className = 'drag-item px-4 py-2 rounded-lg font-semibold text-sm';
    el.style.background = 'var(--bg-card)';
    el.style.border = '1.5px solid var(--border)';
    el.style.color = 'var(--text-main)';
    el.style.fontFamily = "'Scheherazade New','Amiri',serif";
    el.style.fontSize = '1.3rem';
    el.style.direction = 'rtl';
    el.draggable = true;
    el.dataset.wordId = w.id;
    el.dataset.correctZone = w.zone;
    el.textContent = w.text;
    pool.appendChild(el);
  });

  document.querySelectorAll('.drop-items').forEach(z => z.innerHTML = '');
  document.getElementById('gameRound').textContent = (gameState.round + 1) + '/' + DRAG_ROUNDS.length;
  document.getElementById('gameFeedback').classList.add('hidden');
}

document.getElementById('dragPool').addEventListener('dragstart', e => {
  if (e.target.classList.contains('drag-item')){
    e.dataTransfer.setData('text/plain', e.target.dataset.wordId);
    e.target.classList.add('dragging');
  }
});
document.getElementById('dragPool').addEventListener('dragend', e => {
  e.target.classList.remove('dragging');
});

document.querySelectorAll('.drop-zone').forEach(zone => {
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    if (gameState.over) return;
    const id = e.dataTransfer.getData('text/plain');
    const wordEl = document.querySelector(`[data-word-id="${id}"]`);
    if (!wordEl) return;

    const correctZone = wordEl.dataset.correctZone;
    const chosenZone = zone.dataset.zone;

    if (chosenZone === correctZone){
      // Correct
      zone.querySelector('.drop-items').appendChild(wordEl);
      wordEl.draggable = false;
      wordEl.style.background = '#dcfce7';
      wordEl.style.borderColor = '#2f6e47';
      zone.classList.add('correct-flash');
      setTimeout(() => zone.classList.remove('correct-flash'), 600);
      gameState.score += 10;
      gameState.placed[id] = true;
      document.getElementById('gameScore').textContent = gameState.score;
      progress.xp += 10;
      recordActivity();
      saveProgress(progress);
      updateSideStats();

      // Check round complete
      if (Object.keys(gameState.placed).length === gameState.currentWords.length){
        gameState.round++;
        setTimeout(() => {
          if (gameState.round < DRAG_ROUNDS.length){
            showGameFeedback(ICON('check-circle') + ' Ronde selesai! Lanjut ke ronde berikutnya...', 'success');
            setTimeout(startRound, 1200);
          } else {
            document.getElementById('gameFeedback').classList.remove('hidden');
            document.getElementById('gameFeedback').innerHTML = `${ICON('star')} <strong>Selamat!</strong> Semua ronde selesai dengan skor <strong>${gameState.score}</strong>!`;
          }
        }, 400);
      }
    } else {
      // Wrong
      zone.classList.add('wrong-flash');
      setTimeout(() => zone.classList.remove('wrong-flash'), 600);
      wordEl.classList.add('shake');
      setTimeout(() => wordEl.classList.remove('shake'), 500);
      gameState.lives--;
      document.getElementById('gameLives').innerHTML = ICON('heart').repeat(Math.max(0, gameState.lives)) || ICON('x-circle');
      if (gameState.lives <= 0){
        gameState.over = true;
        document.getElementById('gameFeedback').classList.remove('hidden');
        document.getElementById('gameFeedback').innerHTML = `${ICON('x-circle')} <strong>Game Over!</strong> Skor akhir: <strong>${gameState.score}</strong>. Klik Ulangi untuk coba lagi.`;
      }
    }
  });
});

// Dukungan sentuh: ketuk kata, lalu ketuk kotak tujuan
let tapSel = null;
document.getElementById('dragPool').addEventListener('click', e => {
  const it = e.target.closest('.drag-item');
  if (!it || !it.draggable) return;
  document.querySelectorAll('.drag-item.sel').forEach(x => x.classList.remove('sel'));
  tapSel = tapSel === it.dataset.wordId ? null : it.dataset.wordId;
  if (tapSel) it.classList.add('sel');
});
document.querySelectorAll('.drop-zone').forEach(z => z.addEventListener('click', () => {
  if (!tapSel) return;
  const ev = new Event('drop', { cancelable:true });
  const pickedId = tapSel;
  ev.dataTransfer = { getData: () => pickedId };
  tapSel = null;
  z.dispatchEvent(ev);
}));

function showGameFeedback(msg, type){
  const fb = document.getElementById('gameFeedback');
  fb.classList.remove('hidden');
  fb.innerHTML = msg;
  fb.style.background = type === 'success' ? '#dcfce7' : '#fdeeee';
  fb.style.color = type === 'success' ? '#14532d' : '#7a1e1a';
}

document.getElementById('gameReset').addEventListener('click', () => {
  gameState = { round:0, score:0, lives:3, currentWords:[], placed:{} };
  document.getElementById('gameScore').textContent = '0';
  document.getElementById('gameLives').innerHTML = ICON('heart').repeat(3);
  document.getElementById('gameFeedback').classList.add('hidden');
  startRound();
});

startRound();

/* =========================================================
   FLASHCARD SRS
   ========================================================= */
// Data flashcard: js/data-latihan.js

function getSRS(){
  return JSON.parse(localStorage.getItem('ajrumiyyah-srs') || 'null') || {};
}
function saveSRS(s){ localStorage.setItem('ajrumiyyah-srs', JSON.stringify(s)); }
let srs = getSRS();

// Keep existing review history and migrate the old fifth-box state to mastery.
FLASHCARD_DATA.forEach((card, i) => {
  const saved = srs[i] || {};
  srs[i] = {
    level:card.level,
    mastered:typeof saved.mastered === 'boolean' ? saved.mastered : Number(saved.box) >= 5,
    lastSeen:Number(saved.lastSeen) || 0,
    seen:Number(saved.seen) || 0
  };
});
saveSRS(srs);

let currentCardIdx = -1;
let selectedFlashcardLevel = 1;
let flashcardRenderToken = 0;

function flashcardsForLevel(level){
  return FLASHCARD_DATA.map((data, idx) => ({data, idx, progress:srs[idx]})).filter(card => card.data.level === level);
}

function pickNextCard(excludeIndex = -1){
  const levelCards = flashcardsForLevel(selectedFlashcardLevel);
  const unmasteredCards = levelCards.filter(card => !card.progress.mastered);
  const sorted = (unmasteredCards.length ? unmasteredCards : levelCards)
    .sort((a, b) => a.progress.seen - b.progress.seen || a.progress.lastSeen - b.progress.lastSeen);
  return sorted.find(card => card.idx !== excludeIndex) || sorted[0] || null;
}

function updateBoxCounts(){
  FLASHCARD_LEVELS.forEach(level => {
    document.getElementById(`box${level.id}Count`).textContent = flashcardsForLevel(level.id).length;
  });
  const masteredCount = Object.values(srs).filter(card => card.mastered).length;
  document.getElementById('fcMasteredCount').textContent = `${masteredCount} dari ${FLASHCARD_DATA.length} kartu dikuasai`;
}
function renderFlashcard(cardIndex = null){
  const card = cardIndex === null ? pickNextCard(currentCardIdx) : {idx:cardIndex};
  const renderToken = ++flashcardRenderToken;
  updateBoxCounts();
  const fcQ = document.getElementById('fcQuestion');
  const fcA = document.getElementById('fcAnswer');
  const fcControls = document.getElementById('fcControls');
  const container = document.getElementById('flashcardContainer');
  const fcProgress = document.getElementById('fcProgress');
  const levelCards = flashcardsForLevel(selectedFlashcardLevel);
  if (!card){
    const level = FLASHCARD_LEVELS.find(item => item.id === selectedFlashcardLevel);
    fcQ.textContent = `Belum ada kartu di tingkat ${level.id}.`;
    fcA.textContent = 'Silakan pilih tingkat lainnya.';
    fcProgress.textContent = 'Tidak ada kartu';
    fcControls.classList.add('hidden');
    container.classList.remove('flipped');
    container.setAttribute('aria-pressed','false');
    currentCardIdx = -1;
    return;
  }

  currentCardIdx = card.idx;
  const data = FLASHCARD_DATA[card.idx];
  const cardNumber = levelCards.findIndex(item => item.idx === card.idx) + 1;
  const level = FLASHCARD_LEVELS.find(item => item.id === selectedFlashcardLevel);
  const wasFlipped = container.classList.contains('flipped');
  fcProgress.textContent = `Tingkat ${level.id} · Kartu ${cardNumber} dari ${levelCards.length}`;
  fcQ.textContent = data.q;
  container.classList.remove('flipped');
  container.setAttribute('aria-pressed','false');
  if (wasFlipped){
    fcA.textContent = '';
    setTimeout(() => { if (renderToken === flashcardRenderToken) fcA.textContent = data.a; }, 350);
  } else fcA.textContent = data.a;
  fcControls.classList.add('hidden');
}

document.querySelectorAll('[data-fc-level]').forEach(button => {
  button.addEventListener('click', () => {
    selectedFlashcardLevel = Number(button.dataset.fcLevel);
    currentCardIdx = -1;
    document.querySelectorAll('[data-fc-level]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    renderFlashcard();
  });
});

document.getElementById('flashcardContainer').addEventListener('keydown', e => { if (e.key === 'Enter') e.currentTarget.click(); });
document.getElementById('flashcardContainer').addEventListener('click', () => {
  if (currentCardIdx === -1) return;
  const container = document.getElementById('flashcardContainer');
  container.classList.toggle('flipped');
  container.setAttribute('aria-pressed', String(container.classList.contains('flipped')));
  if (container.classList.contains('flipped')){
    document.getElementById('fcControls').classList.remove('hidden');
  } else {
    document.getElementById('fcControls').classList.add('hidden');
  }
});

function handleSRSRating(rating){
  if (currentCardIdx === -1) return;
  const card = srs[currentCardIdx];
  card.mastered = rating === 'easy';
  card.lastSeen = Date.now();
  card.seen++;
  saveSRS(srs);
  progress.xp += rating === 'easy' ? 5 : 2;
  recordActivity();
  saveProgress(progress);
  updateSideStats();
  updateAnalytics();
  renderFlashcard();
}

document.getElementById('fcAgain').addEventListener('click', () => handleSRSRating('again'));
document.getElementById('fcHard').addEventListener('click', () => handleSRSRating('hard'));
document.getElementById('fcEasy').addEventListener('click', () => handleSRSRating('easy'));

renderFlashcard();

/* =========================================================
   ANALYTICS
   ========================================================= */
function updateAnalytics(){
  const p = getProgress();
  document.getElementById('statTotal').textContent = Object.values(p.dailyActivity || {}).reduce((a,b) => a + b, 0);
  const acc = p.totalAnswers ? Math.round((p.correctAnswers / p.totalAnswers) * 100) : 0;
  document.getElementById('statAcc').textContent = acc + '%';
  document.getElementById('statDays').textContent = Object.keys(p.dailyActivity || {}).length;

  // Bar chart - bab mastery (from views & quizzes)
  const chart = document.getElementById('barChart');
  chart.innerHTML = '';
  const maxVal = Math.max(1, ...BAB_DATA.map(b => p.babViews[b.id] || 0));
  BAB_DATA.forEach(b => {
    const views = p.babViews[b.id] || 0;
    const pct = (views / maxVal) * 100;
    const col = document.createElement('div');
    col.className = 'flex flex-col items-center gap-1 min-w-[30px] h-full';
    col.innerHTML = `
      <div class="flex-1 flex items-end"><div class="chart-bar w-6" title="Bab ${b.num}: ${views}x dibaca" style="height:${Math.max(4, pct)}%;background:linear-gradient(180deg,var(--gold),var(--emerald-mid))"></div></div>
      <span class="text-[9px] font-bold" style="color:var(--text-mute)">${b.num}</span>`;
    chart.appendChild(col);
  });

  // Heatmap 30 days
  const heat = document.getElementById('heatmap');
  heat.innerHTML = '<div class="w-full"><div class="flex flex-wrap gap-1" role="img" aria-label="Aktivitas harian selama 30 hari, dari 30 hari lalu sampai hari ini"></div><div class="flex justify-between text-[10px] mt-2" style="color:var(--text-mute)"><span>30 hari lalu</span><span>Hari ini</span></div></div>';
  const wrap = heat.firstChild.firstChild;
  for (let i = 29; i >= 0; i--){
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    const count = p.dailyActivity[key] || 0;
    const div = document.createElement('div');
    let bg = 'var(--border)';
    if (count >= 10) bg = '#2f6e47';
    else if (count >= 5) bg = '#46885d';
    else if (count >= 1) bg = '#9cc6a9';
    div.style.cssText = `width:16px;height:16px;border-radius:3px;background:${bg};transition:.3s`;
    div.title = `${key}: ${count} aktivitas${count ? ' (ada aktivitas)' : ''}`;
    div.setAttribute('aria-label', `${key}: ${count} aktivitas`);
    wrap.appendChild(div);
  }

  // Weakness detector
  const weak = document.getElementById('weaknessBox');
  const babStats = Object.entries(p.quizByBab || {}).filter(([_,v]) => v.wrong > 0);
  if (babStats.length === 0){
    weak.innerHTML = ICON('target') + ' Belum ada cukup data. Kerjakan kuis & flashcard untuk mendapatkan analisis.';
  } else {
    babStats.sort((a, b) => b[1].wrong - a[1].wrong);
    const top3 = babStats.slice(0, 3).map(([babId, v]) => {
      const b = BAB_DATA.find(x => x.id === babId);
      return `<li>${ICON('bookmark')} <strong>${b ? b.title : babId}</strong> — ${v.wrong} kesalahan. <a href="#${babId}" style="color:var(--gold)">Muraja'ah →</a></li>`;
    }).join('');
    weak.innerHTML = `<p class="font-bold mb-2" style="color:var(--text-main)">Rekomendasi muraja'ah:</p><ul class="space-y-1">${top3}</ul>`;
  }
}
updateAnalytics();

/* =========================================================
   QUIZ
   ========================================================= */
// Bank soal kuis (QUIZ_BASE, QUIZ_BANK, QUIZ_ALL): js/data-latihan.js
const QUIZ_SESSION_SIZE = 20;
const QUIZ_LEVELS = { dasar:'Dasar', menengah:'Menengah', lanjut:'Lanjut' };
let quizFilter = { bab:'all', level:'dasar' };
try {
  const savedFilter = JSON.parse(localStorage.getItem('ajr_quiz_filter') || 'null');
  if (savedFilter && typeof savedFilter.bab === 'string' && typeof savedFilter.level === 'string') quizFilter = savedFilter;
} catch (e) {}
let QUIZ = [];

function shuffled(list){
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function quizPool(){
  return QUIZ_ALL.filter(q =>
    (quizFilter.bab === 'all' || q.bab === quizFilter.bab) &&
    (quizFilter.level === 'all' || q.level === quizFilter.level));
}
function shuffleQuiz(){
  QUIZ = shuffled(quizPool()).slice(0, QUIZ_SESSION_SIZE);
  QUIZ.forEach(q => {
    if (!q._o){ q._o = q.opts.slice(); q._c = q.opts[q.a]; }
    q.opts = shuffled(q._o);
    q.a = q.opts.indexOf(q._c);
  });
}
function updateQuizPoolInfo(){
  const info = document.getElementById('quizPoolInfo');
  if (!info) return;
  const total = quizPool().length;
  info.textContent = total
    ? `${total} soal tersedia untuk pilihan ini · setiap sesi berisi ${Math.min(total, QUIZ_SESSION_SIZE)} soal acak · total bank ${QUIZ_ALL.length} soal`
    : 'Belum ada soal untuk pilihan ini. Coba tingkat lain atau Semua tingkat.';
}
(function setupQuizFilter(){
  const babSelect = document.getElementById('quizBab');
  const levelSelect = document.getElementById('quizLevel');
  const startBtn = document.getElementById('quizStart');
  if (!babSelect || !levelSelect || !startBtn) return;
  BAB_DATA.forEach(b => {
    const count = QUIZ_ALL.filter(q => q.bab === b.id).length;
    if (!count) return;
    const opt = document.createElement('option');
    opt.value = b.id;
    opt.textContent = `Bab ${b.num} — ${b.title} (${count})`;
    babSelect.appendChild(opt);
  });
  if ([...babSelect.options].some(o => o.value === quizFilter.bab)) babSelect.value = quizFilter.bab; else quizFilter.bab = 'all';
  if ([...levelSelect.options].some(o => o.value === quizFilter.level)) levelSelect.value = quizFilter.level; else quizFilter.level = 'dasar';
  const onChange = () => {
    quizFilter = { bab: babSelect.value, level: levelSelect.value };
    try { localStorage.setItem('ajr_quiz_filter', JSON.stringify(quizFilter)); } catch (e) {}
    updateQuizPoolInfo();
  };
  babSelect.addEventListener('change', onChange);
  levelSelect.addEventListener('change', onChange);
  startBtn.addEventListener('click', () => {
    onChange();
    state = { idx:0, score:0, streak:0, bestStreak:0, correctCount:0, answered:false, finished:false };
    shuffleQuiz();
    renderQuestion();
    document.getElementById('quizArea').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  });
  updateQuizPoolInfo();
})();
shuffleQuiz();
let state = { idx:0, score:0, streak:0, bestStreak:0, correctCount:0, answered:false, finished:false };
const quizArea = document.getElementById('quizArea');
const gScore = document.getElementById('gScore');
const gStreak = document.getElementById('gStreak');
const gCorrect = document.getElementById('gCorrect');
const gTotal = document.getElementById('gTotal');
const gBar = document.getElementById('gBar');

const RANKS = [
  { min:0, name:'مُبْتَدِئ', label:'Mubtadi\' — Pemula', icon:'sprout' },
  { min:100, name:'مُتَوَسِّط', label:'Mutawassith — Menengah', icon:'book' },
  { min:200, name:'مُتَقَدِّم', label:'Mutaqaddim — Lanjutan', icon:'book-marked' },
  { min:300, name:'حَاذِق', label:'Hadziq — Mahir', icon:'award' },
  { min:380, name:'عَلَّامَة', label:'Allamah — Ahli Nahwu', icon:'crown' }
];
const BADGES = [
  { xp:0, icon:'sprout', name:'Langkah Pertama', need:'Mulai latihan' },
  { xp:40, icon:'book', name:'Penuntut Ilmu', need:'40 XP' },
  { xp:90, icon:'flame', name:'Streak Membara', need:'90 XP' },
  { xp:150, icon:'award', name:'Hafizh Kaidah', need:'150 XP' },
  { xp:210, icon:'crown', name:'Ahli Nahwu', need:'210 XP' }
];

function updateHUD(){
  gScore.textContent = state.score;
  gStreak.innerHTML = ICON('flame') + ' ' + state.streak;
  gCorrect.textContent = state.correctCount;
  gTotal.textContent = Math.min(state.idx + 1, QUIZ.length) + '/' + QUIZ.length;
  gBar.style.width = QUIZ.length ? ((state.idx / QUIZ.length) * 100) + '%' : '0%';
  updateSideStats();
  renderBadges();
}

function renderBadges(){
  const board = document.getElementById('badgeBoard');
  board.innerHTML = '';
  BADGES.forEach(b => {
    const unlocked = progress.xp >= b.xp;
    const div = document.createElement('div');
    div.className = 'rounded-xl border p-4 text-center transition';
    div.style.background = unlocked ? 'linear-gradient(180deg,var(--gold-soft),var(--gold))' : 'var(--bg-soft)';
    div.style.borderColor = unlocked ? 'var(--gold)' : 'var(--border)';
    div.innerHTML = `
      <div class="text-3xl ${unlocked ? 'text-yellow-500' : 'opacity-30'}">${ICON(b.icon)}</div>
      <p class="font-bold text-sm mt-2" style="color:${unlocked ? '#3a2a05' : 'var(--text-mute)'}">${b.name}</p>
      <p class="text-[11px] mt-0.5" style="color:${unlocked ? '#5a4510' : 'var(--text-mute)'}">${unlocked ? 'Terbuka ✓' : b.need}</p>`;
    board.appendChild(div);
  });
}

function xpPopup(x, y, text){
  const el = document.createElement('div');
  el.className = 'float-xp fixed z-[85] pointer-events-none font-extrabold text-lg';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.color = 'var(--gold)';
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

function renderQuestion(){
  if (state.finished) return renderResult();
  if (!QUIZ.length){
    quizArea.innerHTML = `<div class="pop text-center py-6"><p class="font-display text-lg" style="color:#f6efdc">Belum ada soal untuk pilihan ini.</p><p class="text-sm mt-2" style="color:rgba(232,207,122,.6)">Pilih tingkat lain atau Semua tingkat, lalu tekan Mulai Sesi Baru.</p></div>`;
    updateHUD();
    return;
  }
  const q = QUIZ[state.idx];
  state.answered = false;

  quizArea.innerHTML = `
    <div class="pop">
      <div class="flex items-center justify-between mb-5">
        <span class="text-[11px] tracking-[.2em] uppercase font-bold" style="color:var(--gold-soft)">Soal ${state.idx+1} dari ${QUIZ.length} · ${QUIZ_LEVELS[q.level] || 'Dasar'}</span>
        <span class="text-[11px] px-3 py-1 rounded-full" style="background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.2);color:#e8cf7a">${state.streak > 1 ? ICON('flame') + ' Streak ' + state.streak : 'Pertahankan fokus'}</span>
      </div>
      <h3 class="font-display text-lg md:text-xl leading-relaxed mb-6" style="color:#f6efdc">${q.q}</h3>
      <div id="opts" class="grid gap-3"></div>
      <div id="feedback" class="mt-6 hidden"></div>
    </div>`;

  const optsBox = document.getElementById('opts');
  const letters = ['A','B','C','D','E'];
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt w-full px-4 py-3.5 flex items-start gap-3';
    btn.innerHTML = `<span class="w-7 h-7 rounded-lg text-xs font-bold grid place-items-center shrink-0 mt-0.5" style="background:var(--bg-soft);border:1px solid var(--border);color:var(--text-main)">${letters[i]}</span><span class="text-[15px] leading-relaxed">${opt}</span>`;
    btn.addEventListener('click', () => handleAnswer(i, btn));
    optsBox.appendChild(btn);
  });
  updateHUD();
}

function handleAnswer(choice, btn){
  if (state.answered) return;
  state.answered = true;
  const q = QUIZ[state.idx];
  const btns = Array.from(document.querySelectorAll('#opts .opt'));
  const isCorrect = choice === q.a;

  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.a) b.classList.add('correct');
    else if (i === choice) b.classList.add('wrong');
    else b.classList.add('dim');
  });

  const rect = btn.getBoundingClientRect();

  // Update progress
  progress.totalAnswers = (progress.totalAnswers || 0) + 1;
  if (isCorrect) progress.correctAnswers = (progress.correctAnswers || 0) + 1;
  if (!progress.quizByBab[q.bab]) progress.quizByBab[q.bab] = { correct:0, wrong:0 };
  if (isCorrect) progress.quizByBab[q.bab].correct++;
  else progress.quizByBab[q.bab].wrong++;
  recordActivity();
  saveProgress(progress);

  if (isCorrect){
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correctCount++;
    progress.bestStreak = Math.max(progress.bestStreak || 0, state.streak);
    const gain = 10 + Math.min(state.streak - 1, 5) * 2;
    state.score += gain;
    progress.xp += gain;
    saveProgress(progress);
    xpPopup(rect.left + rect.width/2 - 20, rect.top - 10, '+' + gain + ' XP');
    confettiBurst(rect.left + rect.width/2, rect.top + rect.height/2, 55);
  } else {
    state.streak = 0;
    btn.classList.add('shake');
  }

  const fb = document.getElementById('feedback');
  fb.classList.remove('hidden');
  fb.innerHTML = `
    <div class="pop rounded-xl p-5 border" style="background:var(--bg-soft);border-color:var(--border)">
      <p class="font-bold text-sm mb-2" style="color:${isCorrect ? '#2f6e47' : '#b3453f'}">
        ${isCorrect ? '✓ Jawaban Benar!' : '✕ Belum Tepat'}${isCorrect && state.streak > 1 ? ` <span style="color:var(--gold)">${ICON('flame')} Streak ${state.streak}</span>` : ''}
      </p>
      <p class="text-sm leading-relaxed mb-3" style="color:var(--text-soft)"><strong>Syarah:</strong> ${q.ex}</p>
      <a href="#${q.bab}" class="inline-block text-xs font-semibold underline" style="color:var(--gold)">${ICON('book-open')} Baca bab terkait →</a>
      <button id="nextBtn" class="mt-4 block w-full md:w-auto rounded-xl px-5 py-2.5 text-sm font-bold transition" style="background:var(--emerald);color:var(--gold-soft)">
        ${state.idx === QUIZ.length - 1 ? 'Lihat Hasil Akhir →' : 'Soal Berikutnya →'}
      </button>
    </div>`;

  document.getElementById('nextBtn').addEventListener('click', () => {
    state.idx++;
    if (state.idx >= QUIZ.length){ state.finished = true; renderResult(); }
    else renderQuestion();
  });
  updateHUD();
  updateAnalytics();
}

function renderResult(){
  gBar.style.width = '100%';
  const accuracy = Math.round((state.correctCount / QUIZ.length) * 100);
  let rank = RANKS[0];
  for (const r of RANKS){ if (state.score >= r.min) rank = r; }

  confettiBurst(window.innerWidth * 0.3, window.innerHeight * 0.35, 90);
  setTimeout(() => confettiBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 90), 220);

  quizArea.innerHTML = `
    <div class="pop text-center">
      <div class="text-6xl mb-4 text-yellow-400">${ICON(rank.icon)}</div>
      <p class="text-[11px] tracking-[.28em] uppercase" style="color:var(--gold-soft)">Gelar Anda</p>
      <h3 class="ar-display text-4xl mt-2" style="color:var(--gold-soft)">${rank.name}</h3>
      <p class="font-display font-bold text-lg mt-2" style="color:#f6efdc">${rank.label}</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-2xl mx-auto">
        <div class="rounded-xl py-4" style="background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.2)">
          <p class="font-extrabold text-2xl" style="color:var(--gold-soft)">${state.score}</p>
          <p class="text-[11px] uppercase mt-1" style="color:rgba(232,207,122,.5)">Total XP</p>
        </div>
        <div class="rounded-xl py-4" style="background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.2)">
          <p class="font-extrabold text-2xl" style="color:var(--gold-soft)">${state.correctCount}/${QUIZ.length}</p>
          <p class="text-[11px] uppercase mt-1" style="color:rgba(232,207,122,.5)">Benar</p>
        </div>
        <div class="rounded-xl py-4" style="background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.2)">
          <p class="font-extrabold text-2xl" style="color:var(--gold-soft)">${accuracy}%</p>
          <p class="text-[11px] uppercase mt-1" style="color:rgba(232,207,122,.5)">Akurasi</p>
        </div>
        <div class="rounded-xl py-4" style="background:rgba(255,255,255,.05);border:1px solid rgba(201,162,39,.2)">
          <p class="font-extrabold text-2xl" style="color:var(--gold-soft)">${ICON('flame')} ${state.bestStreak}</p>
          <p class="text-[11px] uppercase mt-1" style="color:rgba(232,207,122,.5)">Streak</p>
        </div>
      </div>
      <div class="flex flex-wrap justify-center gap-3 mt-8">
        <button id="retryBtn" class="rounded-xl px-6 py-3 font-bold text-sm" style="background:var(--gold);color:#143023">${ICON('refresh')} Ulangi Latihan</button>
        <a href="#bab-01" class="rounded-xl px-6 py-3 font-semibold text-sm" style="border:1px solid rgba(201,162,39,.4);color:var(--gold-soft)">${ICON('book-open')} Baca Ulang Matn</a>
      </div>
    </div>`;

  document.getElementById('retryBtn').addEventListener('click', () => {
    state = { idx:0, score:0, streak:0, bestStreak:0, correctCount:0, answered:false, finished:false };
    shuffleQuiz();
    renderQuestion();
  });
  updateHUD();
  updateAnalytics();
}

renderQuestion();

/* =========================================================
   AI CHATBOT
   ========================================================= */
// Basis pengetahuan Ustadz AI (KB, alias bab, istilah nahwu): js/data-ustadz.js
function canonicalQuestion(text){
  return stripDiacritics(text.toLowerCase())
    .replace(/[’`]/g, "'")
    .replace(/[-_]+/g, ' ')
    .replace(/\b(sharaf|shorof|syaraf)\b/g, 'sorof')
    .replace(/\b(nahw|nahu)\b/g, 'nahwu')
    .replace(/\b(i[' ]?rob|irob|irab)\b/g, "i'rab")
    .replace(/\b(fail|fael)\b/g, "fa'il")
    .replace(/\bqosam\b/g, 'qasam')
    .replace(/\buruf(?=\s+qasam\b)/g, 'huruf')
    .replace(/\b(shalat|solat)\b/g, 'salat');
}

function particleAnswer(question){
  const normalizedQuestion = norm(canonicalQuestion(question)).replace(/[']/g, '');
  const questionTokens = normalizedQuestion.split(/[^\p{L}\p{N}\u0600-\u06ff]+/u).filter(Boolean);
  const asksClassification = /apa itu|pengertian|definisi|jelaskan|makna|arti|termasuk|disebut|fungsi|jenis|contoh|huruf apa|tanda apa|tergolong|qasam/.test(normalizedQuestion);
  if (!asksClassification) return null;
  const match = PARTICLE_GUIDES
    .flatMap(entry => entry.aliases.map(alias => ({ entry, alias:norm(canonicalQuestion(alias)).replace(/[']/g, '') })))
    .filter(item => item.alias.length > 1 && (item.alias.includes(' ')
      ? normalizedQuestion.includes(item.alias)
      : questionTokens.includes(item.alias)))
    .sort((left, right) => right.alias.length - left.alias.length)[0];
  return match ? match.entry.answer : null;
}

function generalIslamicAnswer(question){
  const normalizedQuestion = norm(canonicalQuestion(question)).replace(/[']/g, '');
  const questionTokens = normalizedQuestion.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const matched = GENERAL_ISLAMIC_KB
    .flatMap(entry => entry.keys.map(key => ({ entry, key:norm(stripDiacritics(key.toLowerCase())).replace(/[']/g, '') })))
    .filter(item => item.key.includes(' ') ? (normalizedQuestion === item.key || normalizedQuestion.startsWith(item.key + ' ') || normalizedQuestion.includes(' ' + item.key + ' ') || normalizedQuestion.endsWith(' ' + item.key)) : questionTokens.includes(item.key))
    .sort((left, right) => right.key.length - left.key.length)[0];
  if (matched) return matched.entry.answer;

  const asksMeaning = /arti|makna|terjemah|maksud/.test(normalizedQuestion);
  const arabicWords = question.match(/[\u0600-\u06ff]+/g) || [];
  if (asksMeaning && arabicWords.length){
    const glosses = arabicWords.map(word => {
      const key = norm(word);
      return ARABIC_GLOSSARY[key] ? `<li><span class="ar">${esc(word)}</span> berarti <strong>${ARABIC_GLOSSARY[key]}</strong></li>` : '';
    }).filter(Boolean);
    if (glosses.length) return `<strong>Arti kosakata Arab</strong><ul class="list-disc list-inside mt-2">${glosses.join('')}</ul>`;
  }
  return null;
}

function nahwuTermAnswer(question, skipGenericTerm = false){
  const normalizedQuestion = norm(canonicalQuestion(question)).replace(/[']/g, '');
  if (/khusus/.test(normalizedQuestion) && /isim/.test(normalizedQuestion) && /fiil/.test(normalizedQuestion)){
    const target = normalizedQuestion.match(/khusus\s+(?:bagi|untuk)\s+(isim|fiil)/)?.[1];
    if (target === 'isim') return '<strong>I\'rab yang khusus bagi isim adalah khafadh (jar).</strong> Isim menerima rafa\', nashab, dan khafadh/jar; isim tidak menerima jazam. Fi\'il menerima rafa\', nashab, dan jazam, tetapi tidak menerima khafadh/jar.';
    if (target === 'fiil') return '<strong>I\'rab yang khusus bagi fi\'il adalah jazam.</strong> Lebih tepatnya, jazam masuk pada fi\'il mudhari\', bukan pada isim. Isim menerima rafa\', nashab, dan khafadh/jar; fi\'il mudhari\' menerima rafa\', nashab, dan jazam.';
  }
  if (/beda|bedanya|perbedaan|banding/.test(normalizedQuestion) && /isim/.test(normalizedQuestion) && /fail/.test(normalizedQuestion)){
    return '<strong>Perbedaan isim dan fa\'il</strong><br><br>• <strong>Isim</strong> adalah jenis kata yang menunjukkan makna tanpa terikat waktu, seperti <span class="ar">زَيْدٌ، كِتَابٌ، عِلْمٌ</span>.<br>• <strong>Fa\'il</strong> adalah kedudukan atau fungsi sebuah isim sebagai pelaku pekerjaan. Fa\'il harus berstatus marfu\'.<br><br>Contoh: <span class="ar">قَامَ زَيْدٌ</span> (Zaid berdiri). <span class="ar">زَيْدٌ</span> adalah <strong>isim</strong> dari jenis katanya dan sekaligus <strong>fa\'il</strong> dari kedudukannya dalam kalimat, dengan tanda rafa\' dhammah.<br><br>Jadi, setiap fa\'il adalah isim, tetapi tidak setiap isim menjadi fa\'il. Dalam <span class="ar">رَأَيْتُ زَيْدًا</span>, <span class="ar">زَيْدًا</span> tetap isim, tetapi kedudukannya menjadi maf\'ul bih, bukan fa\'il.';
  }
  if (/beda|perbedaan|banding/.test(normalizedQuestion) && /idhafah|idafah/.test(normalizedQuestion) && /isim/.test(normalizedQuestion)){
    return '<strong>Perbedaan idhafah dan isim</strong><br><br>• <strong>Isim</strong> adalah jenis kata dalam bahasa Arab, yaitu kata yang menunjukkan makna tanpa terikat waktu. Contohnya <span class="ar">كِتَابٌ</span> (buku), <span class="ar">طَالِبٌ</span> (pelajar), dan <span class="ar">عِلْمٌ</span> (ilmu).<br>• <strong>Idhafah</strong> adalah susunan atau hubungan antara dua isim, bukan jenis kata baru. Isim pertama disebut <strong>mudhaf</strong>, sedangkan isim kedua disebut <strong>mudhaf ilaih</strong> dan berstatus majrur.<br><br>Contoh: <span class="ar">كِتَابُ الطَّالِبِ</span> berarti “buku pelajar”. <span class="ar">كِتَابُ</span> adalah mudhaf dan <span class="ar">الطَّالِبِ</span> adalah mudhaf ilaih majrur.<br><br><strong>Ciri penting idhafah:</strong><br>1. Mudhaf tidak menerima tanwin dan biasanya tidak memakai alif-lam.<br>2. Mudhaf ilaih selalu majrur.<br>3. Idhafah memberi hubungan makna, seperti kepemilikan atau keterkaitan: <span class="ar">بَابُ الْفَصْلِ</span> (pintu kelas).<br><br>Jadi, setiap mudhaf dan mudhaf ilaih adalah isim, tetapi tidak setiap isim merupakan susunan idhafah.';
  }
  if (/beda|perbedaan|banding/.test(normalizedQuestion) && /isim/.test(normalizedQuestion) && /fiil/.test(normalizedQuestion) && /harf/.test(normalizedQuestion)){
    return '<strong>Perbedaan isim, fi\'il, dan harf</strong><br><br>• <strong>Isim</strong>: menunjukkan makna tanpa waktu, seperti <span class="ar">كِتَابٌ</span> (buku).<br>• <strong>Fi\'il</strong>: menunjukkan makna yang berkaitan dengan waktu, seperti <span class="ar">كَتَبَ</span> (telah menulis).<br>• <strong>Harf</strong>: maknanya sempurna bersama kata lain, seperti <span class="ar">فِي</span> (di/dalam).<br><br>Ringkasnya: isim adalah nama/benda, fi\'il adalah pekerjaan, dan harf adalah penghubung atau partikel.';
  }
  if (/beda|perbedaan|banding/.test(normalizedQuestion) && /marfu/.test(normalizedQuestion) && /manshub/.test(normalizedQuestion)){
    return '<strong>Perbedaan marfu\' dan manshub</strong><br><br>• <strong>Marfu\'</strong> bertanda asal dhammah dan sering menjadi fa\'il, mubtada\', atau khabar: <span class="ar">جَاءَ زَيْدٌ</span>.<br>• <strong>Manshub</strong> bertanda asal fathah dan sering menjadi maf\'ul bih, hal, atau tamyiz: <span class="ar">رَأَيْتُ زَيْدًا</span>.';
  }
  const hasTerm = term => term.includes(' ')
    ? normalizedQuestion.includes(term) || normalizedQuestion.replace(/\s+/g, '').includes(term.replace(/\s+/g, ''))
    : new RegExp(`(^|\\s)${term}(?=\\s|$|[?!.,])`).test(normalizedQuestion);
  const comparison = NAHWU_COMPARISONS
    .map(comparisonEntry => ({
      comparisonEntry,
      matchedTerms: comparisonEntry.terms.map(term => norm(canonicalQuestion(term)).replace(/[']/g, '')).filter(hasTerm).length
    }))
    .filter(item => item.matchedTerms >= 2)
    .sort((left, right) => right.matchedTerms - left.matchedTerms)[0];
  if (comparison && /beda|perbedaan|banding|antara/.test(normalizedQuestion)) return comparison.comparisonEntry.answer;
  if (skipGenericTerm) return null;
  const match = NAHWU_TERM_GUIDES
    .flatMap(entry => entry.keys.map(key => ({ entry, key:norm(canonicalQuestion(key)).replace(/[']/g, '') })))
    .filter(item => item.key.length > 2 && (item.key.includes(' ') ? normalizedQuestion.includes(item.key) : new RegExp(`(^|\\s)${item.key}(?=\\s|$|[?!.,])`).test(normalizedQuestion)))
    .sort((left, right) => right.key.length - left.key.length)[0];
  return match ? match.entry.answer : null;
}

function containsWholePhrase(text, phrase){
  const textWords = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const phraseWords = phrase.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (!phraseWords.length || phraseWords.length > textWords.length) return false;
  return textWords.some((_, start) => phraseWords.every((word, offset) => textWords[start + offset] === word));
}

function chapterForQuestion(question){
  const normalizedQuestion = norm(canonicalQuestion(question));
  const numberMatch = normalizedQuestion.match(/(?:bab|chapter)\s*0?(\d{1,2})/);
  if (numberMatch) return BAB_DATA.find(bab => Number(bab.num) === Number(numberMatch[1]));
  const aliasMatch = BAB_DATA.map(bab => ({ bab, aliases:BAB_ALIASES[bab.id] || [] }))
    .flatMap(item => item.aliases.map(alias => ({ bab:item.bab, alias:norm(canonicalQuestion(alias)) })))
    .filter(item => item.alias.length > 2 && containsWholePhrase(normalizedQuestion, item.alias))
    .sort((left, right) => right.alias.length - left.alias.length)[0];
  if (aliasMatch) return aliasMatch.bab;
  return BAB_DATA.find(bab => {
    const title = norm(bab.title.toLowerCase()).replace(/[\-']/g, '');
    const shortTitle = title.replace(/^al/, '');
    const arabicTitle = norm(bab.ar);
    return (title.length > 3 && containsWholePhrase(normalizedQuestion, title)) ||
      (shortTitle.length > 3 && containsWholePhrase(normalizedQuestion, shortTitle)) ||
      containsWholePhrase(normalizedQuestion, arabicTitle);
  });
}

function chaptersForQuestion(question){
  const raw = String(question || '').toLowerCase();
  if (/semua\s+bab|seluruh\s+bab/.test(raw)) return BAB_DATA;

  const range = raw.match(/\bbab\s*0?(\d{1,2})\s*(?:-|–|sampai|hingga|s\/d|sd)\s*(?:bab\s*)?0?(\d{1,2})\b/);
  if (range){
    const first = Number(range[1]);
    const last = Number(range[2]);
    if (first >= 1 && last <= BAB_DATA.length && last >= first){
      return BAB_DATA.filter(bab => Number(bab.num) >= first && Number(bab.num) <= last);
    }
  }

  const list = raw.match(/\bbab(?:-bab)?\s+\d{1,2}(?:(?:\s*[,/&]\s*|\s+dan\s+|\s+serta\s+)(?:bab\s*)?\d{1,2})*/);
  if (list){
    const numbers = [...list[0].matchAll(/\d{1,2}/g)].map(match => Number(match[0]));
    const chapters = [...new Set(numbers)].map(number => BAB_DATA.find(bab => Number(bab.num) === number)).filter(Boolean);
    if (chapters.length) return chapters;
  }

  const single = chapterForQuestion(question);
  return single ? [single] : [];
}

function chapterAnswerOne(question, bab){
  const normalizedQuestion = norm(canonicalQuestion(question));
  const wantsTable = /tabel|tabulasi/.test(normalizedQuestion);
  const wantsSummary = /ringkasan|rangkuman|resume|ringkas/.test(normalizedQuestion);
  const wantsCore = /inti|pokok utama|gagasan utama|esensi/.test(normalizedQuestion);
  const wantsLearningPath = /alur|langkah|panduan|cara belajar|cara mempelajari|rencana belajar/.test(normalizedQuestion);
  const wantsMatn = /matn|matan|mathan|teks\s+arab|naskah\s+arab/.test(normalizedQuestion);
  const wantsTranslation = /arti|terjemah|makna|translate/.test(normalizedQuestion);
  const wantsSyarah = /syarah/.test(normalizedQuestion);
  const wantsPembahasan = /pembahasan|pembahan|bahas/.test(normalizedQuestion);
  const wantsExplanation = /jelaskan|penjelasan|maksud|kaidah/.test(normalizedQuestion);
  const wantsExample = /contoh|contohnya|kalimat|penerapan/.test(normalizedQuestion);
  const wantsExercise = /latihan|soal|kuis|uji pemahaman/.test(normalizedQuestion);
  const wantsComplete = /lengkap|selengkapnya|semua bagian/.test(normalizedQuestion);
  const plainText = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();

  const explicitSections = wantsMatn || wantsTranslation || wantsSyarah || wantsPembahasan;
  if (explicitSections || wantsComplete){
    const includeAll = wantsComplete && !explicitSections;
    const sections = [];
    if (wantsMatn || includeAll){
      const lines = (bab.matn || []).map(line => `<div class="chat-arabic chat-arabic-block" lang="ar" dir="rtl">${line}</div>`).join('');
      sections.push(`<section><strong>Matan Bab ${esc(bab.num)} — ${esc(bab.title)}</strong>${lines || '<p>Matan tidak tersedia untuk bab ini.</p>'}</section>`);
    }
    if (wantsTranslation || includeAll){
      sections.push(`<section class="mt-3"><strong>Terjemah Bab ${esc(bab.num)}</strong><div>${bab.terjemah || 'Terjemah belum tersedia.'}</div></section>`);
    }
    if (wantsSyarah || includeAll || (wantsExplanation && !wantsPembahasan)){
      const syarah = bab.syarah || BAB_SYARAH_TAMBAHAN[bab.id] || CHAPTER_GUIDANCE[bab.id] || '';
      sections.push(`<section class="mt-3"><strong>Syarah Bab ${esc(bab.num)}</strong><div>${syarah || 'Syarah belum tersedia.'}</div></section>`);
    }
    if (wantsPembahasan || includeAll || (wantsExplanation && !wantsSyarah)){
      const pembahasan = BAB_PEMBAHASAN[bab.id] || '';
      sections.push(`<section class="mt-3"><strong>Pembahasan Bab ${esc(bab.num)}</strong><div>${pembahasan || 'Pembahasan belum tersedia.'}</div></section>`);
    }
    return sections.join('');
  }

  if (wantsLearningPath){
    const steps = bab.id === 'bab-01'
      ? [
          'Baca matan pembuka perlahan dan kenali bagian basmalah, hamdalah, serta shalawat.',
          'Pelajari arti tiap bagian, lalu identifikasi pengarang yang disebut dalam muqaddimah.',
          'Ceritakan kembali maksud pembukaan kitab dengan kalimat sendiri.',
          'Baca ulang dan hafalkan matan beserta artinya; setelah itu lanjutkan ke Bab 2 tentang kalām.'
        ]
      : [
          `Baca matan Bab ${bab.num} dan terjemahnya untuk mendapat gambaran tentang ${bab.title}.`,
          'Tandai istilah, definisi, pembagian, atau hukum yang disebut dalam bab.',
          'Pelajari syarah dan cocokkan setiap kaidah dengan bagian matan yang menjelaskannya.',
          'Uraikan kembali inti bab tanpa melihat kitab, lalu buat atau analisis satu contoh yang sesuai.',
          'Ulangi dengan pertanyaan: apa definisinya, apa saja pembagiannya, dan bagaimana mengenali contohnya?'
        ];
    return `<strong>Alur Pembelajaran Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><ol class="list-decimal list-inside mt-2 space-y-1">${steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>`;
  }
  if (wantsExercise){
    const rows = bab.table?.rows?.length
      ? bab.table.rows.slice(0, 4).map((cells, index) => ({
          prompt:`Apa kaidah atau pokok bahasan pada bagian ${index + 1}?`,
          answer:cells.map(value => plainText(value)).filter(Boolean).join(' — ')
        }))
      : [{prompt:`Apa inti pembahasan Bab ${bab.num}?`, answer:plainText(bab.terjemah)}];
    const items = rows.map(item => `<li class="mb-2"><strong>${esc(item.prompt)}</strong><details class="mt-1"><summary class="cursor-pointer text-emerald-700">Lihat jawaban</summary><div class="mt-1">${esc(item.answer)}</div></details></li>`).join('');
    return `<strong>Latihan singkat Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><ol class="list-decimal list-inside mt-2">${items}</ol>`;
  }
  if (wantsCore){
    return `<strong>Inti Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><br>${esc(plainText(bab.terjemah))}`;
  }
  if (wantsTable || wantsSummary){
    const rows = [];
    const summary = plainText(bab.terjemah);
    if (summary) rows.push(['Inti bab', summary, '']);
    if (bab.table?.headers?.length && bab.table.rows?.length){
      bab.table.rows.forEach((cells, index) => rows.push([`Pokok ${index + 1}`, cells[1] || cells[0] || '', cells.slice(2).join(' — ')]));
    } else {
      (bab.matn || []).forEach((line, index) => rows.push([`Matan ${index + 1}`, plainText(line), '']));
    }
    const formatCell = value => esc(value).replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0640\u064B-\u065F\u0670\u06D6-\u06ED\s،؛؟.,:;!?]*/g, match => {
      const blockClass = match.trim().length >= 28 ? ' chat-arabic-block' : '';
      return `<span class="chat-arabic${blockClass}" lang="ar" dir="rtl">${match}</span>`;
    });
    const tableRows = rows.map(([topic, detail, example]) => `<tr><td>${formatCell(topic)}</td><td>${formatCell(detail)}</td><td>${formatCell(example)}</td></tr>`).join('');
    return `<strong>Ringkasan Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><div class="chat-table-wrap" role="region" aria-label="Tabel ringkasan bab" tabindex="0"><table class="chat-table"><thead><tr><th scope="col">Pokok bahasan</th><th scope="col">Ringkasan</th><th scope="col">Contoh / keterangan</th></tr></thead><tbody>${tableRows}</tbody></table></div>`;
  }
  if (wantsExample){
    if (CHAPTER_GUIDANCE[bab.id]) return CHAPTER_GUIDANCE[bab.id];
    if (bab.table?.rows?.length){
      const examples = bab.table.rows.map(cells => `<li>${cells.map(value => esc(plainText(value))).filter(Boolean).join(' — ')}</li>`).join('');
      return `<strong>Contoh penerapan Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><ul class="list-disc list-inside mt-2 space-y-1">${examples}</ul>`;
    }
    const explanation = bab.syarah || BAB_SYARAH_TAMBAHAN[bab.id] || CHAPTER_GUIDANCE[bab.id];
    if (explanation) return `<strong>Contoh dan penjelasan Bab ${esc(bab.num)} — ${esc(bab.title)}</strong><br>${explanation}`;
    const matnLines = (bab.matn || []).slice(0, 3);
    if (matnLines.length) return `<strong>Contoh dari matan Bab ${esc(bab.num)} — ${esc(bab.title)}</strong>${matnLines.map(line => `<div class="chat-arabic chat-arabic-block" lang="ar" dir="rtl">${esc(line)}</div>`).join('')}<p class="mt-2">Perhatikan istilah dan susunan yang menjadi pokok kaidah pada bab ini.</p>`;
  }
  if (!wantsMatn && !wantsTranslation && !wantsExplanation && CHAPTER_GUIDANCE[bab.id]) return CHAPTER_GUIDANCE[bab.id];
  if (wantsMatn){
    return `<strong>Bab ${bab.num} — ${esc(bab.title)}</strong><br><span class="ar">${bab.matn.join('<br>')}</span>`;
  }
  if (wantsTranslation) return `<strong>Terjemah Bab ${bab.num} — ${esc(bab.title)}</strong><br>${bab.terjemah}`;
  if (wantsExplanation) return `<strong>Syarah Bab ${bab.num} — ${esc(bab.title)}</strong><br>${bab.syarah || BAB_SYARAH_TAMBAHAN[bab.id] || CHAPTER_GUIDANCE[bab.id] || bab.terjemah}`;
  return `<strong>Bab ${bab.num} — ${esc(bab.title)}</strong><br>${bab.terjemah}`;
}

function chapterAnswer(question, chapters){
  const selectedChapters = Array.isArray(chapters) ? chapters : [chapters];
  return selectedChapters.map(bab => chapterAnswerOne(question, bab)).join('<hr class="my-4">');
}

function isSundaneseTranslationRequest(question){
  const normalized = norm(canonicalQuestion(question));
  return /sunda|sundanese|basa sunda|bahasa sunda/.test(normalized) && /terjemah|terjemahan|arti|makna|translate|alih bahasa/.test(normalized);
}

function chapterBackendMessage(question){
  if (!isSundaneseTranslationRequest(question)) return question;
  const chapters = chaptersForQuestion(question);
  if (!chapters.length) return question;
  const sources = chapters.map(bab => {
    const translation = String(bab.terjemah || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
    return `Bab ${bab.num} — ${bab.title}\nTerjemah Indonesia: ${translation}`;
  }).join('\n\n');
  return `[SUMBER TERJEMAH BAB AJRUMIYYAH]\nTerjemahkan seluruh terjemah Indonesia berikut ke bahasa Sunda (basa Sunda) dengan alami dan akurat. Pertahankan urutan serta label bab. Berikan terjemahan saja; jangan tambahkan matan, syarah, atau pembahasan.\n\n${sources}`;
}

function sentenceAnswer(question){
  const arabicWords = (question.match(/[\u0600-\u06ff]+/g) || []).filter(word => word.length > 1);
  const looksLikeSentence = arabicWords.length >= 2 && !/apa|jelaskan|arti|makna|bab/.test(question.toLowerCase());
  if (!looksLikeSentence) return null;
  const result = parseKalimat(arabicWords.join(' '));
  const rows = result.map(item => `<li><span class="ar">${esc(item.token)}</span> — ${esc(item.analysis.label)}${item.analysis.irab !== '—' ? ` <strong>(${item.analysis.irab.toUpperCase()})</strong>` : ''}</li>`).join('');
  return `<strong>Analisis kalimat</strong><br><ol class="list-decimal list-inside mt-2 space-y-1">${rows}</ol><br><small>Analisis offline bersifat heuristik; harakat dan konteks lengkap menghasilkan ketepatan lebih tinggi.</small>`;
}

function irabStatusesAnswer(question){
  const normalized = norm(canonicalQuestion(question)).replace(/[’'`]/g, '');
  const containsTerm = pattern => pattern.test(normalized);
  const statuses = [
    {key:/\b(?:rafa|marfu)\b/, title:"Rafa'", status:'marfu’', example:'جَاءَ زَيْدٌ', note:'Zaid berstatus fa’il, sehingga isimnya marfu’ dengan dhammah.'},
    {key:/\b(?:nashab|manshub)\b/, title:'Nashab', status:'manshub', example:'رَأَيْتُ زَيْدًا', note:'Zaid menjadi maf’ul bih, sehingga manshub dengan fathah.'},
    {key:/\b(?:jazam|majzum)\b/, title:'Jazam', status:'majzum', example:'لَمْ يَكْتُبْ', note:'Fi’il mudhari’ يَكْتُبْ menjadi majzum setelah لَمْ, dengan tanda sukun.'},
    {key:/\b(?:jar|khafadh|majrur)\b/, title:'Jar/Khafadh', status:'majrur', example:'مَرَرْتُ بِزَيْدٍ', note:'Zaid menjadi isim setelah huruf jar بِ, sehingga majrur dengan kasrah.'}
  ].filter(status => containsTerm(status.key));
  if (statuses.length < 2) return null;
  const asksForExamples = /contoh|contohnya|penerapan|berikan|beri/.test(normalized);
  const asksForComparison = /beda|perbedaan|banding|compare/.test(normalized);
  if (statuses.length === 2 && asksForComparison && !asksForExamples) return null;
  if (/latihan|soal|kuis/.test(normalized)){
    const exercises = statuses.map(status => `<li class="mb-2"><strong>Tentukan status i’rab kata terakhir pada <span class="chat-arabic" lang="ar" dir="rtl">${status.example}</span>.</strong><details class="mt-1"><summary class="cursor-pointer text-emerald-700">Lihat jawaban</summary><div class="mt-1">${status.status}: ${status.note}</div></details></li>`).join('');
    return `<strong>Latihan status i’rab</strong><ol class="list-decimal list-inside mt-2">${exercises}</ol>`;
  }
  if (/ringkasan|rangkuman|tabel|tabulasi/.test(normalized)){
    const rows = statuses.map(status => `<tr><th scope="row">${status.title}</th><td>${status.status}</td><td><span class="chat-arabic" lang="ar" dir="rtl">${status.example}</span></td><td>${status.note}</td></tr>`).join('');
    return `<strong>Ringkasan status i’rab</strong><div class="chat-table-wrap" role="region" aria-label="Tabel status i'rab" tabindex="0"><table class="chat-table"><thead><tr><th scope="col">Jenis</th><th scope="col">Status</th><th scope="col">Contoh</th><th scope="col">Keterangan</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  const rows = statuses.map(status => `<li class="mb-2"><strong>${status.title}</strong> — <span class="chat-arabic" lang="ar" dir="rtl">${status.example}</span><br>${status.note}</li>`).join('');
  return `<strong>Contoh status i’rab</strong><ol class="list-decimal list-inside mt-2">${rows}</ol>`;
}

// Pertanyaan yang meminta jumlah, daftar, perbandingan, atau alasan butuh jawaban
// khusus. Jawaban lokal yang umum (definisi istilah atau ringkasan bab) tidak
// menjawabnya, jadi pertanyaan seperti ini diteruskan ke Ustadz AI.
function isSpecificQuestion(question){
  const normalized = norm(canonicalQuestion(question)).replace(/['’`]/g, '');
  return /\b(?:sebutkan|apa saja|berapa|jumlah(?!\s+(?:ismiyy?ah|filiyy?ah|fiiliyy?ah))|daftar|semuanya|seluruhnya|beda|bedanya|perbedaan|membedakan|bandingkan|perbandingan|mengapa|kenapa|siapa|kapan)\b/.test(normalized);
}

// Bab yang materinya dikirim ke server sebagai pijakan jawaban Ustadz AI.
const GROUNDING_KEYWORDS = [
  { bab:'bab-06', keys:['jawazim','jazim','amil jazam','nawashib','nawasib','amil nashab','fiil mudhari','fiil madhi','fiil amr'] },
  { bab:'bab-02', keys:['huruf jar','huruf khafadh','tanda isim','tanda fiil','ciri isim','ciri fiil'] },
  { bab:'bab-04', keys:['tanda rafa','tanda nashab','tanda khafadh','tanda jazam'] },
  { bab:'bab-05', keys:['asmaul khamsah','afalul khamsah','jama mudzakkar','jama muannats','mutsanna','tatsniyah'] },
  { bab:'bab-11', keys:['kana','inna','zhanna','zanna'] },
  { bab:'bab-17', keys:['mafulbih','maful bih','dhamir muttashil','dhamir munfashil'] },
  { bab:'bab-27', keys:['idhafah','mudhaf ilaih','mudhaf'] }
];
function groundingChapterIds(question){
  const ids = chaptersForQuestion(question).map(bab => bab.id);
  const normalized = norm(canonicalQuestion(question)).replace(/['’`]/g, '');
  GROUNDING_KEYWORDS.forEach(entry => {
    if (entry.keys.some(key => containsWholePhrase(normalized, key))) ids.push(entry.bab);
  });
  return [...new Set(ids)].filter(id => /^bab-\d{2}$/.test(id)).slice(0, 3);
}

function findBotAnswer(question, allowGenericAnswer = false){
  const clean = s => canonicalQuestion(s);
  const q = clean(question);
  // Tangani sapaan sebagai percakapan sebelum pencarian ke basis pengetahuan.
  // Kalau tidak, sapaan seperti "selamat pagi" selalu dianggap di luar topik.
  const conversational = norm(q).replace(/[?!.,]+/g, ' ').trim();
  if (/^(assalamu alaikum|assalamualaikum|salam|selamat pagi|pagi|selamat siang|siang|selamat sore|sore|selamat malam|malam|halo|hai|hello|hi)( semua)?$/.test(conversational)){
    const greeting = /assalamu alaikum|assalamualaikum/.test(conversational)
      ? 'Waalaikumsalam!'
      : /pagi/.test(conversational) ? 'Selamat pagi!' : /siang/.test(conversational) ? 'Selamat siang!' : /sore/.test(conversational) ? 'Selamat sore!' : /malam/.test(conversational) ? 'Selamat malam!' : 'Halo!';
    return `${greeting} Ada yang ingin dipelajari hari ini? Saya bisa membantu soal Islam, nahwu, dan sharaf.`;
  }
  if (/^((?:ok|okay|oke|baik|sip|siap|ya|iya|benar|betul|paham|mengerti))(?:\s+\1)*$/.test(conversational)){
    return 'Baik. Silakan lanjutkan jika ada pertanyaan atau materi yang ingin dipelajari.';
  }
  const irabExamples = irabStatusesAnswer(question);
  if (irabExamples) return irabExamples;
  const chapters = chaptersForQuestion(question);
  const chapter = chapters[0];
  const chapterRequest = norm(q);
  const wantsChapterContent = /alur|langkah|panduan|cara belajar|cara mempelajari|rencana belajar|inti|pokok utama|gagasan utama|esensi|ringkasan|rangkuman|resume|ringkas|tabel|tabulasi|matan|matn|mathan|terjemah|arti|makna|translate|syarah|pembahasan|pembahan|lengkap|teks arab|jelaskan|penjelasan|pengertian|definisi|kaidah|fungsi|latihan|soal|kuis/.test(chapterRequest);
  const specific = !allowGenericAnswer && isSpecificQuestion(question);
  const namesChapter = /\bbab\s*\d/.test(chapterRequest);
  if (chapter && isSundaneseTranslationRequest(question)) return null;
  if (chapter && wantsChapterContent && (!specific || namesChapter)){
    return chapterAnswer(question, chapters);
  }
  const sentence = sentenceAnswer(question);
  if (sentence) return sentence;
  const particle = particleAnswer(question);
  if (particle) return particle;
  const generalAnswer = generalIslamicAnswer(question);
  if (generalAnswer) return generalAnswer;
  const termAnswer = nahwuTermAnswer(question, specific);
  if (termAnswer) return termAnswer;
  const toks = q.split(/[^\p{L}']+/u).filter(Boolean).map(t => t.replace(/'/g, ''));
  if (/beda|banding/.test(q) && /rafa/.test(q) && /nashab/.test(q)) return COMPARE_RN;
  // Bank tanya-jawab dicocokkan per kata kunci, jadi jawabannya sudah khusus.
  const importedAnswer = importedBankAnswer(question);
  if (importedAnswer) return importedAnswer;
  // Jawaban umum di bawah ini tidak menjawab pertanyaan yang meminta jumlah,
  // daftar, atau perbandingan; biarkan Ustadz AI yang menjawabnya.
  if (specific) return null;
  if (chapter) return chapterAnswer(question, chapters);
  let best = null, sc = 0;
  for (const e of KB){
    // Sapaan sudah ditangani di atas sebagai pesan utuh. Jangan pilih jawaban
    // sapaan hanya karena kata seperti "halo" muncul bersama pertanyaan.
    if (e.keys.some(k => ['salam','sapaan','halo','hai','assalam'].includes(clean(k).replace(/'/g, '')))) continue;
    for (const k of e.keys){
      const kk = clean(k).replace(/'/g, '');
      if (kk.length < 3 && !/[\u0600-\u06ff]/.test(kk)) continue;
      if ((toks.includes(kk) || (kk.includes(' ') && q.includes(kk))) && kk.length > sc){ sc = kk.length; best = e; }
    }
  }
  // null berarti tidak ada jawaban lokal; sendChat akan meminta bantuan backend.
  return best ? best.ans : null;
}

// Kesalahan yang pesannya memang ditulis untuk pengguna (dari server atau saat offline).
function chatUserError(message){
  const error = new Error(message);
  error.userFacing = true;
  return error;
}

async function askChatBackend(message, onDelta, history = [], babs = []){
  const endpoint = window.CHAT_API_URL || '/api/chat';
  const requestStartedAt = performance.now();
  if (navigator.onLine === false) throw chatUserError('Mohon maaf, perangkat Anda sedang tidak terhubung ke internet. Ustadz AI memerlukan koneksi internet, sedangkan materi dan latihan tetap dapat dipakai.');
  const response = await fetch(endpoint, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({message, history, babs})
  });
  const responseHeadersAt = performance.now();
  if (!response.ok){
    const data = await response.json().catch(() => ({}));
    const detail = typeof data.detail === 'string' ? data.detail : '';
    throw chatUserError(detail || CHAT_BUSY_TEXT);
  }
  if (!response.body) throw chatUserError('Mohon maaf, peramban ini belum mendukung Ustadz AI. Silakan perbarui peramban Anda.');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  let answer = '';
  let firstTextAt = null;
  let cacheHit = false;
  const consumeLine = line => {
    if (!line.trim()) return;
    const event = JSON.parse(line);
    if (event.error) throw chatUserError(event.error);
    if (event.cache === true) cacheHit = true;
    if (typeof event.delta === 'string'){
      if (firstTextAt === null) firstTextAt = performance.now();
      answer += event.delta;
      onDelta(event.delta);
    }
  };
  while (true){
    const { value, done } = await reader.read();
    pending += decoder.decode(value || new Uint8Array(), {stream:!done});
    const lines = pending.split('\n');
    pending = lines.pop() || '';
    lines.forEach(consumeLine);
    if (done) break;
  }
  if (pending.trim()) consumeLine(pending);
  if (!answer.trim()) throw chatUserError('Mohon maaf, Ustadz AI belum dapat menyusun jawaban. Silakan ajukan pertanyaan Anda sekali lagi.');
  const completedAt = performance.now();
  console.info('Chat latency', {
    requestId: response.headers.get('X-Chat-Request-ID'),
    cacheHit,
    responseHeadersMs: +(responseHeadersAt - requestStartedAt).toFixed(1),
    firstTextMs: firstTextAt === null ? null : +(firstTextAt - requestStartedAt).toFixed(1),
    streamAfterHeadersMs: firstTextAt === null ? null : +(firstTextAt - responseHeadersAt).toFixed(1),
    totalMs: +(completedAt - requestStartedAt).toFixed(1)
  });
  return answer.trim();
}

// Apakah elemen ini satu-satunya isi bermakna pada barisnya di dalam gelembung chat?
// Baris dibatasi oleh <br> atau elemen blok.
const CHAT_BLOCK_TAGS = /^(?:DIV|P|LI|UL|OL|TABLE|THEAD|TBODY|TR|TD|TH|BLOCKQUOTE|H[1-6]|DETAILS|SUMMARY)$/;
function arabicStandsAlone(element, root){
  const hasOtherText = forward => {
    let current = element;
    while (current && current !== root){
      let sibling = forward ? current.nextSibling : current.previousSibling;
      while (sibling){
        if (sibling.nodeName === 'BR' || CHAT_BLOCK_TAGS.test(sibling.nodeName)) return false;
        if (/[\p{L}\p{N}]/u.test(sibling.textContent || '')) return true;
        sibling = forward ? sibling.nextSibling : sibling.previousSibling;
      }
      current = current.parentElement;
      if (current && CHAT_BLOCK_TAGS.test(current.nodeName)) return false;
    }
    return false;
  };
  return !hasOtherText(false) && !hasOtherText(true);
}

function renderChatAnswer(bubble, source, sourceQuestion){
  const mathExpressions = [];
  const underlinedText = [];
  let text = String(source);
  text = text.replace(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$(?!\s)[^$\n]+?\$)/g, expression => {
    const token = `CHATMATHTOKEN${mathExpressions.length}END`;
    mathExpressions.push(expression);
    return token;
  });
  text = text.replace(/<u>([\s\S]*?)<\/u>/gi, (_match, content) => {
    const token = `CHATUNDERLINETOKEN${underlinedText.length}END`;
    underlinedText.push(content);
    return token;
  });
  text = text
    .replace(/\\?<\s*(\/?)\s*(?:i|em)\s*\\?>/gi, '*')
    .replace(/\\(?=\r?\n)/g, '')
    .replace(/\\([\\`*_{}\[\]()#+\-.!<>])/g, '$1');

  const renderInlineMarkdown = value => esc(value)
    .replace(/\\\|/g, '|')
    .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__([\s\S]+?)__/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/_([^_\n]+)_/g, '<em>$1</em>')
    .replace(/\+\+([^+\n]+)\+\+/g, '<u>$1</u>');
  const splitTableCells = line => {
    let source = line.trim();
    if (source.startsWith('|')) source = source.slice(1);
    if (source.endsWith('|') && !source.endsWith('\\|')) source = source.slice(0, -1);
    const cells = [];
    let cell = '';
    for (let i = 0; i < source.length; i++){
      if (source[i] === '\\' && source[i + 1] === '|'){
        cell += '|';
        i++;
      } else if (source[i] === '|'){
        cells.push(cell.trim());
        cell = '';
      } else {
        cell += source[i];
      }
    }
    cells.push(cell.trim());
    return cells;
  };
  // Baris daftar (* atau -) dan judul (#) dari Markdown ditampilkan rapi,
  // bukan sebagai tanda bintang atau pagar mentah.
  const renderBlockLine = line => {
    const heading = line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/);
    if (heading) return `<strong>${renderInlineMarkdown(heading[1].replace(/^\*\*([\s\S]*)\*\*$/, '$1'))}</strong>`;
    if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) return '<span class="chat-rule" aria-hidden="true"></span>';
    const bullet = line.match(/^(\s*)[*+-]\s+(.+)$/);
    if (bullet){
      const nested = bullet[1].replace(/\t/g, '  ').length >= 2;
      return `<span class="chat-bullet${nested ? ' chat-bullet-nested' : ''}"><span aria-hidden="true">${nested ? '◦' : '•'}</span> ${renderInlineMarkdown(bullet[2])}</span>`;
    }
    return renderInlineMarkdown(line);
  };
  const lines = text.split(/\r?\n/);
  const renderedLines = [];
  const renderTable = (headers, dataRows, alignments = []) => {
    const headerHtml = headers.map((header, index) =>
      `<th scope="col" style="text-align:${alignments[index] || 'left'}">${renderInlineMarkdown(header)}</th>`
    ).join('');
    const rows = dataRows.map(cells => `<tr>${headers.map((_header, index) =>
      `<td style="text-align:${alignments[index] || 'left'}">${renderInlineMarkdown(cells[index] || '')}</td>`
    ).join('')}</tr>`).join('');
    return `<div class="chat-table-wrap" role="region" aria-label="Tabel jawaban" tabindex="0"><table class="chat-table"><thead><tr>${headerHtml}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  for (let i = 0; i < lines.length; i++){
    const headerLine = lines[i];
    const separatorLine = lines[i + 1] || '';
    if (headerLine.includes('\t') && separatorLine.includes('\t')){
      const tsvRows = [headerLine.split('\t').map(cell => cell.trim())];
      while (i + 1 < lines.length && lines[i + 1].includes('\t')){
        tsvRows.push(lines[++i].split('\t').map(cell => cell.trim()));
      }
      const headers = tsvRows.shift();
      if (headers.length > 1){
        renderedLines.push(renderTable(headers, tsvRows));
        continue;
      }
      renderedLines.push(renderInlineMarkdown(headerLine));
      continue;
    }
    const separatorCells = splitTableCells(separatorLine);
    const isTable = headerLine.includes('|') && separatorCells.length > 1 &&
      separatorCells.every(cell => /^:?-{3,}:?$/.test(cell));
    if (!isTable){
      renderedLines.push(renderBlockLine(headerLine));
      continue;
    }

    const headers = splitTableCells(headerLine);
    const alignments = separatorCells.map(cell => cell.startsWith(':') && cell.endsWith(':')
      ? 'center' : cell.endsWith(':') ? 'right' : 'left');
    const rows = [];
    i += 2;
    while (i < lines.length && lines[i].includes('|') && lines[i].trim()){
      rows.push(splitTableCells(lines[i]));
      i++;
    }
    i--;
    renderedLines.push(renderTable(headers, rows, alignments));
  }
  let html = renderedLines.join('<br>');
  html = html.replace(/CHATUNDERLINETOKEN(\d+)END/g, (_match, index) => `<u>${esc(underlinedText[Number(index)])}</u>`);
  bubble.innerHTML = html;

  const textNodes = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (textNodes.nextNode()) nodes.push(textNodes.currentNode);
  nodes.forEach(node => {
    node.nodeValue = node.nodeValue.replace(/CHATMATHTOKEN(\d+)END/g, (token, index) => mathExpressions[Number(index)] || token);
  });

  if (typeof window.renderMathInElement === 'function'){
    try {
      window.renderMathInElement(bubble, {
        delimiters:[
          {left:'$$', right:'$$', display:true},
          {left:'\\[', right:'\\]', display:true},
          {left:'\\(', right:'\\)', display:false},
          {left:'$', right:'$', display:false}
        ],
        throwOnError:false,
        trust:false,
        maxExpand:100,
        maxSize:20
      });
    } catch (error) {
      console.warn('Chat math rendering failed:', error);
    }
  }

  // Isolate Arabic runs from surrounding Indonesian/Latin text so browser bidi
  // rules do not reverse punctuation or put Arabic words on awkward lines.
  // Tanda kutip di dalam frasa Arab ikut dalam satu kelompok, agar urutan
  // kata seperti "لَا" فِي النَّهْيِ tidak terbalik.
  const arabicPattern = /(?:["“«]\s*)?[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0640\u064B-\u065F\u0670\u06D6-\u06ED\s،؛؟۔۞﴿﴾.,:;!?"“”«»]*/g;
  const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
  const arabicNodes = [];
  const longArabicSpans = [];
  while (walker.nextNode()) arabicNodes.push(walker.currentNode);
  arabicNodes.forEach(node => {
    if (node.parentElement?.closest('.katex')) return;
    const value = node.nodeValue;
    if (!/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(value)) return;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    for (const match of value.matchAll(arabicPattern)){
      if (match.index > lastIndex) fragment.append(value.slice(lastIndex, match.index));
      const span = document.createElement('span');
      span.className = 'chat-arabic';
      if (match[0].trim().length >= 28) longArabicSpans.push(span);
      span.lang = 'ar';
      span.dir = 'rtl';
      span.textContent = match[0];
      fragment.append(span);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < value.length) fragment.append(value.slice(lastIndex));
    if (lastIndex > 0) node.replaceWith(fragment);
  });
  // Kalimat Arab panjang diberi baris sendiri hanya bila memang berdiri sendiri
  // pada barisnya. Frasa Arab di tengah daftar bernomor atau kalimat Indonesia
  // tetap sebaris dengan nomornya dan teks di sekitarnya.
  longArabicSpans.forEach(span => {
    if (arabicStandsAlone(span, bubble)) span.classList.add('chat-arabic-block');
  });
  addChatCopyAction(bubble);
  addChatFollowUps(bubble, sourceQuestion);
}

function solveBasicArithmetic(question){
  const rootSyntax = /\\sqrt|\u221A/i.test(String(question));
  const rootInputHelp = 'Tulis bilangan yang ingin diakar, misalnya <code>\\sqrt{9}</code> atau <code>\\sqrt 9</code>.';
  let expression = String(question).toLowerCase()
    .replace(/\\\(|\\\)|\\\[|\\\]/g, '')
    .replace(/\$/g, '')
    .replace(/\\sqrt\s*\{([^{}]+)\}?/g, 'sqrt($1)')
    .replace(/\\sqrt\s*(\d+(?:[.,]\d+)?|\([^()]+\))\}?/g, 'sqrt($1)')
    .replace(/\\(?:times|cdot)/g, '*')
    .replace(/\\div/g, '/')
    .replace(/\^\s*\{([^{}]+)\}/g, '^($1)')
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .replace(/[\u00D7\u2715]/g, '*')
    .replace(/\u00F7/g, '/')
    .replace(/\u221A\s*(\d+(?:[.,]\d+)?|\([^()]+\))/g, 'sqrt($1)')
    .replace(/\bakar(?:\s+kuadrat)?(?:\s+dari)?\s*(\d+(?:[.,]\d+)?|\([^()]+\))/g, 'sqrt($1)')
    .replace(/\bsqrt\s*(\d+(?:[.,]\d+)?|\([^()]+\))/g, 'sqrt($1)')
    .replace(/\b(?:penjumlahan|jumlah)\s+(\d+(?:[.,]\d+)?)\s+(?:dan|dengan)\s+(\d+(?:[.,]\d+)?)/g, '$1 + $2')
    .replace(/\b(?:pengurangan|selisih)\s+(?:antara\s+)?(\d+(?:[.,]\d+)?)\s+(?:dan|dengan)\s+(\d+(?:[.,]\d+)?)/g, '$1 - $2')
    .replace(/\bperkalian\s+(\d+(?:[.,]\d+)?)\s+(?:dan|dengan)\s+(\d+(?:[.,]\d+)?)/g, '$1 * $2')
    .replace(/\bpembagian\s+(\d+(?:[.,]\d+)?)\s+(?:dengan|oleh)\s+(\d+(?:[.,]\d+)?)/g, '$1 / $2')
    .replace(/\bkuadrat(?:nya)?\s+(?:dari\s+)?(\d+(?:[.,]\d+)?)/g, '$1^2')
    .replace(/(\d+(?:[.,]\d+)?)\s+(?:pangkat\s+dua|kuadrat)\b/g, '$1^2')
    .replace(/(\d+(?:[.,]\d+)?)\s+pangkat\s+(\d+(?:[.,]\d+)?)/g, '$1^$2')
    .replace(/\bpangkat\s+(\d+(?:[.,]\d+)?)\s+(?:dari\s+)?(\d+(?:[.,]\d+)?)/g, '$2^$1')
    .replace(/(\d)\s*x\s*(?=[\d(])/gi, '$1 * ')
    .replace(/\b(?:ditambah|tambahkan|tambah|plus|added\s+to)\b/g, '+')
    .replace(/\b(?:dikurangi|kurangi|kurang|minus|subtract(?:ed)?)\b/g, '-')
    .replace(/\b(?:dikalikan|dikali|kalikan|kali|times|multiplied\s+by)\b/g, '*')
    .replace(/\b(?:dibagi|bagikan|bagi|divided\s+by|divide)\b/g, '/')
    .replace(/(?<=\d),(?=\d)/g, '.')
    .replace(/[?？！]/g, ' ')
    .replace(/\b(?:berapa|apa|hasilnya?|dari|hitung(?:lah)?|tolong|nilai|adalah|sama\s+dengan|what\s+is|calculate|compute|please)\b/g, ' ')
    .trim();

  if (!/[+*/^\u221A-]|sqrt/.test(expression) || !/^[a-z\u221A\d\s.+*/()^()-]+$/.test(expression)) return rootSyntax ? rootInputHelp : null;
  const tokens = expression.match(/\d+(?:\.\d+)?|sqrt|\u221A|[()+\-*/^]/g) || [];
  if (expression.replace(/\s+/g, '') !== tokens.join('')) return rootSyntax ? rootInputHelp : null;
  const numbers = tokens.filter(token => /^\d/.test(token));
  if (numbers.length < 1 || (numbers.length < 2 && !tokens.some(token => token === '^' || token === 'sqrt' || token === '\u221A'))) return rootSyntax ? rootInputHelp : null;

  let position = 0;
  function parsePrimary(){
    const token = tokens[position++];
    if (token === 'sqrt' || token === '\u221A'){
      if (tokens[position++] !== '(') throw new Error('Akar harus diikuti bilangan atau tanda kurung');
      const value = parseSum();
      if (tokens[position++] !== ')') throw new Error('Kurung akar tidak seimbang');
      if (value < 0) throw new Error('Akar bilangan negatif tidak menghasilkan bilangan real');
      return Math.sqrt(value);
    }
    if (token === '+' || token === '-'){
      const value = parsePrimary();
      return token === '-' ? -value : value;
    }
    if (token === '('){
      const value = parseSum();
      if (tokens[position++] !== ')') throw new Error('Kurung tidak seimbang');
      return value;
    }
    if (!token || !/^\d/.test(token)) throw new Error('Ekspresi tidak lengkap');
    return Number(token);
  }
  function parsePower(){
    const base = parsePrimary();
    if (tokens[position] === '^'){
      position++;
      return Math.pow(base, parseUnary());
    }
    return base;
  }
  function parseUnary(){
    if (tokens[position] === '+' || tokens[position] === '-'){
      const operator = tokens[position++];
      const value = parseUnary();
      return operator === '-' ? -value : value;
    }
    return parsePower();
  }
  function parseProduct(){
    let value = parseUnary();
    while (tokens[position] === '*' || tokens[position] === '/'){
      const operator = tokens[position++];
      const right = parseUnary();
      if (operator === '/' && right === 0) throw new Error('Pembagian dengan nol');
      value = operator === '*' ? value * right : value / right;
    }
    return value;
  }
  function parseSum(){
    let value = parseProduct();
    while (tokens[position] === '+' || tokens[position] === '-'){
      const operator = tokens[position++];
      const right = parseProduct();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  }

  try {
    const result = parseSum();
    if (position !== tokens.length || !Number.isFinite(result)) return null;
    const displayedExpression = tokens.join(' ').replace(/\s*([()+\-*/^])\s*/g, ' $1 ').replace(/\s+/g, ' ').trim()
      .replace(/\*/g, '\u00D7').replace(/\//g, '\u00F7').replace(/\b(?:sqrt|\u221A)\b/g, '\u221A')
      .replace(/(\d+(?:\.\d+)?) \^ 2\b/g, '$1²').replace(/(\d+(?:\.\d+)?) \^ 3\b/g, '$1³');
    const displayedResult = new Intl.NumberFormat('id-ID', { maximumFractionDigits:8 }).format(result);
    return `Hasil perhitungannya: <strong>${displayedExpression} = ${displayedResult}</strong>.`;
  } catch (error) {
    if (/dibagi|bagi|\u00F7|\//i.test(question) && /0/.test(question)) return 'Pembagian dengan nol tidak dapat dilakukan.';
    if (error.message.includes('Akar bilangan negatif')) return 'Akar kuadrat dari bilangan negatif tidak menghasilkan bilangan real.';
    return rootSyntax ? rootInputHelp : null;
  }
}

function addChatCopyAction(bubble){
  if (!bubble || bubble.querySelector('.chat-message-actions')) return;
  const actions = document.createElement('div');
  actions.className = 'chat-message-actions';
  actions.setAttribute('role', 'group');
  actions.setAttribute('aria-label', 'Aksi jawaban');
  const makeActionButton = (label, svg, toggle = false) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-action-button';
    button.setAttribute('aria-label', label);
    button.title = label;
    if (toggle) button.setAttribute('aria-pressed', 'false');
    button.innerHTML = svg;
    return button;
  };
  const copyIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path></svg>';
  const copiedIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>';
  const copyButton = makeActionButton('Salin jawaban', copyIcon);
  copyButton.addEventListener('click', async () => {
    const copy = bubble.cloneNode(true);
    copy.querySelectorAll('.chat-message-actions, .chat-followups').forEach(action => action.remove());
    const value = copy.innerText.trim();
    try {
      if (navigator.clipboard?.writeText){
        await navigator.clipboard.writeText(value);
      } else {
        const temporary = document.createElement('textarea');
        temporary.value = value;
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        document.execCommand('copy');
        temporary.remove();
      }
      copyButton.innerHTML = copiedIcon;
      copyButton.setAttribute('aria-label', 'Jawaban tersalin');
      copyButton.title = 'Jawaban tersalin';
      setTimeout(() => {
        copyButton.innerHTML = copyIcon;
        copyButton.setAttribute('aria-label', 'Salin jawaban');
        copyButton.title = 'Salin jawaban';
      }, 1400);
    } catch (error) {
      copyButton.setAttribute('aria-label', 'Gagal menyalin jawaban');
      copyButton.title = 'Gagal menyalin';
      setTimeout(() => {
        copyButton.setAttribute('aria-label', 'Salin jawaban');
        copyButton.title = 'Salin jawaban';
      }, 1800);
    }
  });
  const likeButton = makeActionButton('Suka jawaban', '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8c2 0 3 1.5 2.5 3.5L13 10h5.5a2.5 2.5 0 0 1 2.4 3.2l-1.8 6A2.5 2.5 0 0 1 16.7 21H7"></path></svg>', true);
  const dislikeButton = makeActionButton('Tidak suka jawaban', '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 14V3h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3Zm0 0-5 8c-2 0-3-1.5-2.5-3.5L11 14H5.5a2.5 2.5 0 0 1-2.4-3.2l1.8-6A2.5 2.5 0 0 1 7.3 3H17"></path></svg>', true);
  const feedbackButtons = [likeButton, dislikeButton];
  feedbackButtons.forEach(button => button.addEventListener('click', () => {
    const wasSelected = button.getAttribute('aria-pressed') === 'true';
    feedbackButtons.forEach(item => item.setAttribute('aria-pressed', 'false'));
    if (!wasSelected) button.setAttribute('aria-pressed', 'true');
  }));
  actions.append(likeButton, dislikeButton, copyButton);
  bubble.appendChild(actions);
}

function chatFollowUpQuestions(question){
  const normalized = norm(canonicalQuestion(question));
  if (isLowValueSuggestionContext(question)) return [];
  const chapters = chaptersForQuestion(question);
  const asksFor = {
    matn:/matn|matan|mathan|teks\s+arab|naskah\s+arab/.test(normalized),
    translation:/arti|terjemah|makna|translate/.test(normalized),
    syarah:/syarah|pembahasan|pembahan|jelaskan|penjelasan|maksud|kaidah/.test(normalized),
    summary:/ringkasan|rangkuman|resume|ringkas|inti|pokok utama/.test(normalized),
    example:/contoh|penerapan/.test(normalized),
    exercise:/latihan|soal|kuis/.test(normalized)
  };

  if (chapters.length === 1){
    const bab = chapters[0];
    const prefix = `Bab ${bab.num}`;
    const options = [
      {key:'matn', text:`Matan ${prefix}`},
      {key:'translation', text:`Terjemah ${prefix}`},
      {key:'example', text:`Contoh ${prefix}`},
      {key:'syarah', text:`Syarah ${prefix}`},
      {key:'summary', text:`Ringkasan tabel ${prefix}`},
      {key:'exercise', text:`Latihan ${prefix}`}
    ];
    const next = options.filter(option => !asksFor[option.key]).slice(0, 3);
    return next.map(option => option.text);
  }

  if (chapters.length > 1){
    const chapterNumbers = chapters.map(bab => Number(bab.num));
    const isContinuous = chapterNumbers.every((number, index) => index === 0 || number === chapterNumbers[index - 1] + 1);
    const chapterLabel = isContinuous && chapterNumbers.length > 3
      ? `Bab ${chapterNumbers[0]}-${chapterNumbers[chapterNumbers.length - 1]}`
      : `Bab ${chapterNumbers.join(', ')}`;
    return [
      `Ringkasan tabel ${chapterLabel}`,
      `Terjemah ${chapterLabel}`,
      `Matan ${chapterLabel}`
    ].filter((_, index) => !(index === 0 && asksFor.summary) && !(index === 1 && asksFor.translation));
  }

  const nahwuTopic = /\b(?:nahwu|ajrumiyyah|jurumiyyah|sharaf|sorof|tasrif|kalam|kalām|irab|i.?rab|rafa|marfu|nashab|manshub|jazam|majzum|khafadh|majrur|isim|fiil|harf|amil|fail|maf.?ul|mubtada|khabar|kana|inna|mudhari|af.?al|tamyiz|badal|athaf|taukid|na.?at|masdar|zharaf|hal|mabni|jar)\b/;
  if (!nahwuTopic.test(normalized)) return [];

  if (/banding|beda|perbedaan|persamaan|compare/.test(normalized)){
    return [
      !asksFor.example && 'Beri contoh perbedaannya',
      !asksFor.exercise && 'Buat latihan singkat tentang ini'
    ].filter(Boolean);
  }
  return [
    !asksFor.example && 'Beri contoh penerapannya',
    !asksFor.summary && 'Buat ringkasan tabel',
    !asksFor.exercise && 'Buat latihan singkat tentang ini'
  ].filter(Boolean).slice(0, 2);
}

function followUpTopic(question){
  let topic = String(question || '').replace(/[?!.]+$/g, '').trim();
  const leadingPrompts = [
    /^(?:tolong\s+|mohon\s+)?(?:beri|berikan)\s+contoh\s+(?:untuk\s+(?:membedakan|ini\s+semua|semua)|penerapan|penerapannya)?\s*/i,
    /^(?:buat(?:kan)?\s+)?(?:ringkasan|rangkuman|ringkas(?:an)?)\s*(?:dalam\s+bentuk\s+)?(?:tabel\s*)?(?:tentang|mengenai|untuk)?\s*/i,
    /^(?:buat(?:kan)?\s+)?(?:latihan|soal|kuis)(?:\s+singkat)?\s*(?:tentang|mengenai|untuk)?\s*/i,
    /^(?:tampilkan|tulis|terjemahkan|terjemah|jelaskan|terangkan|uraikan|kaidah|syarah|pembahasan|contoh)\s*/i,
    /^(?:apa\s+)?(?:bedanya|perbedaan(?:\s+antara)?|bandingkan|bandingan)\s*[:：-]?\s*/i,
    /^(?:apa\s+(?:inti(?:\s+dari)?|itu|pengertian|maksud(?:nya)?))\s*/i
  ];
  for (const prompt of leadingPrompts) topic = topic.replace(prompt, '').replace(/^[\s:：–—-]+/, '');
  topic = topic
    .replace(/^(?:(?:untuk|tentang|mengenai|dari|antara|penerapan|membedakan|kaidah|topik|ini|semua|tersebut|keduanya|singkat)\s+)+/, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!topic || isLowValueSuggestionContext(topic)) return '';
  const words = topic.split(' ');
  if (words.length > 7 || topic.length > 56) return '';
  return topic.charAt(0).toLocaleUpperCase('id-ID') + topic.slice(1);
}

function isLowValueSuggestionContext(question){
  const normalized = norm(canonicalQuestion(question)).replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const courtesy = /^(?:(?:terima kasih|makasih|thanks|thank you|syukron|jazakallah(?:u)?(?: khairan)?|barakallah)(?: banyak)?|(?:assalamu alaikum|assalamualaikum|salam|selamat (?:pagi|siang|sore|malam)|pagi|siang|sore|malam|halo|hai|hello|hi))(?: ya| banyak)?$/;
  return /^((?:ok|okay|oke|baik|sip|siap|ya|iya|benar|betul|paham|mengerti))(?:\s+\1)*$/u.test(normalized) ||
    courtesy.test(normalized) ||
    /^(?:maksud(?:nya)?\s+apa|apa\s+maksud(?:nya)?|saya\s+kurang\s+paham|kurang\s+jelas)$/.test(normalized);
}

function isContextualChatFollowUp(question){
  if (chaptersForQuestion(question).length || chapterForQuestion(question)) return false;
  const normalized = norm(canonicalQuestion(question));
  return /penerapannya|contohnya|topik ini|hal ini|tersebut|keduanya|ringkasan|rangkuman|latihan singkat|contoh untuk membedakan|jelaskan lebih|lanjutkan/.test(normalized);
}

function addChatFollowUps(bubble, question){
  if (!bubble || !question || bubble.querySelector('.chat-followups')) return;
  const questions = chatFollowUpQuestions(question);
  if (!questions.length) return;
  const group = document.createElement('div');
  group.className = 'chat-followups';
  const label = document.createElement('p');
  label.className = 'chat-followups-label';
  label.textContent = 'Pertanyaan lanjutan';
  const suggestions = document.createElement('div');
  suggestions.className = 'chat-suggestions';
  questions.forEach(questionText => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-suggestion quick-q';
    button.textContent = questionText;
    suggestions.appendChild(button);
  });
  group.append(label, suggestions);
  bubble.appendChild(group);
}

function addChatMessage(text, isUser, sourceQuestion){
  const win = document.getElementById('chatWindow');
  const wrap = document.createElement('div');
  wrap.className = 'flex gap-3' + (isUser ? ' justify-end' : '');
  const avatar = isUser
    ? `<div class="w-9 h-9 rounded-full grid place-items-center shrink-0" style="background:var(--gold);color:#143023;font-weight:800">${ICON('user')}</div>`
    : `<div class="w-9 h-9 rounded-full grid place-items-center shrink-0 dark-glass"><span class="ar-display text-yellow-300 text-sm">ن</span></div>`;
  wrap.innerHTML = `
    ${isUser ? '' : avatar}
    <div class="chat-bubble ${isUser ? 'chat-user' : 'chat-bot'} slide-up">${text}</div>
    ${isUser ? avatar : ''}`;
  if (!isUser){
    const bubble = wrap.querySelector('.chat-bubble');
    addChatCopyAction(bubble);
    addChatFollowUps(bubble, sourceQuestion);
  }
  win.appendChild(wrap);
  win.scrollTop = win.scrollHeight;
}

function addStreamingChatMessage(){
  const win = document.getElementById('chatWindow');
  const wrap = document.createElement('div');
  wrap.className = 'flex gap-3';
  const avatar = document.createElement('div');
  avatar.className = 'w-9 h-9 rounded-full grid place-items-center shrink-0 dark-glass';
  avatar.innerHTML = '<span class="ar-display text-yellow-300 text-sm">ن</span>';
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble chat-bot slide-up';
  wrap.append(avatar, bubble);
  win.appendChild(wrap);
  win.scrollTop = win.scrollHeight;
  return bubble;
}

let lastUserQuestion = '';
let lastChatTopicQuestion = '';
const chatTurns = [];
let chatGeneration = 0;

function plainChatText(value){
  const container = document.createElement('div');
  container.innerHTML = String(value || '');
  container.querySelectorAll('.chat-message-actions, .chat-followups, script, style').forEach(node => node.remove());
  return (container.innerText || container.textContent || '').trim();
}

function recentChatHistory(){
  return chatTurns.filter(turn => turn.answer).slice(-6).flatMap(turn => [
    {role:'user', content:turn.question.slice(0, 1800)},
    {role:'assistant', content:turn.answer.slice(0, 1800)}
  ]);
}

// Ubah kesalahan teknis menjadi pesan formal. Pesan untuk pengguna tidak pernah
// menyebut penyedia AI, nama model, kode galat, atau rincian teknis lain.
const CHAT_BUSY_TEXT = 'Mohon maaf, Ustadz AI sedang melayani banyak pertanyaan sehingga belum dapat menjawab saat ini. Silakan coba kembali beberapa saat lagi.';
function chatErrorText(error){
  if (error && error.userFacing && error.message) return String(error.message);
  const message = error && error.message ? String(error.message) : '';
  if (error instanceof SyntaxError || /json/i.test(message)) return CHAT_BUSY_TEXT;
  if (navigator.onLine === false) return 'Mohon maaf, perangkat Anda sedang tidak terhubung ke internet. Silakan periksa koneksi, lalu coba kembali.';
  return CHAT_BUSY_TEXT;
}

function sendChat(){
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  const requestGeneration = chatGeneration;
  const previousQuestion = lastUserQuestion;
  const backendHistory = recentChatHistory();
  const currentTurn = {question:text, answer:''};
  chatTurns.push(currentTurn);
  const isContextualFollowUp = isContextualChatFollowUp(text);
  const contextualQuestion = isContextualFollowUp && lastChatTopicQuestion
    ? `${text} ${lastChatTopicQuestion}`
    : text;
  if (!isContextualFollowUp && !isLowValueSuggestionContext(text)) lastChatTopicQuestion = followUpTopic(text);
  lastUserQuestion = text;
  addChatMessage(esc(text), true);
  input.value = '';
  input.style.height = '';

  // Typing indicator
  const win = document.getElementById('chatWindow');
  const typing = document.createElement('div');
  typing.className = 'flex gap-3 typing-indicator';
  typing.innerHTML = `<div class="w-9 h-9 rounded-full grid place-items-center shrink-0 dark-glass"><span class="ar-display text-yellow-300 text-sm">ن</span></div><div class="chat-bubble chat-bot"><span class="animate-pulse">● ● ●</span></div>`;
  typing.setAttribute('role', 'status');
  typing.setAttribute('aria-label', 'Ustadz AI sedang menyiapkan jawaban');
  const typingBubble = typing.querySelector('.chat-bubble');
  typingBubble.textContent = 'Ustadz AI sedang menyiapkan jawaban';
  const typingDots = document.createElement('span');
  typingDots.className = 'chat-typing-dots';
  typingDots.setAttribute('aria-hidden', 'true');
  typingBubble.appendChild(typingDots);
  win.appendChild(typing);
  win.scrollTop = win.scrollHeight;

  (async () => {
    const previous = canonicalQuestion(previousQuestion);
    const current = canonicalQuestion(text);
    const isPesantrenFollowUp = /maksud saya pesantrennya|pesantrennya/.test(current)
      && /darut tauhid|daarut tauhiid/.test(previous);
    const localAnswer = solveBasicArithmetic(text) || findBotAnswer(isPesantrenFollowUp ? previousQuestion : contextualQuestion);
    if (localAnswer){
      typing.remove();
      currentTurn.answer = plainChatText(localAnswer);
      addChatMessage(localAnswer, false, contextualQuestion);
    } else {
      let answerBubble = null;
      let streamedAnswer = '';
      try {
        const completeAnswer = await askChatBackend(chapterBackendMessage(contextualQuestion), chunk => {
          if (requestGeneration !== chatGeneration) return;
          if (!answerBubble){
            typing.remove();
            answerBubble = addStreamingChatMessage();
          }
          streamedAnswer += chunk;
          answerBubble.textContent = streamedAnswer;
          document.getElementById('chatWindow').scrollTop = document.getElementById('chatWindow').scrollHeight;
        }, backendHistory, groundingChapterIds(contextualQuestion));
        currentTurn.answer = completeAnswer.trim();
        if (requestGeneration === chatGeneration && answerBubble) renderChatAnswer(answerBubble, completeAnswer, contextualQuestion);
        else if (requestGeneration === chatGeneration) addChatMessage(esc(completeAnswer), false, contextualQuestion);
      } catch (error) {
        if (requestGeneration !== chatGeneration) return;
        typing.remove();
        console.error('Chat backend error:', error);
        const reason = chatErrorText(error);
        if (answerBubble){
          renderChatAnswer(answerBubble, `${streamedAnswer}\n\n*Mohon maaf, jawaban ini belum selesai. ${reason}*`);
        } else {
          // Tampilkan jawaban lokal yang umum bila ada, agar pengguna tetap mendapat penjelasan.
          const generalAnswer = findBotAnswer(contextualQuestion, true);
          const notice = `<p class="chat-error-note">${esc(reason)}</p>`;
          addChatMessage(generalAnswer ? `${notice}<p class="mt-2"><strong>Sementara itu, berikut ringkasan materi yang berkaitan dengan pertanyaan Anda:</strong></p>${generalAnswer}` : notice, false, generalAnswer ? contextualQuestion : undefined);
        }
      }
    }
    if (requestGeneration !== chatGeneration) return;
    recordActivity();
    progress.xp += 1;
    saveProgress(progress);
    updateSideStats();
  })();
}

const chatInput = document.getElementById('chatInput');
const chatWindow = document.getElementById('chatWindow');
const initialChatWelcome = chatWindow.firstElementChild.cloneNode(true);
document.getElementById('chatSend').addEventListener('click', sendChat);
chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = `${Math.min(chatInput.scrollHeight, 120)}px`;
});
chatInput.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing){
    event.preventDefault();
    sendChat();
  }
});
chatWindow.addEventListener('click', event => {
  const suggestion = event.target.closest('.quick-q');
  if (!suggestion) return;
  chatInput.value = suggestion.textContent.trim();
  chatInput.dispatchEvent(new Event('input', {bubbles:true}));
  sendChat();
});
document.getElementById('chatClear').addEventListener('click', () => {
  chatGeneration++;
  lastUserQuestion = '';
  lastChatTopicQuestion = '';
  chatTurns.length = 0;
  chatWindow.replaceChildren(initialChatWelcome.cloneNode(true));
  chatInput.value = '';
  chatInput.style.height = '';
  chatInput.focus({preventScroll:true});
  chatWindow.scrollTop = 0;
});

// Floating chatbot: keep the conversation available without changing page position.
const chatFab = document.getElementById('chatFab');
const chatbot = document.getElementById('chatbot');
const chatClose = document.getElementById('chatClose');
const chatBackdrop = document.getElementById('chatBackdrop');
let chatScrollY = 0;
let chatReturnFocus = null;
const chatHomeParent = chatbot.parentNode;
const chatHomeNext = chatbot.nextSibling;
function updateChatViewport(){
  if (!chatbot.classList.contains('floating-open') || !window.visualViewport) return;
  chatbot.style.setProperty('--chat-viewport-height', `${window.visualViewport.height}px`);
}
function setChatOpen(open){
  if (open){
    chatReturnFocus = document.activeElement;
    chatScrollY = window.scrollY;
    settingsPanel.classList.remove('open');
    document.body.appendChild(chatbot); // Escape the main content stacking layer so the dialog sits above its backdrop.
  } else if (chatbot.parentNode === document.body){
    chatHomeParent.insertBefore(chatbot, chatHomeNext);
  }
  chatbot.classList.toggle('floating-open', open);
  chatBackdrop.classList.toggle('open', open);
  chatBackdrop.setAttribute('aria-hidden', String(!open));
  chatFab.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('chat-open', open);
  if (open) requestAnimationFrame(updateChatViewport);
  else chatbot.style.removeProperty('--chat-viewport-height');
  const restoreScroll = () => window.scrollTo(0, chatScrollY);
  requestAnimationFrame(restoreScroll);
  setTimeout(restoreScroll, 0);
  if (open) setTimeout(() => document.getElementById('chatInput').focus({ preventScroll:true }), 120);
  else {
    const returnTarget = chatReturnFocus;
    chatReturnFocus = null;
    setTimeout(() => returnTarget?.focus?.({preventScroll:true}), 0);
  }
}
window.visualViewport?.addEventListener('resize', updateChatViewport);
window.visualViewport?.addEventListener('scroll', updateChatViewport);
chatFab.addEventListener('click', () => setChatOpen(!chatbot.classList.contains('floating-open')));
chatBackdrop.addEventListener('click', () => setChatOpen(false));
chatClose.onclick = () => setChatOpen(false);
document.querySelectorAll('a[href="#chatbot"]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  setChatOpen(true);
}));
document.addEventListener('keydown', e => {
  if (!chatbot.classList.contains('floating-open')) return;
  if (e.key === 'Escape'){
    setChatOpen(false);
    return;
  }
  if (e.key !== 'Tab') return;
  const focusable = [...chatbot.querySelectorAll('button:not([disabled]), textarea, [href], [tabindex]:not([tabindex="-1"])')]
    .filter(element => element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && (document.activeElement === first || !chatbot.contains(document.activeElement))){
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (document.activeElement === last || !chatbot.contains(document.activeElement))){
    e.preventDefault();
    first.focus();
  }
});

/* =========================================================
   KEYBOARD SHORTCUTS
   ========================================================= */
document.addEventListener('keydown', (e) => {
  const typing = ['INPUT','TEXTAREA'].includes(e.target.tagName);
  // Quiz shortcuts
  if (!typing && document.getElementById('opts')){
    const key = e.key.toUpperCase();
    const map = { 'A':0, 'B':1, 'C':2, 'D':3 };
    if (key in map){
      const btns = document.querySelectorAll('#opts .opt');
      if (btns[map[key]] && !btns[map[key]].disabled) btns[map[key]].click();
    }
    if (e.key === 'Enter'){
      const nb = document.getElementById('nextBtn');
      if (nb) nb.click();
    }
  }
  // Flashcard flip shortcut
  if (e.key === ' ' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA'){
    const fc = document.getElementById('flashcardContainer');
    if (fc && fc.getBoundingClientRect().top < window.innerHeight && fc.getBoundingClientRect().bottom > 0){
      e.preventDefault();
      fc.click();
    }
  }
  // Flashcard: 1 = ulangi, 2 = sulit, 3 = tandai dikuasai
  if (!typing && !document.getElementById('fcControls').classList.contains('hidden')){
    const r = { '1':'fcAgain', '2':'fcHard', '3':'fcEasy' }[e.key];
    if (r) document.getElementById(r).click();
  }
  // Settings
  if (e.key === 'Escape') settingsPanel.classList.remove('open');
});

/* =========================================================
   INITIAL STATS & WELCOME
   ========================================================= */
updateSideStats();
updateAnalytics();

/* Pasang service worker agar aplikasi bisa dipasang di HP dan dibuka tanpa internet. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => console.info('Service worker tidak aktif:', err.message));
  });
}

console.log('%c🎉 Al-Ajrumiyyah Pro Loaded!', 'color:#c9a227;font-weight:bold;font-size:14px');
console.log('%cFitur: Parser · Game · Flashcard · Analytics · Chatbot · Dark Mode · Quote · Settings', 'color:#2f6e47');
