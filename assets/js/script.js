/* =============================================
   FAROOQ KHALED — Portfolio JS
   Refactored: no duplicates, single listeners
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initCursor();
  initTyping();
  initTimeTyping();
  initParticles();
  initScrollReveal();
  initContentAnimations();
  initMagnetic();
  initRipple();
  initCards();
  initCardFlip();
  initHeroEffects();
  initSectionAnimations();
  initCounters();
  initConversionNudge();
  initCursorRipple();
  initRoiCalculator();
  initHapticFeedback();
  initModeToggle();
  initDashboard();
  initAuditTool();
  initWaBot();
  initXpTabs();
  initSkillsTabs();
  initProjectsList();
  initProcessCanvas();
  initContactBg();
  initSectionBgSystem();
  initMotionGraphics();
});

/* === LOADER === */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    // Start heavy visual effects only after page fully loaded
    initUnifiedScroll();
    initPremiumEffects();
    // Cinematic engine only on capable devices
    if (window.innerWidth >= 768 && navigator.hardwareConcurrency > 2) {
      initCinematicEngine();
      initCinematicScenes();
    }
  }, 1800);
});

/* === BACK TO TOP — handled in unified scroll handler === */
(function () {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

function closeMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('hamburger');
  if (!menu) return;
  menu.classList.remove('open');
  document.body.classList.remove('menu-open');
  if (btn) { btn.classList.remove('active'); btn.innerHTML = '<i class="fas fa-bars"></i>'; btn.setAttribute('aria-expanded', 'false'); }
}

/* === SCROLL PROGRESS & NAVBAR — logic in initUnifiedScroll === */
function initScrollProgress() { /* merged into initUnifiedScroll */ }
function initNavbar()         { /* merged into initUnifiedScroll */ }

/* ── UNIFIED SCROLL HANDLER — single RAF for all scroll effects ── */
function initUnifiedScroll() {
  const bar      = document.getElementById('scroll-progress');
  const nav      = document.getElementById('navbar');
  const backTop  = document.getElementById('back-to-top');
  const sections = [...document.querySelectorAll('section[id]')];
  const links    = [...document.querySelectorAll('.nav-links a')];
  const nudge    = document.getElementById('contact-nudge');
  // hero-light is created dynamically by initHeroEffects() — fetch lazily inside scroll handler
  let heroLight = null;
  // Contact parallax circles — merged here to avoid a separate scroll listener
  const ctCircles = window.innerWidth >= 768 ? [...document.querySelectorAll('.ct-circle')] : [];
  const ctSection = document.getElementById('contact');
  const ctDepths  = [.06,.12,.09,.18,.07];
  // Section parallax circles — merged here too
  const sectionMap = {about:'.sc-a1,.sc-a2,.sc-a3',experience:'.sc-e1,.sc-e2',process:'.sc-p1,.sc-p2',projects:'.sc-pr1,.sc-pr2,.sc-pr3',skills:'.sc-sk1,.sc-sk2',dashboard:'.sc-db1,.sc-db2',courses:'.sc-cr1,.sc-cr2',testimonials:'.sc-t1,.sc-t2,.sc-t3'};
  const sectionDepths = {about:[.07,.13,.18],experience:[.10,.15],process:[.08,.14],projects:[.06,.12,.17],skills:[.09,.14],dashboard:[.08,.13],courses:[.10,.16],testimonials:[.07,.12,.18]};
  const orbPairs = [];
  if (window.innerWidth >= 768) {
    Object.entries(sectionMap).forEach(([id, sel]) => {
      const sec = document.getElementById(id); if (!sec) return;
      [...sec.querySelectorAll(sel)].forEach((c, i) => orbPairs.push({ sec, circle: c, depth: (sectionDepths[id]||[])[i] || .1 }));
    });
  }
  // Cache contact section offsetTop for nudge — avoids getBoundingClientRect in scroll
  let contactTop = ctSection ? ctSection.offsetTop : Infinity;
  window.addEventListener('resize', () => { contactTop = ctSection ? ctSection.offsetTop : Infinity; }, { passive: true });

  const bgMap = { hero:'bg-hero',about:'bg-about',experience:'bg-experience',process:'bg-process',projects:'bg-projects',skills:'bg-skills',dashboard:'bg-dashboard',courses:'bg-courses',testimonials:'bg-testimonials',contact:'bg-contact' };
  const allBg = Object.values(bgMap);
  let curBg = '';
  let last = 0, ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y    = window.scrollY;
      const maxY = document.body.scrollHeight - window.innerHeight;
      const VH   = window.innerHeight;

      // 1. Scroll progress bar
      if (bar) bar.style.width = Math.min(y / maxY * 100, 100) + '%';

      // 2. Navbar hide/show + active link (uses offsetTop — no layout thrash)
      if (nav) {
        nav.classList.toggle('scrolled', y > 60);
        if (y > last + 10 && y > 220) nav.classList.add('hide');
        else if (y < last - 10 || y < 80) nav.classList.remove('hide');
        let cur = '';
        sections.forEach(s => { if (y >= s.offsetTop - 150) cur = s.id; });
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
      }

      // 3. Back to top
      if (backTop) backTop.classList.toggle('show', y > 400);

      // 4. Section bg transitions (uses offsetTop — no layout thrash)
      if (navigator.hardwareConcurrency > 2) {
        let curId = 'hero';
        sections.forEach(s => { if (y >= s.offsetTop - VH * .4) curId = s.id; });
        const cls = bgMap[curId];
        if (cls && cls !== curBg) {
          curBg = cls;
          document.body.classList.remove(...allBg);
          document.body.classList.add(cls);
        }
      }

      // 5. Dynamic glow (desktop only, uses offsetTop)
      if (window.innerWidth >= 768) {
        if (!heroLight) heroLight = document.getElementById('hero-light'); // lazy — created by initHeroEffects
        if (heroLight) {
          const glowMap = { hero:'rgba(232,184,75,.07)',about:'rgba(232,184,75,.08)',experience:'rgba(139,92,246,.09)',projects:'rgba(232,184,75,.07)',skills:'rgba(79,142,247,.09)',courses:'rgba(139,92,246,.08)',testimonials:'rgba(232,184,75,.07)',contact:'rgba(74,222,128,.07)' };
          let gId = 'hero';
          sections.forEach(s => { if (y + VH / 2 >= s.offsetTop) gId = s.id; });
          if (glowMap[gId]) heroLight.style.background = `radial-gradient(circle,${glowMap[gId]} 0%,transparent 70%)`;
        }
      }

      // 6. Conversion nudge — uses cached offsetTop, no getBoundingClientRect
      if (nudge && !nudge._dismissed) {
        const pct = y / maxY;
        if (pct > .4 && !nudge._shown) { nudge._shown = true; nudge.classList.add('show'); }
        if (ctSection) {
          const nearContact = y + VH > contactTop && y + VH * .8 < contactTop + (ctSection.offsetHeight || 600);
          nearContact ? nudge.classList.remove('show') : (nudge._shown && nudge.classList.add('show'));
        }
      }

      // 7. Contact parallax circles — merged from initContactParallax
      if (ctCircles.length && ctSection) {
        const progress = -(y - ctSection.offsetTop) / (ctSection.offsetHeight + VH);
        ctCircles.forEach((c, i) => {
          const d = ctDepths[i] || .1;
          c.style.transform = `translate(${(Math.sin(progress * Math.PI) * 30 * d).toFixed(1)}px,${(progress * VH * d).toFixed(1)}px)`;
        });
      }

      // 8. Section parallax orbs — merged from initAllParallaxCircles
      if (orbPairs.length) {
        orbPairs.forEach(({ sec, circle, depth }) => {
          const progress = -(y - sec.offsetTop) / (sec.offsetHeight + VH);
          circle.style.transform = `translate(${(Math.sin(progress * Math.PI) * 30 * depth).toFixed(1)}px,${(progress * VH * depth).toFixed(1)}px)`;
        });
      }

      last = y;
      ticking = false;
    });
  }, { passive: true });

  // Nudge close
  const nudgeClose = document.getElementById('nudgeClose');
  if (nudgeClose && nudge) {
    nudgeClose.addEventListener('click', () => { nudge._dismissed = true; nudge.classList.remove('show'); });
  }
  if (nudge) setTimeout(() => { if (!nudge._dismissed && !nudge._shown) { nudge._shown = true; nudge.classList.add('show'); } }, 18000);
}

