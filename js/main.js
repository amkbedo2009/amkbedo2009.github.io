/* ===== مشاريعك: املأ البيانات هنا =====
   مثال:
   { title:{ar:'اسم المشروع', en:'Project name'},
     desc:{ar:'وصف قصير', en:'Short description'},
     image:'assets/project1.jpg', link:'https://github.com/...' }
   سيب القيم '' عشان الكارت يفضل فاضي. */
const projects = [
  { title:{ar:'',en:''}, desc:{ar:'',en:''}, image:'', link:'' },
  { title:{ar:'',en:''}, desc:{ar:'',en:''}, image:'', link:'' },
  { title:{ar:'',en:''}, desc:{ar:'',en:''}, image:'', link:'' }
];

const en = {
  home:'Home', about:'About', skills:'Skills', work:'My Work', contact:'Contact Me',
  name:'Abdelrahman Mahmoud', seeWork:'View My Work', photo:'Your photo here',
  bio:"I'm Abdelrahman Mahmoud, also known as BeDo. I'm a programmer and developer studying at the Faculty of Computers and Information, interested in cybersecurity and AI, and I also edit videos.",
  r1:'Programmer & Developer', r2:'Software Developer', r3:'Video Editor', r4:'Cybersecurity',
  r5:'Artificial Intelligence (AI)', r6:'Computers & Information Student', edu:'Education',
  d1:'Writing code and turning ideas into working solutions.', d2:'Designing and building software and apps.',
  d3:'Editing video into engaging content.', d4:'Focused on protecting systems and data.',
  d5:'Exploring and applying AI technologies.'
};
const ui = {
  ar:{ empty:'مشروع قريبًا', hint:'المكان ده لسه فاضي', open:'افتح المشروع' },
  en:{ empty:'Project coming soon', hint:'This slot is still empty', open:'Open project' }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
/* العربي مكتوب في الـ HTML، فبنحفظه من هناك */
const ar = {};
$$('[data-i18n]').forEach(el => ar[el.dataset.i18n] = el.textContent);

let lang = 'ar';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch (e) {}

function renderProjects() {
  const box = $('#projects');
  box.textContent = '';
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  projects.forEach(p => {
    const card = make('article', 'card');
    const shot = make('div', 'shot');
    const empty = make('div', 'empty');
    empty.append(make('i', 'fa-regular fa-folder-open'));
    shot.append(empty);
    if (p.image) {
      const img = make('img');
      img.src = p.image; img.alt = p.title[lang]; img.loading = 'lazy';
      img.onerror = () => img.remove();
      shot.append(img);
    }
    card.append(shot, make('h4', '', p.title[lang] || ui[lang].empty), make('p', '', p.desc[lang] || ui[lang].hint));
    if (p.link) {
      const a = make('a', 'link', ui[lang].open);
      a.href = p.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
      card.append(a);
    }
    box.append(card);
  });
}

/* تأثير الكتابة */
let timer;
function type() {
  clearTimeout(timer);
  const dict = lang === 'ar' ? ar : en;
  const words = ['r1','r2','r3','r4','r5'].map(k => dict[k]);
  const out = $('#typed');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  (function tick() {
    const word = words[w];
    i += del ? -1 : 1;
    out.textContent = word.slice(0, i);
    let wait = del ? 35 : 70;
    if (!del && i === word.length) { del = true; wait = 1400; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 250; }
    timer = setTimeout(tick, wait);
  })();
}

function apply() {
  const dict = lang === 'ar' ? ar : en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => el.textContent = dict[el.dataset.i18n]);
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع';
  renderProjects();
  type();
}

$('#lang').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  apply();
};

const menu = $('#menu'), burger = $('#burger');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.closest('a')) setMenu(false); };

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  }), { threshold: .08 });
  $$('.reveal').forEach(s => reveal.observe(s));
  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) $$('#menu a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));
} else $$('.reveal').forEach(s => s.classList.add('show'));

$('#year').textContent = new Date().getFullYear();
apply();

/* ===== الدخلة: زرار Skip ===== */
$('#skip').onclick = () => document.documentElement.classList.add('skipped');
addEventListener('keydown', e => { if (e.key === 'Escape') $('#skip').click(); });
/* لو المستخدم فتح رابط قسم معين (#contact) متعرضش الدخلة */
if (location.hash && location.hash !== '#home') $('#skip').click();

/* ===== Parallax بالماوس أو الصباع ===== */
const hero = $('.hero');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', e => {
    hero.style.setProperty('--x', (e.clientX / innerWidth - .5) * 2);
    hero.style.setProperty('--y', (e.clientY / hero.offsetHeight - .5) * 2);
  }, { passive: true });
}
