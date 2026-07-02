/* ── NAV SHADOW ON SCROLL ── */
const nav = document.querySelector('.nav');
if(nav){
  const onScroll = () => nav.classList.toggle('shadow', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
}

/* ── MOBILE DRAWER ── */
const hamburger = document.getElementById('hamburger');
const drawer    = document.getElementById('drawer');
if(hamburger && drawer){
  const closeDrawer = () => {
    drawer.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
  };
  hamburger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => { if(e.key==='Escape') closeDrawer(); });
}

/* ── SCROLL REVEAL ── */
const reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
const srEls = document.querySelectorAll('.sr');
if(reduceMotion){
  srEls.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.13, rootMargin:'0px 0px -30px 0px'});
  srEls.forEach(el => io.observe(el));
}

/* ── SHOP FILTER ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const pCards     = document.querySelectorAll('.pcard[data-cat]');
if(filterBtns.length){
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-cat');
      pCards.forEach(card => {
        card.classList.toggle('hidden', cat !== 'all' && card.getAttribute('data-cat') !== cat);
      });
    });
  });
}

/* ── WHATSAPP ORDER ── */
function waOrder(name, price){
  const msg = encodeURIComponent(
    `Hi Spotlight Scoop! 🌸 I'd like to order:\n\n*${name}* — ${price}\n\nPlease share availability and delivery details. Thank you!`
  );
  window.open(`https://wa.me/923195140473?text=${msg}`, '_blank');
}