/* === MOBILE MENU === */
function initMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('active', open);
    btn.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
  });
  // Close on backdrop click
  menu.addEventListener('click', e => {
    if (e.target === menu) closeMenu();
  });
}

/* === CURSOR === */
function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || window.innerWidth < 768 || window.matchMedia('(hover: none)').matches) return;
  let mx = 0, my = 0, rx = 0, ry = 0, moving = false;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    if (!moving) { moving = true; animRing(); }
  });
  function animRing() {
    const dx = mx - rx, dy = my - ry;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) { moving = false; return; }
    rx += dx * .12; ry += dy * .12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  const hoverSel = 'a,button,.card,.btn,.btn-contact,.testimonial-card,.stat,.pj-item,.sk-orb';
  document.addEventListener('mouseover', e => {
    if (!e.target.closest(hoverSel)) return;
    dot.style.transform = 'translate(-50%,-50%) scale(2.8)'; dot.style.opacity = '.35';
    ring.style.width = '54px'; ring.style.height = '54px'; ring.style.borderColor = 'rgba(232,184,75,.85)';
  });
  document.addEventListener('mouseout', e => {
    if (!e.target.closest(hoverSel)) return;
    dot.style.transform = ''; dot.style.opacity = '1';
    ring.style.width = '30px'; ring.style.height = '30px'; ring.style.borderColor = 'rgba(232,184,75,.3)';
  });
  document.addEventListener('mousedown', () => { dot.style.transform = 'translate(-50%,-50%) scale(.4)'; });
  document.addEventListener('mouseup',   () => { dot.style.transform = ''; });
}

/* === TYPING EFFECT === */
function initTyping() {
  const el = document.getElementById('heroTyping');
  if (!el) return;
  const words = ['Digital Marketing Specialist','Media Buyer','WordPress Web Designer','Brand Growth Expert','Paid Ads Strategist'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    if (!deleting && ci === word.length + 1) { deleting = true; setTimeout(type, 2200); return; }
    if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
    setTimeout(type, deleting ? 42 : 82);
  }
  setTimeout(type, 2400);
}

/* === TIME PERSONALIZATION === */
function initTimeTyping() {
  const h = new Date().getHours();
  const sub = document.querySelector('.hero-sub');
  if (!sub) return;
  if (h >= 22 || h < 5) sub.textContent = "Still working on your brand growth? Let's talk — I'm here too.";
  else if (h < 12) sub.textContent = "Start your day with a strategy that actually converts. Let's build it together.";
  else if (h < 17) sub.textContent = "I help businesses grow online through high-converting websites and powerful advertising campaigns.";
  else sub.textContent = "Ready to scale your business? Let's make your brand impossible to ignore.";
}

