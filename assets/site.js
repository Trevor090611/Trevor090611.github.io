// MaxTac Robotics site scripts.
// The menu and footer live here: edit MENU / FOOTER once and every page changes.
const MENU = [
  ['About Us', '/about-us/', [['Letter from Founder', '/about-us/letter-from-founder/'], ['Achievments', '/about-us/achievments/']]],
  ['Meet the Team', '/meet-the-team/', [['Leaders', '/meet-the-team/leaders/'], ['Our Supervisor', '/meet-the-team/our-supervisor/'], ['25 - 26 Roster', '/meet-the-team/25-26-roster/'], ['26 - 27 Roster', '/meet-the-team/26-27-roster/']]],
  ['Events Schedule', '/events-schedule/'],
  ['Gallery', '/gallery/'],
  ['Contact', '/contact/'],
];
const FOOTER = [
  ['About Us', [['Background & History', '/about-us/'], ['Letter from the Founder', '/about-us/letter-from-founder/'], ['Achievments', '/about-us/achievments/'], ['Events Schedule', '/events-schedule/']]],
  ['Meet the Team', [['Leaders', '/meet-the-team/leaders/'], ['Our Supervisor', '/meet-the-team/our-supervisor/'], ['25 - 26 Roster', '/meet-the-team/25-26-roster/'], ['26 - 27 Roster', '/meet-the-team/26-27-roster/']]],
  ['Resources', [['Gallery', '/gallery/'], ['Contact Us', '/contact/']]],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const path = location.pathname.replace(/\/?$/, '/');
const here = path === '/' ? '/about-us/' : path;

/* Header ------------------------------------------------------------- */
const current = u => (u === '/about-us/' ? here === u : here.startsWith(u));
const nav = document.createElement('header');
nav.className = 'nav';
nav.innerHTML = `<a class="nav__logo" href="/"><img src="/assets/img/6c42a94cf3.png" alt="MaxTac Robotics home"></a>
<button class="nav__toggle" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
<ul class="menu">${MENU.map(([t, u, sub]) => `<li><a class="link${current(u) ? ' current' : ''}" href="${u}">${t}</a>${sub ? `<ul class="sub">${sub.map(([st, su]) => `<li><a href="${su}">${st}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`;
document.body.prepend(nav);
const bar = Object.assign(document.createElement('div'), { className: 'progress' });
document.body.prepend(bar);
const toggle = $('.nav__toggle', nav);
toggle.onclick = () => { const o = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
$$('.menu a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); document.body.style.overflow = ''; }));

/* Footer ------------------------------------------------------------- */
const footer = document.createElement('footer');
footer.className = 'footer';
footer.innerHTML = `<div class="container"><div class="footer__grid">
<div><img src="/assets/img/6c42a94cf3.png" alt="MaxTac Robotics"><address>Elite Preparatory Academy<br>452 Lakeside BLVD,<br>Hopatcong, NJ 07843, United States<br><a href="mailto:robotics@eliteprepacademy.org" style="display:inline;padding:0">robotics@eliteprepacademy.org</a></address></div>
${FOOTER.map(([h, ls]) => `<div><h4>${h.toUpperCase()}</h4>${ls.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>`).join('')}
</div><div class="footer__base"><span>© ${new Date().getFullYear()} MaxTac VEX Robotics · Team 50168A</span><span>Elite Preparatory Academy · Hopatcong, NJ</span></div></div>`;
document.body.append(footer);
const toTop = Object.assign(document.createElement('button'), { className: 'to-top', innerHTML: '↑', title: 'Back to top' });
toTop.setAttribute('aria-label', 'Back to top');
toTop.onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
document.body.append(toTop);

/* Scroll effects: progress bar, solid header, parallax ---------------- */
const parallax = $$('.hero__bg, .page-hero__bg');
let lastY = 0, ticking = false;
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav.classList.toggle('solid', y > 40);
  nav.classList.toggle('hide', y > 500 && y > lastY + 4 && !nav.classList.contains('open'));
  if (y < lastY - 4) nav.classList.remove('hide');
  toTop.classList.toggle('show', y > 700);
  if (!calm && y < innerHeight * 1.3) parallax.forEach(p => p.style.translate = `0 ${y * 0.22}px`);
  lastY = y; ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Reveal on scroll + counters ---------------------------------------- */
function countUp(el) {
  const to = +el.dataset.to, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  if (calm) { el.textContent = pre + to + suf; return; }
  const t0 = performance.now(), dur = 4000;
  const step = t => { const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 4); el.textContent = pre + Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-count]', e.target).forEach(countUp);
  if (e.target.matches('[data-count]')) countUp(e.target);
  io.unobserve(e.target);
}), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal], .bar, .timeline').forEach(el => io.observe(el));
$$('.timeline').forEach(t => t.style.setProperty('--n', t.children.length));
// Gallery pictures appear one after another within each row.
$$('.gallery figure').forEach((f, i) => { f.dataset.reveal = ''; f.style.setProperty('--i', i % 3); io.observe(f); });

/* Cards: tilt and spotlight ------------------------------------------ */
if (!calm && matchMedia('(hover: hover)').matches) {
  $$('.card, .tile').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      if (c.classList.contains('tilt')) c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => { if (c.classList.contains('tilt')) c.style.transform = ''; });
  });
}

/* Home hero: slideshow + particle network ---------------------------- */
const slides = $$('.hero__bg img');
if (slides.length) {
  let i = 0; slides[0].classList.add('on');
  if (!calm) setInterval(() => { slides[i].classList.remove('on'); i = (i + 1) % slides.length; slides[i].classList.add('on'); }, 6000);
}
const cv = $('.hero canvas');
if (cv && !calm) {
  const ctx = cv.getContext('2d'); let W, H, pts = [], mouse = { x: -999, y: -999 }, run = true;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.min(70, Math.floor(W / 18)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 })); };
  size(); addEventListener('resize', size);
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  new IntersectionObserver(([e]) => run = e.isIntersecting).observe(cv);
  (function frame() {
    requestAnimationFrame(frame); if (!run) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
      ctx.fillStyle = 'rgba(53,211,225,.8)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
    }
    for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) {
      const d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
      if (d < 130) { ctx.strokeStyle = `rgba(53,211,225,${(1 - d / 130) * .28})`; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); }
    }
  })();
}

/* Event timeline: mark finished and upcoming events ------------------ */
const events = $$('.event');
if (events.length) {
  const now = Date.now(); let nextSet = false;
  events.forEach(ev => {
    const when = new Date($('time', ev).dateTime + 'T23:59:59').getTime(), tag = $('.chip', ev);
    if (when < now) { ev.classList.add('done'); tag.textContent = 'Completed'; tag.className = 'chip chip--teal'; }
    else if (!nextSet) { nextSet = true; ev.classList.add('next'); tag.textContent = 'Up next'; tag.className = 'chip chip--gold'; }
    else tag.textContent = 'Upcoming';
  });
}

/* Gallery lightbox with arrows, keys and swipe ----------------------- */
const figs = $$('.gallery img, .person__photo img');
if (figs.length) {
  let idx = 0, box;
  const show = n => { idx = (n + figs.length) % figs.length; $('img', box).src = figs[idx].src; $('.count', box).textContent = `${idx + 1} / ${figs.length}`; };
  const close = () => { box?.remove(); box = null; document.removeEventListener('keydown', keys); document.body.style.overflow = ''; };
  const keys = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); };
  figs.forEach((img, n) => img.parentElement.addEventListener('click', () => {
    box = document.createElement('div'); box.className = 'lightbox';
    box.innerHTML = '<img alt=""><button class="prev" aria-label="Previous">‹</button><button class="next" aria-label="Next">›</button><button class="close" aria-label="Close">✕</button><span class="count"></span>';
    document.body.append(box); document.body.style.overflow = 'hidden'; show(n); document.addEventListener('keydown', keys);
    $('.prev', box).onclick = e => { e.stopPropagation(); show(idx - 1); };
    $('.next', box).onclick = e => { e.stopPropagation(); show(idx + 1); };
    $('.close', box).onclick = close;
    box.onclick = e => { if (e.target === box) close(); };
    let x0; box.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    box.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }));
}
