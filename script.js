/* ================= ❤ 素材配置区（替换这里就行） ================= */
const DATA = {
  nameA: "小甜",                    // 她的昵称
  nameB: "小宇",                    // 他的昵称
  startDate: "2024-05-20T20:00:00", // 在一起的时间
  sinceText: "2024 年 5 月 20 日",   // 首页展示的日期文字
  photos: [
    // { src: "photos/1.jpg", cap: "第一次约会" },  把照片放进 photos/ 文件夹后按此格式添加
  ],
  photoPlaceholders: [
    { emoji: "🌅", cap: "一起看过的日落" },
    { emoji: "🍜", cap: "吃过的好吃的" },
    { emoji: "🎬", cap: "看过的一场电影" },
    { emoji: "🎡", cap: "逛过的游乐园" },
    { emoji: "🏖️", cap: "一起吹过的海风" },
    { emoji: "📸", cap: "快把照片放进来" },
  ],
  timeline: [
    { date: "2024-05-20", title: "我们在一起啦", desc: "从这一天起，多了一个爱我的人和我爱的人。" },
    { date: "2024-06-01", title: "第一次约会", desc: "紧张又开心的一天，连风都是甜的。" },
    { date: "2025-02-14", title: "第一个情人节", desc: "笨拙的准备，认真的心意。" },
  ],
  letters: [
    "我见过银河，但只爱一颗星。",
    "喜欢你，像风走了八千里，不问归期。",
    "世界很大，可我的眼里只装得下你。",
    "往后的每一天，都请多指教。",
    "你是我平淡日子里的星辰。",
    "想和你从新鲜感走到归属感。",
  ],
  countdowns: [
    { emoji: "❤️", name: "恋爱纪念日", date: "05-20" },
    { emoji: "🎂", name: "她的生日", date: "07-08" },
    { emoji: "🎂", name: "他的生日", date: "01-01" },
  ],
};
/* ================= 以下为逻辑，无需改动 ================= */

// —— 填充名字 ——
document.getElementById('couple-names').innerHTML =
  `${DATA.nameA} <span class="amp">&</span> ${DATA.nameB}`;
document.getElementById('since-date').textContent = DATA.sinceText;
document.getElementById('foot-name').textContent = DATA.nameA;

// —— 恋爱计时器 ——
const start = new Date(DATA.startDate).getTime();
function tick() {
  let diff = Math.max(0, Date.now() - start);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff % 86400000 / 3600000);
  const m = Math.floor(diff % 3600000 / 60000);
  const s = Math.floor(diff % 60000 / 1000);
  tDays.textContent = d.toLocaleString();
  tHours.textContent = h;
  tMins.textContent = m;
  tSecs.textContent = s;
}
const { tDays, tHours, tMins, tSecs } = {
  tDays: document.getElementById('t-days'),
  tHours: document.getElementById('t-hours'),
  tMins: document.getElementById('t-mins'),
  tSecs: document.getElementById('t-secs'),
};
tick(); setInterval(tick, 1000);

// —— 照片墙 ——
const grid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
if (DATA.photos.length) {
  DATA.photos.forEach(p => {
    const div = document.createElement('div');
    div.className = 'ph';
    div.innerHTML = `<img src="${p.src}" alt="" loading="lazy"><span class="ph-cap">${p.cap || ''}</span>`;
    div.onclick = () => { lbImg.src = p.src; lightbox.classList.remove('hidden'); };
    grid.appendChild(div);
  });
} else {
  DATA.photoPlaceholders.forEach(p => {
    const div = document.createElement('div');
    div.className = 'ph';
    div.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,rgba(255,107,157,.12),rgba(120,80,255,.12));cursor:default';
    div.innerHTML = `<span style="font-size:36px">${p.emoji}</span><span class="ph-cap" style="background:none;padding:0">${p.cap}</span>`;
    grid.appendChild(div);
  });
}
lightbox.onclick = () => lightbox.classList.add('hidden');

// —— 时间轴 ——
const tl = document.getElementById('timeline');
DATA.timeline.forEach(e => {
  const div = document.createElement('div');
  div.className = 'tl-item';
  div.innerHTML = `<div class="tl-date">${e.date}</div><div class="tl-title">${e.title}</div><div class="tl-desc">${e.desc}</div>`;
  tl.appendChild(div);
});

// —— 情话翻卡 ——
const lg = document.getElementById('letters-grid');
DATA.letters.forEach((txt, i) => {
  const div = document.createElement('div');
  div.className = 'letter';
  div.innerHTML = `<div class="letter-inner"><div class="face face-front"><span class="num">💌</span><span>第 ${i + 1} 封</span><span style="font-size:11px">点开阅读</span></div><div class="face face-back">${txt}</div></div>`;
  div.onclick = () => div.classList.toggle('open');
  lg.appendChild(div);
});

// —— 纪念日倒数 ——
const cg = document.getElementById('countdown-grid');
function daysUntil(mmdd) {
  const now = new Date();
  const [mm, dd] = mmdd.split('-').map(Number);
  let target = new Date(now.getFullYear(), mm - 1, dd);
  if (target < new Date(now.getFullYear(), now.getMonth(), now.getDate()))
    target = new Date(now.getFullYear() + 1, mm - 1, dd);
  return Math.ceil((target - now) / 86400000);
}
DATA.countdowns.forEach(c => {
  const div = document.createElement('div');
  div.className = 'cd-card';
  div.innerHTML = `<div class="cd-emoji">${c.emoji}</div><div class="cd-name">${c.name}</div><div class="cd-date">每年 ${c.date}</div><div class="cd-days">${daysUntil(c.date)}<small> 天后</small></div>`;
  cg.appendChild(div);
});

// —— 导航高亮 ——
const secs = ['home', 'gallery', 'story', 'letters', 'countdown'];
window.addEventListener('scroll', () => {
  let cur = 'home';
  secs.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 160) cur = id;
  });
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
});

// —— 星空 + 流星 ——
const sky = document.getElementById('sky');
const ctx = sky.getContext('2d');
let W, H, stars = [], meteors = [];
function resize() {
  W = sky.width = innerWidth; H = sky.height = innerHeight;
  stars = Array.from({ length: Math.min(160, W / 5) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.3 + 0.3,
    tw: Math.random() * 0.02 + 0.005,
    o: Math.random(),
  }));
}
resize(); addEventListener('resize', resize);
function spawnMeteor() {
  meteors.push({
    x: Math.random() * W * 0.8 + W * 0.1,
    y: Math.random() * H * 0.25,
    len: Math.random() * 130 + 80,
    sp: Math.random() * 6 + 7,
    life: 1,
  });
  setTimeout(spawnMeteor, Math.random() * 3500 + 1800);
}
setTimeout(spawnMeteor, 1200);
function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const s of stars) {
    s.o += s.tw * (s.o > 1 || s.o < 0.25 ? -1 : 1) * 0;
    s.o = Math.min(1, Math.max(0.2, s.o + (Math.random() - 0.5) * s.tw * 8));
    ctx.globalAlpha = s.o;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
  }
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    const dx = m.sp, dy = m.sp * 0.55;
    const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.len * 0.85, m.y - m.len * 0.53);
    grad.addColorStop(0, `rgba(255,168,197,${m.life})`);
    grad.addColorStop(1, 'rgba(255,168,197,0)');
    ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.len * 0.85, m.y - m.len * 0.53); ctx.stroke();
    m.x += dx; m.y += dy; m.life -= 0.012;
    if (m.life <= 0 || m.x > W + 100 || m.y > H + 100) meteors.splice(i, 1);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
draw();