/* === PARTICLES === */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const isMobile = window.innerWidth < 768;
  if (isMobile && navigator.hardwareConcurrency <= 2) { canvas.style.display = 'none'; return; }
  const ctx = canvas.getContext('2d');
  let W, H, pts = [], animId = null;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  const count = isMobile ? 20 : 40;
  class Pt {
    constructor() { this.reset(true); }
    reset(init) { this.x = Math.random()*W; this.y = init ? Math.random()*H : (Math.random()>.5?-5:H+5); this.r = Math.random()*1.2+.3; this.vx = (Math.random()-.5)*.28; this.vy = (Math.random()-.5)*.28; this.a = Math.random()*.3+.06; }
    update() { this.x+=this.vx; this.y+=this.vy; if(this.x<-5||this.x>W+5||this.y<-5||this.y>H+5) this.reset(false); }
    draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=`rgba(232,184,75,${this.a})`; ctx.fill(); }
  }
  for (let i = 0; i < count; i++) pts.push(new Pt());
  const DIST = isMobile ? 0 : 80;
  function loop() {
    if (document.hidden) { animId = requestAnimationFrame(loop); return; }
    ctx.clearRect(0,0,W,H);
    for (let i = 0; i < pts.length; i++) {
      pts[i].update(); pts[i].draw();
      if (!DIST) continue;
      for (let j = i+1; j < pts.length; j++) {
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
        if (d < DIST) { ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(139,92,246,${.06*(1-d/DIST)})`; ctx.lineWidth=.4; ctx.stroke(); }
      }
    }
    animId = requestAnimationFrame(loop);
  }
  // Only run when hero section is visible
  const hero = document.getElementById('hero');
  const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { if (!animId) animId = requestAnimationFrame(loop); }
    else { cancelAnimationFrame(animId); animId = null; }
  }, { threshold: 0.01 });
  if (hero) heroObs.observe(hero);
  else animId = requestAnimationFrame(loop);
}

/* === SCROLL REVEAL === */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('visible'); obs.unobserve(e.target); });
  }, { threshold: .1, rootMargin: '0px 0px -55px 0px' });
  document.querySelectorAll('.anim-fade-up,.anim-fade-left,.anim-fade-right,.anim-scale,.section-title').forEach(el => obs.observe(el));
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    if (!item.classList.contains('anim-fade-left')) { item.classList.add('anim-fade-left'); item.style.transitionDelay = (i*.13)+'s'; }
    obs.observe(item);
  });
  const footer = document.querySelector('footer');
  if (footer) obs.observe(footer);
}

/* === COUNTERS (merged: stat-num + dashboard KPIs + bars) === */
function initCounters() {
  function animateNum(el) {
    const end = parseInt(el.dataset.target), sfx = el.dataset.suffix || '';
    let cur = 0;
    const step = end / (1800 / 16);
    const t = setInterval(() => {
      cur = Math.min(cur + step, end);
      const v = Math.floor(cur);
      el.textContent = v >= 1000000 ? (v/1000000).toFixed(1)+'M'+sfx : v >= 1000 ? (v/1000).toFixed(0)+'K'+sfx : v+sfx;
      if (cur >= end) clearInterval(t);
    }, 16);
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (!e.isIntersecting) return; animateNum(e.target); obs.unobserve(e.target); });
  }, { threshold: .5 });
  document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));

  const dashObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.db-plat-bar').forEach(b => b.classList.add('animated'));
      dashObs.unobserve(e.target);
    });
  }, { threshold: .3 });
  const dash = document.getElementById('dashboard');
  if (dash) dashObs.observe(dash);
}

/* === MAGNETIC + RIPPLE (merged into one loop) === */
function initMagnetic() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.btn,.btn-contact').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${((e.clientX-r.left-r.width/2)*.18).toFixed(1)}px,${((e.clientY-r.top-r.height/2)*.18).toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    btn.addEventListener('blur',       () => { btn.style.transform = ''; });
  });
}

function initRipple() {
  document.querySelectorAll('.btn,.btn-contact').forEach(btn => {
    btn.addEventListener('click', e => {
      const r = btn.getBoundingClientRect(), size = Math.max(r.width,r.height)*2.2;
      const el = document.createElement('span');
      el.className = 'ripple-el';
      el.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
      btn.appendChild(el);
      setTimeout(() => el.remove(), 750);
    });
  });
}
/* === CARDS (tilt + spotlight + visibility) === */
function initCards() {
  const isTouch = window.matchMedia('(hover: none)').matches;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('visible'); obs.unobserve(e.target); });
  }, { threshold: .15 });
  document.querySelectorAll('.card').forEach(card => {
    const spot = document.createElement('div');
    spot.className = 'card-spotlight';
    card.appendChild(spot);
    if (!isTouch) {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
        card.style.transform = `perspective(900px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-8px) scale(1.02)`;
        card.style.transition = 'transform .08s ease';
        card.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
        card.style.setProperty('--my', ((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform .6s cubic-bezier(.25,.8,.25,1),border-color .35s,box-shadow .35s';
      });
    }
    card.addEventListener('focusin',  () => { card.style.borderColor='rgba(232,184,75,.4)'; card.style.boxShadow='0 0 0 2px rgba(232,184,75,.2)'; });
    card.addEventListener('focusout', () => { card.style.borderColor=''; card.style.boxShadow=''; });
    obs.observe(card);
  });
}

/* === CARD FLIP (results overlay) === */
function initCardFlip() {
  document.querySelectorAll('.card[data-results]').forEach(card => {
    const data = JSON.parse(card.dataset.results);
    const btn = document.createElement('button');
    btn.className = 'card-flip-btn';
    btn.innerHTML = '<i class="fas fa-chart-line"></i> See Results';
    card.appendChild(btn);
    const overlay = document.createElement('div');
    overlay.className = 'card-results-overlay';
    overlay.innerHTML = `<button class="overlay-close" aria-label="Close"><i class="fas fa-times"></i></button><div class="overlay-title"><i class="fas fa-trophy"></i> Campaign Results</div><div class="overlay-stats">${data.stats.map(s=>`<div class="overlay-stat"><span class="overlay-stat-num" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span><span class="overlay-stat-label">${s.label}</span></div>`).join('')}</div>`;
    card.appendChild(overlay);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      overlay.classList.add('active');
      overlay.querySelectorAll('.overlay-stat-num[data-target]').forEach(el => {
        const end = parseInt(el.dataset.target), sfx = el.dataset.suffix||'';
        let cur = 0; const step = end/(900/16);
        const t = setInterval(() => { cur=Math.min(cur+step,end); el.textContent=Math.floor(cur)+sfx; if(cur>=end) clearInterval(t); }, 16);
      });
      if (navigator.vibrate) navigator.vibrate(30);
    });
    overlay.querySelector('.overlay-close').addEventListener('click', e => { e.stopPropagation(); overlay.classList.remove('active'); });
    document.addEventListener('click', e => { if (!card.contains(e.target)) overlay.classList.remove('active'); });
  });
}

/* === HERO EFFECTS === */
function initHeroEffects() {
  const hero = document.getElementById('hero');
  const glow = document.querySelector('.hero-glow');
  const layers = document.querySelectorAll('.hero-float-layer');
  if (!hero) return;
  const light = document.createElement('div');
  light.id = 'hero-light';
  light.style.cssText = 'opacity:0;transition:left .1s ease,top .1s ease,opacity .4s ease;';
  hero.appendChild(light);
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    light.style.left = (e.clientX-r.left)+'px'; light.style.top = (e.clientY-r.top)+'px'; light.style.opacity = '1';
    if (glow) { const cx=window.innerWidth/2,cy=window.innerHeight/2; glow.style.transform=`translate(calc(-50% + ${(e.clientX-cx)*.018}px),calc(-50% + ${(e.clientY-cy)*.018}px))`; }
    layers.forEach((l,i) => { const d=(i+1)*.012; l.style.transform=`translate(${(e.clientX-window.innerWidth/2)*d}px,${(e.clientY-window.innerHeight/2)*d}px)`; });
  });
  hero.addEventListener('mouseleave', () => {
    light.style.opacity='0';
    if (glow) glow.style.transform='translate(-50%,-50%)';
    layers.forEach(l => l.style.transform='');
  });
}

/* === SECTION ANIMATIONS === */
function initSectionAnimations() {
  // About text stagger
  const paras = document.querySelectorAll('.about-text p');
  if (paras.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (!e.isIntersecting) return; paras.forEach(p => p.classList.add('visible')); obs.disconnect(); });
    }, { threshold: .2 });
    obs.observe(paras[0].closest('.about-text') || paras[0]);
  }
  // Stats reveal
  const sObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.stat').forEach((s,i) => { s.classList.add('visible'); const n=s.querySelector('.stat-num'); if(n) n.style.animationDelay=(i*.1)+'s'; });
      sObs.unobserve(e.target);
    });
  }, { threshold: .4 });
  document.querySelectorAll('.about-stats').forEach(el => sObs.observe(el));
}

/* === CONVERSION NUDGE — handled in unified scroll handler === */
function initConversionNudge() { /* logic in initUnifiedScroll */ }

/* === CURSOR RIPPLE === */
function initCursorRipple() {
  document.addEventListener('click', e => {
    const r = document.createElement('div');
    r.className = 'cursor-ripple';
    r.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:60px;height:60px;`;
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 850);
  });
}

