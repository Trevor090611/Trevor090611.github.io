// The menu and footer for every page live here. Edit once, all pages change.
const MENU = [
  ['About Us', '/about-us/', [['Letter from Founder', '/about-us/letter-from-founder/'], ['Achievments', '/about-us/achievments/']]],
  ['Meet the Team', '/meet-the-team/'],
  ['Events Schedule', '/events-schedule/'],
  ['Gallery', '/gallery/'],
  ['Contact', '/contact/'],
];
const FOOTER = [
  ['ABOUT US', [['Background & History', '/about-us/'], ['Letter from the Founder', '/about-us/letter-from-founder/'], ['Achievments', '/about-us/achievments/'], ['Events Schedule', '/events-schedule/']]],
  ['MEET THE TEAM', [['Leaders', '/meet-the-team/leaders/'], ['Our Supervisor', '/meet-the-team/our-supervisor/'], ['25 - 26 Roster', '/meet-the-team/25-26-roster/'], ['26 - 27 Roster', '/meet-the-team/26-27-roster/']]],
  ['RESOURCES', [['Gallery', '/gallery/']]],
];

const here = location.pathname === '/' ? '/about-us/' : location.pathname.replace(/\/?$/, '/');
const link = ([text, url]) => `<a href="${url}"${here.startsWith(url) ? ' class="current"' : ''}>${text}</a>`;

const nav = document.createElement('nav');
nav.className = 'top';
nav.innerHTML = `<a class="logo" href="/"><img src="/assets/img/6c42a94cf3.png" alt="Mayday Robotics home"></a>
<button class="menu-toggle" aria-label="Menu">&#9776;</button>
<ul class="menu">${MENU.map(([t, u, sub]) => `<li>${link([t, u])}${sub ? `<ul>${sub.map(s => `<li>${link(s)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`;
document.body.prepend(nav);
nav.querySelector('.menu-toggle').onclick = () => nav.querySelector('.menu').classList.toggle('open');

const footer = document.createElement('footer');
footer.innerHTML = `<div class="wrap">${FOOTER.map(([h, links]) => `<div><h4>${h}</h4>${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>`).join('')}
<div><h4>CONTACT US</h4><p>Elite Preparatory Academy<br>452 Lakeside BLVD,<br>Hopatcong, NJ 07843, United States<br>robotics@eliteprepacademy.org</p></div></div>`;
document.body.append(footer);

// Click a gallery photo to see it full size.
document.querySelectorAll('.gallery img').forEach(img => img.onclick = () => {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `<img src="${img.src}" alt="">`;
  box.onclick = () => box.remove();
  document.body.append(box);
});

// Home page slideshow.
const slides = document.querySelectorAll('.slides img');
let current = 0;
if (slides.length > 1) setInterval(() => {
  slides[current].classList.remove('on');
  current = (current + 1) % slides.length;
  slides[current].classList.add('on');
}, 4000);
if (slides.length) slides[0].classList.add('on');