/* === ROI CALCULATOR === */
function initRoiCalculator() {
  const range = document.getElementById('roiBudgetRange');
  if (!range) return;
  const valEl = document.getElementById('roiBudgetVal');
  const leads = document.getElementById('roiLeads');
  const revenue = document.getElementById('roiRevenue');
  const roas = document.getElementById('roiRoas');
  const ctaBtn = document.querySelector('.roi-cta');
  let pulseShown = false;

  function calc(budget) {
    const cpl = budget < 500 ? 8 : budget < 2000 ? 6 : 4.5;
    const estLeads = Math.round(budget / cpl);
    const estRevenue = Math.round(estLeads * .12 * 150);
    return { estLeads, estRevenue, estRoas: budget > 0 ? (estRevenue / budget).toFixed(1) : 0 };
  }
  function animVal(el, val, pre, suf) {
    if (!el) return;
    const cur = parseInt(el.textContent.replace(/[^0-9]/g,'')) || 0;
    const diff = val - cur; let i = 0;
    const t = setInterval(() => { i++; el.textContent = (pre||'') + Math.round(cur + diff*(i/20)).toLocaleString() + (suf||''); if (i >= 20) clearInterval(t); }, 16);
  }
  function update() {
    const b = parseInt(range.value);
    if (valEl) valEl.textContent = b.toLocaleString();
    const { estLeads, estRevenue, estRoas } = calc(b);
    animVal(leads, estLeads, '', '');
    animVal(revenue, estRevenue, '$', '');
    if (roas) roas.textContent = estRoas + 'x';
    if (ctaBtn) {
      if (parseFloat(estRoas) >= 3 && !pulseShown) {
        pulseShown = true;
        ctaBtn.style.background = 'linear-gradient(135deg,#25d366,#128c7e)';
        ctaBtn.innerHTML = '<i class="fab fa-whatsapp"></i> 🔥 Great ROAS! Let\'s Scale This';
      } else if (parseFloat(estRoas) < 3 && pulseShown) {
        pulseShown = false;
        ctaBtn.style.background = '';
        ctaBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Get My Free Strategy';
      }
    }
  }
  range.addEventListener('input', update);
  update();
}

/* === HAPTIC FEEDBACK === */
function initHapticFeedback() {
  if (!navigator.vibrate) return;
  document.querySelectorAll('.btn-contact,.btn-primary').forEach(btn => btn.addEventListener('click', () => navigator.vibrate(40)));
  const ham = document.getElementById('hamburger');
  if (ham) ham.addEventListener('click', () => navigator.vibrate(25));
}

/* === MODE TOGGLE === */
function initModeToggle() {
  const toggle = document.getElementById('modeToggle');
  if (!toggle) return;
  let isMarketer = (localStorage.getItem('fk-mode') || 'marketer') === 'marketer';
  function apply() {
    document.body.classList.toggle('dev-mode', !isMarketer);
    document.body.classList.toggle('marketer-mode', isMarketer);
    try { localStorage.setItem('fk-mode', isMarketer ? 'marketer' : 'dev'); } catch(_) {}
  }
  apply();
  toggle.addEventListener('click', () => { isMarketer = !isMarketer; apply(); if (navigator.vibrate) navigator.vibrate(30); });
  toggle.setAttribute('role','switch'); toggle.setAttribute('tabindex','0');
  toggle.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); toggle.click(); } });
}

/* === AUDIT TOOL (complete) === */
function initAuditTool() {
  const btn = document.getElementById('auditBtn');
  if (!btn) return;
  const tip = document.createElement('div');
  tip.className = 'audit-tooltip'; tip.setAttribute('role','tooltip');
  tip.innerHTML = '<div class="audit-tooltip-icon"><i class="fas fa-search"></i> Audit Note</div><div class="audit-tooltip-text"></div>';
  document.body.appendChild(tip);
  let active = false;
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (localStorage.getItem('fk-audit') === 'on') { active=true; btn.classList.add('active'); document.body.classList.add('audit-mode'); btn.innerHTML='<i class="fas fa-times"></i> <span>Exit Audit</span>'; }
  function toggle2() {
    active = !active;
    btn.classList.toggle('active', active);
    document.body.classList.toggle('audit-mode', active);
    btn.innerHTML = active ? '<i class="fas fa-times"></i> <span>Exit Audit</span>' : '<i class="fas fa-search"></i> <span>Audit</span>';
    if (!active) tip.classList.remove('show');
    try { localStorage.setItem('fk-audit', active?'on':'off'); } catch(_) {}
  }
  btn.addEventListener('click', toggle2);
  btn.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); toggle2(); } });
  function pos(x,y) {
    const tw=tip.offsetWidth||280, th=tip.offsetHeight||80;
    tip.style.left=(x+16+tw>window.innerWidth?x-tw-16:x+16)+'px';
    tip.style.top=(y+16+th>window.innerHeight?y-th-16:y+16)+'px';
  }
  function showTip(target) {
    if (!target) { tip.classList.remove('show'); return; }
    tip.querySelector('.audit-tooltip-text').textContent = target.dataset.audit;
    tip.classList.add('show');
  }
  document.addEventListener('mouseover', e => { if (!active||isTouch) return; showTip(e.target.closest('[data-audit]')); });
  document.addEventListener('mousemove', e => { if (!active||isTouch) return; pos(e.clientX,e.clientY); });
  document.addEventListener('mouseout',  e => { if (!active||isTouch) return; if (!e.target.closest('[data-audit]')) tip.classList.remove('show'); });
  document.addEventListener('focusin',   e => { if (!active) return; const t=e.target.closest('[data-audit]'); if (!t) { tip.classList.remove('show'); return; } const r=t.getBoundingClientRect(); showTip(t); pos(r.left,r.bottom+window.scrollY); });
  document.addEventListener('focusout',  () => { if (active) tip.classList.remove('show'); });
  if (isTouch) document.addEventListener('click', e => { if (!active) return; const t=e.target.closest('[data-audit]'); if (!t) { tip.classList.remove('show'); return; } const r=t.getBoundingClientRect(); showTip(t); pos(r.left,r.bottom); setTimeout(()=>tip.classList.remove('show'),3000); });
}

/* === WHATSAPP BOT === */
function initWaBot() {
  const toggle  = document.getElementById('waBotToggle');
  const bubble  = document.getElementById('waBotBubble');
  const closeBtn = document.getElementById('waBotClose');
  const sendBtn = document.getElementById('waBotSend');
  const input   = document.getElementById('waBotInput');
  if (!toggle || !bubble) return;
  const phone = '201066457434';
  toggle.addEventListener('click', () => {
    bubble.classList.toggle('open');
    const badge = toggle.querySelector('.wa-bot-badge');
    if (badge) badge.style.display = 'none';
    if (navigator.vibrate) navigator.vibrate(30);
    if (bubble.classList.contains('open') && input) setTimeout(() => input.focus(), 350);
  });
  closeBtn?.addEventListener('click', () => bubble.classList.remove('open'));
  function send() {
    const business = input?.value.trim() || 'my business';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(`Hi Farooq! I'd like to discuss a digital marketing strategy for ${business}. Can we talk?`)}`, '_blank', 'noopener,noreferrer');
    if (navigator.vibrate) navigator.vibrate([30,20,30]);
  }
  sendBtn?.addEventListener('click', send);
  input?.addEventListener('keydown', e => { if (e.key==='Enter') send(); });
  document.addEventListener('click', e => { if (!bubble.contains(e.target) && e.target !== toggle) bubble.classList.remove('open'); });
}
/* === XP TABS === */
function initXpTabs() {
  const navItems = document.querySelectorAll('.xp-nav-item');
  const details  = document.querySelectorAll('.xp-detail');
  const barFill  = document.querySelector('.xp-nav-bar-fill');
  if (!navItems.length) return;
  function activate(idx) {
    navItems.forEach((n,i) => n.classList.toggle('active', i===idx));
    details.forEach((d,i) => {
      if (i === idx) { d.classList.add('active'); }
      else { d.classList.remove('active'); }
    });
    if (barFill) barFill.style.transform = `translateY(${idx*100}%)`;
  }
  navItems.forEach((item,i) => item.addEventListener('click', () => activate(i)));
}

/* === SKILLS TABS === */
function initSkillsTabs() {
  const tabs   = document.querySelectorAll('.sk-tab');
  const panels = document.querySelectorAll('.sk-panel');
  if (!tabs.length) return;
  const isTouch = window.matchMedia('(hover: none)').matches;
  function activateTab(idx) {
    tabs.forEach((t,i) => t.classList.toggle('active', i===idx));
    panels.forEach((p,i) => {
      if (i === idx) {
        p.classList.add('active');
        p.querySelectorAll('.sk-orb').forEach(orb => { orb.style.animation='none'; orb.offsetHeight; orb.style.animation=''; });
      } else { p.classList.remove('active'); }
    });
  }
  tabs.forEach((tab,i) => tab.addEventListener('click', () => activateTab(i)));
  if (!isTouch) {
    document.querySelectorAll('.sk-orb').forEach(orb => {
      orb.addEventListener('mousemove', e => {
        const r=orb.getBoundingClientRect();
        orb.style.transform=`translateY(-10px) rotateX(${-((e.clientY-r.top-r.height/2)/(r.height/2))*10}deg) rotateY(${((e.clientX-r.left-r.width/2)/(r.width/2))*10}deg) scale(1.04)`;
      });
      orb.addEventListener('mouseleave', () => { orb.style.transform=''; });
    });
  }
}

/* === PROJECTS LIST === */
function initProjectsList() {
  const items = document.querySelectorAll('.pj-item');
  if (!items.length) return;
  items.forEach(item => {
    const c = item.dataset.color;
    if (c) item.style.setProperty('--color', c);
    const row    = item.querySelector('.pj-row');
    const toggle = item.querySelector('.pj-toggle');
    function toggleItem() {
      const isOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      item.classList.toggle('open', !isOpen);
    }
    if (row)    row.addEventListener('click', toggleItem);
    if (toggle) toggle.addEventListener('click', e => { e.stopPropagation(); toggleItem(); });
  });
}

/* === PROCESS CANVAS === */
function initProcessCanvas() {
  if (window.innerWidth < 768) return;
  const canvas = document.getElementById('processCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const COLORS = ['232,184,75','79,142,247','139,92,246','74,222,128'];
  let W, H, particles = [], animId;
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  function mkParticle() {
    const c = COLORS[Math.floor(Math.random()*COLORS.length)];
    return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.8+.4, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, alpha:Math.random()*.5+.1, color:c, pulse:Math.random()*Math.PI*2, pulseSpeed:Math.random()*.02+.008 };
  }
  // Reduce particle count based on device capability
  const particleCount = navigator.hardwareConcurrency > 4 ? 60 : 35;
  for (let i=0;i<particleCount;i++) particles.push(mkParticle());
  // Reduce connection distance on lower-end devices
  const connDist = navigator.hardwareConcurrency > 4 ? 120 : 80;
  function draw() {
    ctx.clearRect(0,0,W,H);
    for (let i=0;i<particles.length;i++) {
      for (let j=i+1;j<particles.length;j++) {
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y, dist=Math.sqrt(dx*dx+dy*dy);
        if (dist<connDist) { ctx.beginPath(); ctx.strokeStyle=`rgba(${particles[i].color},${(1-dist/connDist)*.12})`; ctx.lineWidth=.5; ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke(); }
      }
    }
    particles.forEach(p => {
      p.pulse+=p.pulseSpeed;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.color},${p.alpha*(.7+.3*Math.sin(p.pulse))})`; ctx.fill();
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1; if(p.y<0||p.y>H) p.vy*=-1;
    });
    animId = requestAnimationFrame(draw);
  }
  const section = document.getElementById('process');
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { if (!animId) draw(); }
    else { cancelAnimationFrame(animId); animId = null; }
  }, { threshold: .05 });
  if (section) obs.observe(section);
}

/* === CONTACT BG === */
function initContactBg() {
  initContactMesh();
  initContactParallax();
}
function initContactMesh() {
  if (window.innerWidth < 768) return;
  const canvas = document.getElementById('contactMeshCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const orbs = [
    {x:.15,y:.2,r:.55,color:'232,184,75',speed:.00008,angle:0,amp:.12},
    {x:.75,y:.65,r:.50,color:'139,92,246',speed:.00006,angle:2.1,amp:.10},
    {x:.45,y:.8,r:.40,color:'79,142,247',speed:.00007,angle:4.2,amp:.08},
    {x:.85,y:.15,r:.35,color:'232,184,75',speed:.00005,angle:1.0,amp:.09},
    {x:.2,y:.75,r:.30,color:'139,92,246',speed:.00009,angle:3.5,amp:.07}
  ];
  let W, H, animId;
  function resize() { W=canvas.width=canvas.offsetWidth; H=canvas.height=canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  function drawOrb(ox,oy,radius,color,alpha) {
    const g=ctx.createRadialGradient(ox,oy,0,ox,oy,radius);
    g.addColorStop(0,`rgba(${color},${alpha})`); g.addColorStop(.5,`rgba(${color},${alpha*.4})`); g.addColorStop(1,`rgba(${color},0)`);
    ctx.beginPath(); ctx.arc(ox,oy,radius,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
  }
  function draw(ts) {
    const t=ts*.001; ctx.clearRect(0,0,W,H); ctx.globalAlpha=.85;
    orbs.forEach(o => {
      const px=(o.x+Math.cos(t*o.speed*1000+o.angle)*o.amp)*W;
      const py=(o.y+Math.sin(t*o.speed*1000+o.angle*1.3)*o.amp)*H;
      const r=o.r*Math.min(W,H);
      drawOrb(px,py,r,o.color,.14); drawOrb(px,H-py,r*.55,o.color,.045);
    });
    ctx.globalAlpha=1; animId=requestAnimationFrame(draw);
  }
  const section=document.getElementById('contact');
  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting){if(!animId) requestAnimationFrame(draw);}
    else{cancelAnimationFrame(animId);animId=null;}
  },{threshold:.05});
  if(section) obs.observe(section);
}
function initContactParallax() {
  // Merged into initUnifiedScroll — no separate scroll listener needed
}

/* === SECTION BG SYSTEM (mesh canvases only — parallax merged into initUnifiedScroll) === */
function initSectionBgSystem() {
  initAllMeshCanvases();
}
function initAllMeshCanvases() {
  // Skip entirely on mobile or low-end devices
  if (window.innerWidth < 768 || navigator.hardwareConcurrency <= 2) return;
  document.querySelectorAll('.sec-mesh-canvas').forEach(canvas => {
    const section=canvas.closest('section');
    if(!section) return;
    const ctx=canvas.getContext('2d');
    const rawCols=(canvas.dataset.colors||'232,184,75|139,92,246|79,142,247').split('|');
    const opacity=parseFloat(canvas.dataset.opacity||'.55');
    let W,H,animId;
    function resize(){W=canvas.width=canvas.offsetWidth||section.offsetWidth;H=canvas.height=canvas.offsetHeight||section.offsetHeight;}
    resize(); window.addEventListener('resize',resize,{passive:true});
    const orbs=rawCols.flatMap((c,i)=>[
      {color:c,x:.1+i*.3,y:.15+i*.2,r:.5,speed:.00006+i*.00001,angle:i*2.1,amp:.1},
      {color:c,x:.8-i*.25,y:.7-i*.15,r:.38,speed:.00008+i*.000008,angle:i*1.4+1,amp:.08}
    ]);
    function drawOrb(ox,oy,radius,color,alpha){const g=ctx.createRadialGradient(ox,oy,0,ox,oy,radius);g.addColorStop(0,`rgba(${color},${alpha})`);g.addColorStop(.55,`rgba(${color},${alpha*.35})`);g.addColorStop(1,`rgba(${color},0)`);ctx.beginPath();ctx.arc(ox,oy,radius,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();}
    function draw(ts){const t=ts*.001;ctx.clearRect(0,0,W,H);ctx.globalAlpha=opacity;orbs.forEach(o=>{const px=(o.x+Math.cos(t*o.speed*1000+o.angle)*o.amp)*W;const py=(o.y+Math.sin(t*o.speed*1000+o.angle*1.3)*o.amp)*H;const r=o.r*Math.min(W,H);drawOrb(px,py,r,o.color,.14);drawOrb(px,H-py,r*.55,o.color,.045);});ctx.globalAlpha=1;animId=requestAnimationFrame(draw);}
    const obs=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){if(!animId) requestAnimationFrame(draw);}else{cancelAnimationFrame(animId);animId=null;}},{threshold:.04});
    obs.observe(section);
  });
}
/* === CONTENT ANIMATIONS (IntersectionObserver for ca-visible) === */
function initContentAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('ca-visible'); obs.unobserve(e.target); });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  ['.xp-nav-item','.process-3d-card','.pj-item','.db-kpi','.db-platforms-col','.db-chart-col','.db-tiktok-banner','.cr-node','.cr-connector','.testimonial-card','.contact-left-col','.contact-right-col','.btn-contact','.form-group','.form-submit','.trust-bar'].forEach(sel => {
    document.querySelectorAll(sel).forEach(el => obs.observe(el));
  });

  function observeOrbs() { document.querySelectorAll('.sk-panel.active .sk-orb').forEach(orb => { if (!orb.classList.contains('ca-visible')) obs.observe(orb); }); }
  observeOrbs();
  document.querySelectorAll('.sk-tab').forEach(tab => tab.addEventListener('click', () => setTimeout(observeOrbs, 50)));
  document.querySelectorAll('.pj-item').forEach((item, i) => item.style.transitionDelay = (i * .06) + 's');
  document.querySelectorAll('.testimonial-card').forEach((card, i) => card.style.transitionDelay = (i * .1) + 's');
}

/* === MOTION GRAPHICS (cursor trail only — ripple/magnetic handled by initRipple/initMagnetic) === */
function initMotionGraphics() {
  if (window.matchMedia('(hover: none)').matches) return;
  const wrap=document.getElementById('cursorTrail');
  if(!wrap) return;
  const dots=[...wrap.querySelectorAll('span')];
  const trail=dots.map(()=>({x:0,y:0}));
  let mouse={x:0,y:0};
  let rafId = null;
  window.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;},{passive:true});
  function animTrail(){
    let x=mouse.x,y=mouse.y;
    trail.forEach((pos,i)=>{
      const ease=.35-i*.03; pos.x+=(x-pos.x)*ease; pos.y+=(y-pos.y)*ease;
      dots[i].style.left=pos.x+'px'; dots[i].style.top=pos.y+'px';
      dots[i].style.opacity=(1-i/dots.length)*.5+'';
      dots[i].style.transform=`translate(-50%,-50%) scale(${1-i*.1})`;
      x=pos.x; y=pos.y;
    });
    rafId = requestAnimationFrame(animTrail);
  }
  animTrail();
  // Pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!rafId) animTrail();
  });
}

/* === DASHBOARD (Chart.js) === */
function initDashboard() {
  const section = document.getElementById('dashboard');
  if (!section) return;
  let chartLoaded = false;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      if (chartLoaded) return;
      chartLoaded = true;
      // Lazy-load Chart.js only when dashboard is visible
      if (typeof Chart !== 'undefined') {
        buildCharts();
      } else {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
        script.onload = buildCharts;
        document.head.appendChild(script);
      }
    });
  }, { threshold: .15 });
  obs.observe(section);

  function buildCharts() {
    Chart.defaults.color = '#64748b';
    Chart.defaults.font.family = "'Poppins',sans-serif";

    const lineCtx = document.getElementById('campaignChart');
    if (lineCtx && !lineCtx._built) {
      lineCtx._built = true;
      new Chart(lineCtx, {
        type: 'line',
        data: {
          labels: ["Mar'23","Jun'23","Sep'23","Dec'23","Mar'24","Jun'24","Sep'24","Dec'24","Mar'25","Jun'25","Sep'25","Apr'26"],
          datasets: [
            { label:'Impressions (K)', data:[31,85,142,98,380,145,267,114,35,2,6,108], borderColor:'#e8b84b', backgroundColor:'rgba(232,184,75,.08)', borderWidth:2.5, pointBackgroundColor:'#e8b84b', pointRadius:4, tension:.4, fill:true },
            { label:'Link Clicks', data:[682,1246,1246,569,1496,919,694,1576,323,3,30,489], borderColor:'#4f8ef7', backgroundColor:'rgba(79,142,247,.06)', borderWidth:2, pointBackgroundColor:'#4f8ef7', pointRadius:3, tension:.4, fill:true }
          ]
        },
        options: {
          responsive: true,
          animation: { duration: 1800, easing: 'easeInOutQuart' },
          plugins: {
            legend: { labels: { color:'#94a3b8', font:{size:11}, boxWidth:12 } },
            tooltip: { backgroundColor:'rgba(3,3,13,.95)', borderColor:'rgba(232,184,75,.2)', borderWidth:1, titleColor:'#e8b84b', bodyColor:'#94a3b8', padding:10 }
          },
          scales: {
            x: { grid:{color:'rgba(255,255,255,.04)'}, ticks:{color:'#64748b',font:{size:10}} },
            y: { grid:{color:'rgba(255,255,255,.04)'}, ticks:{color:'#64748b',font:{size:10}} }
          }
        }
      });
    }

    const donutCtx = document.getElementById('platformChart');
    if (donutCtx && !donutCtx._built) {
      // platformChart canvas not present in current HTML layout — skip silently
    }
  }
}

/* === PREMIUM VISUAL EFFECTS === */
function initPremiumEffects() {

  // Card shine — cache elements once, update --shine-x/y on mousemove
  if (!window.matchMedia('(hover: none)').matches) {
    // Cache once — avoids querySelectorAll on every mousemove
    const shineEls = [...document.querySelectorAll('.card, .process-3d-card, .db-kpi, .xp-layout, .sk-orb')];
    document.addEventListener('mousemove', e => {
      shineEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left - 100 || e.clientX > r.right + 100 ||
            e.clientY < r.top  - 100 || e.clientY > r.bottom + 100) return;
        el.style.setProperty('--shine-x', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
        el.style.setProperty('--shine-y', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
      });
    }, { passive: true });
  }

  // Section reveal class via IntersectionObserver (no scroll listener)
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      e.target.classList.toggle('vfx-in-view', e.isIntersecting);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('section[id]').forEach(s => revealObs.observe(s));
}

/* =============================================
   CINEMATIC MOTION ENGINE — Lightweight
   IntersectionObserver only, no scroll listeners
   ============================================= */
function initCinematicEngine() {

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion) return;

  /* ── 1. Universal reveal observer (CSS does the work) ── */
  const cinObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('cin-revealed');
      cinObs.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll(
    '.cin-text,.cin-img,.cin-fade,.cin-stagger,.cin-slide-left,.cin-slide-right,.cin-scale,.cin-blur,.cin-line'
  ).forEach(el => cinObs.observe(el));

  /* ── 2. Stagger children via observer ── */
  const staggerObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      [...e.target.children].forEach((child, i) => {
        setTimeout(() => {
          child.style.opacity   = '1';
          child.style.transform = 'none';
        }, i * 70);
      });
      staggerObs.unobserve(e.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.cin-stagger').forEach(el => staggerObs.observe(el));
}

/* =============================================
   CINEMATIC SCENE ENGINE
   Single RAF loop — zero layout thrashing
   All transforms via CSS custom properties
   ============================================= */
function initCinematicScenes() {

  // Skip on mobile & reduced motion
  if (window.innerWidth < 768) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;
  const body = document.body;

  /* ── Cache all scene elements once ── */
  const hero         = document.getElementById('hero');
  const heroContent  = hero?.querySelector('.hero-content');
  const heroPhoto    = hero?.querySelector('.hero-photo-wrap');
  const heroStats    = hero?.querySelector('.hero-stats-bar');
  const heroGlow     = hero?.querySelector('.hero-glow');

  const sections     = [...document.querySelectorAll('section[id]')];
  const xpLayout     = document.querySelector('.xp-layout');
  const dbKpis       = document.querySelector('.db-hero-kpis');
  const testGrid     = document.querySelector('.testimonials-grid');
  const processCards = [...document.querySelectorAll('.process-3d-card')];

  // Ambient orbs — two speed layers
  const slowOrbs = [...document.querySelectorAll('.sc-a1,.sc-e1,.sc-p1,.sc-pr1,.sc-sk1,.sc-db1,.sc-cr1,.sc-t1')];
  const fastOrbs = [...document.querySelectorAll('.sc-a2,.sc-e2,.sc-p2,.sc-pr2,.sc-sk2,.sc-db2,.sc-cr2,.sc-t2')];

  // Cache offsetTop for all elements — avoids getBoundingClientRect in the hot tick loop.
  // Recalculated on resize only (cheap).
  function cacheOffsets() {
    sections.forEach(s => { s._top = s.offsetTop; s._h = s.offsetHeight; });
    if (xpLayout)  { xpLayout._top  = xpLayout.offsetTop;  xpLayout._h  = xpLayout.offsetHeight; }
    if (dbKpis)    { dbKpis._top    = dbKpis.offsetTop;    dbKpis._h    = dbKpis.offsetHeight; }
    if (testGrid)  { testGrid._top  = testGrid.offsetTop;  testGrid._h  = testGrid.offsetHeight; }
    processCards.forEach(c => { c._top = c.offsetTop; c._h = c.offsetHeight; });
    slowOrbs.forEach(o => { const s = o.closest('section'); o._secTop = s ? s.offsetTop : 0; o._secH = s ? s.offsetHeight : 0; });
    fastOrbs.forEach(o => { const s = o.closest('section'); o._secTop = s ? s.offsetTop : 0; o._secH = s ? s.offsetHeight : 0; });
  }
  cacheOffsets();

  let VH  = window.innerHeight;
  let MAX = body.scrollHeight - VH;

  /* ── Lerp helper for smooth interpolation ── */
  let currentY  = window.scrollY;
  let targetY   = window.scrollY;
  const EASE    = 0.09;

  /* ── Single RAF loop ── */
  let rafId = null;

  function tick() {
    const diff = targetY - currentY;
    if (Math.abs(diff) > 0.1) currentY += diff * EASE;
    else currentY = targetY;

    const y  = currentY;
    const sp = Math.min(y / MAX, 1);

    root.style.setProperty('--sy', y.toFixed(1));
    root.style.setProperty('--sp', sp.toFixed(4));

    /* ── Hero parallax exit ── */
    const heroReady = performance.now() > 2600;
    if (heroContent && y < VH * 1.5 && heroReady) {
      const p = Math.min(y / VH, 1);
      heroContent.style.transform = `translate3d(0, ${(p * 40).toFixed(1)}px, 0)`;
      heroContent.style.opacity   = Math.max(0, 1 - p * 1.1).toFixed(3);
    } else if (heroContent && (y >= VH * 1.5 || !heroReady)) {
      heroContent.style.transform = '';
      if (heroReady) heroContent.style.opacity = '';
    }
    if (heroPhoto && y < VH) {
      heroPhoto.style.transform = `translate3d(0, ${(y * 0.1).toFixed(1)}px, 0)`;
    } else if (heroPhoto) { heroPhoto.style.transform = ''; }
    if (heroStats && y < VH && heroReady) {
      heroStats.style.transform = `translate3d(0, ${(y * 0.05).toFixed(1)}px, 0)`;
      heroStats.style.opacity   = Math.max(0, 1 - (y / VH) * 1.4).toFixed(3);
    } else if (heroStats) {
      heroStats.style.transform = '';
      if (heroReady) heroStats.style.opacity = '';
    }
    if (heroGlow && y < VH) heroGlow.style.transform = `translate(-50%, calc(-50% + ${(y * 0.15).toFixed(1)}px))`;

    /* ── Ambient orbs parallax — uses cached _secTop ── */
    slowOrbs.forEach(orb => {
      const relTop = orb._secTop - y;
      if (relTop < -200 - orb._secH || relTop > VH + 200) return;
      const dist = (relTop / VH - 0.5);
      orb.style.transform = `translate3d(${(dist * 18).toFixed(1)}px, ${(dist * 30).toFixed(1)}px, 0)`;
    });
    fastOrbs.forEach(orb => {
      const relTop = orb._secTop - y;
      if (relTop < -200 - orb._secH || relTop > VH + 200) return;
      const dist = (relTop / VH - 0.5);
      orb.style.transform = `translate3d(${(-dist * 28).toFixed(1)}px, ${(-dist * 45).toFixed(1)}px, 0)`;
    });

    /* ── Section entrance depth — uses cached _top ── */
    sections.forEach(sec => {
      if (sec.id === 'about') return;
      const relTop = sec._top - y;
      if (relTop < -100 - sec._h || relTop > VH + 100) return;
      const progress = relTop / VH;
      if (progress > 0.05 && progress < 1.2) {
        const enter = Math.max(0, Math.min(1, 1 - progress));
        sec.style.transform = `translate3d(0, ${((1 - enter) * 22).toFixed(1)}px, 0) scale(${(0.98 + enter * 0.02).toFixed(4)})`;
        sec.style.opacity   = Math.min(1, enter * 2.5).toFixed(3);
      } else if (progress <= 0.05) {
        sec.style.transform = '';
        sec.style.opacity   = '';
      }
    });

    /* ── XP layout — uses cached _top ── */
    if (xpLayout) {
      const relTop = xpLayout._top - y;
      if (relTop < VH && relTop + xpLayout._h > 0) {
        const p = (VH - relTop) / (VH + xpLayout._h);
        xpLayout.style.transform = `translate3d(0, ${((0.5 - p) * 10).toFixed(1)}px, 0)`;
      } else { xpLayout.style.transform = ''; }
    }

    /* ── Process cards — uses cached _top ── */
    processCards.forEach((card, i) => {
      const relTop = card._top - y;
      if (relTop < VH && relTop + card._h > 0) {
        const p  = Math.max(0, Math.min(1, (VH - relTop) / VH));
        card.style.transform = `translate3d(0, ${((1 - p) * (14 + i * 5)).toFixed(1)}px, 0)`;
      } else if (relTop >= VH) {
        card.style.transform = `translate3d(0, ${14 + i * 5}px, 0)`;
      } else { card.style.transform = ''; }
    });

    /* ── Dashboard KPIs — uses cached _top ── */
    if (dbKpis) {
      const relTop = dbKpis._top - y;
      if (relTop < VH && relTop + dbKpis._h > 0) {
        const p  = Math.max(0, Math.min(1, (VH - relTop) / VH));
        dbKpis.style.transform = `scale(${(0.95 + p * 0.05).toFixed(4)})`;
      } else { dbKpis.style.transform = ''; }
    }

    /* ── Testimonials — uses cached _top ── */
    if (testGrid) {
      const relTop = testGrid._top - y;
      if (relTop < VH && relTop + testGrid._h > 0) {
        const p = (VH - relTop) / (VH + testGrid._h);
        testGrid.style.transform = `translate3d(0, ${((0.5 - p) * 20).toFixed(1)}px, 0)`;
      } else { testGrid.style.transform = ''; }
    }

    rafId = requestAnimationFrame(tick);
  }

  /* ── Capture scroll target ── */
  window.addEventListener('scroll', () => { targetY = window.scrollY; }, { passive: true });

  /* ── Start loop ── */
  tick();

  /* ── Pause when tab hidden ── */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!rafId) tick();
  });

  /* ── Resize: recache offsets + update VH ── */
  window.addEventListener('resize', () => {
    VH  = window.innerHeight;
    MAX = body.scrollHeight - VH;
    cacheOffsets();
    if (window.innerWidth < 768) {
      cancelAnimationFrame(rafId);
      rafId = null;
      [heroContent, heroPhoto, heroStats, heroGlow, xpLayout, dbKpis, testGrid, ...processCards, ...slowOrbs, ...fastOrbs, ...sections].forEach(el => {
        if (el) { el.style.transform = ''; el.style.opacity = ''; }
      });
    }
  }, { passive: true });
}
