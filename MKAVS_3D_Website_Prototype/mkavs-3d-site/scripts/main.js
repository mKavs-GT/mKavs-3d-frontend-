import { initClawScene } from '../scene.js';
import { SERVICE_PILLARS, SERVICES_DETAIL, PROJECTS } from '../catalog-data.js';
import { initContactForm } from '../contact-form.js';

const heroSlide = document.querySelector('#home');
const servicesSlide = document.querySelector('#services');
const workSlide = document.querySelector('#work');
const aboutSlide = document.querySelector('#about');
const faqSlide = document.querySelector('#faqs');
const slides = [heroSlide, servicesSlide, workSlide, aboutSlide, faqSlide];
const workRight = document.querySelector('#workRight');
const workTrack = document.querySelector('#workTrack');
const brandLink = document.querySelector('#brandLink');
const scrollProgressFill = document.querySelector('#scrollProgressFill');
const navLinks = {
  1: document.querySelector('#navServices'),
  2: document.querySelector('#navWork'),
  3: document.querySelector('#navAbout'),
};

let workScrollPx = 0;
let workTargetPx = 0;

function getMaxWorkScroll() {
  return Math.max(0, workTrack.scrollWidth - workRight.clientWidth);
}

function applyWorkTrack() {
  workTrack.style.transform = `translate3d(${-workScrollPx}px, 0, 0)`;
}

function getPadLeftPx() {
  // Matches CSS --pad-x: clamp(28px, 4.5vw, 68px) (22px on <=760px)
  const vw = window.innerWidth;
  if (vw <= 760) return 22;
  return Math.min(68, Math.max(28, vw * 0.045));
}

function applyScrollLayout(progress) {
  const p = Math.max(0, Math.min(4, progress));
  const hP = Math.min(2, p);
  const vP = Math.max(0, p - 2); // 0->1 Slide 3->4 (About+Relationships), 1->2 Slide 4->5 (FAQs+Footer)

  heroSlide.style.transform = `translate3d(${-hP * 100}%, 0, 0)`;
  servicesSlide.style.transform = `translate3d(${(1 - hP) * 100}%, 0, 0)`;
  workSlide.style.transform = `translate3d(${(2 - hP) * 100}%, ${-Math.min(1, vP) * 100}%, 0)`;
  aboutSlide.style.transform = `translate3d(0, ${(1 - vP) * 100}%, 0)`;
  faqSlide.style.transform = `translate3d(0, ${(2 - vP) * 100}%, 0)`;

  const onLight = (p > 0.52 && p < 2.48) || p >= 3.48;
  const isSlideServices = p >= 0.52 && p < 1.48;
  const wasSlideServices = document.body.classList.contains('on-slide-services');
  document.body.classList.toggle('on-hero', p < 0.52);
  document.body.classList.toggle('on-slide-services', isSlideServices);
  document.body.classList.toggle('on-services', onLight);
  if (servicesSlide) {
    if (isSlideServices && !wasSlideServices) {
      servicesSlide.classList.remove('is-highlighting');
      void servicesSlide.offsetWidth;
      servicesSlide.classList.add('is-highlighting');
    } else if (!isSlideServices && wasSlideServices) {
      servicesSlide.classList.remove('is-highlighting');
    }
  }
  document.body.classList.toggle('on-about', p >= 2.48 && p < 3.48);
  document.body.classList.toggle('on-faqs', p >= 3.48);

  // Progress line fills 0..1 across slides 0..4 (blue on red/white bg, red on blue bg)
  if (scrollProgressFill) {
    const fillP = Math.max(0, Math.min(1, p / 4));
    scrollProgressFill.style.transform = `scaleX(${fillP})`;
  }
  const onRedOrWhiteBg = p >= 0.52;
  const inDarkRelBand = p >= 2.48 && p < 3.48 && aboutSlide.scrollTop > aboutSlide.clientHeight * 0.35;
  const inDarkFooter = p >= 3.48 && faqSlide.scrollTop > faqSlide.clientHeight * 0.35;
  document.body.classList.toggle('progress-blue', onRedOrWhiteBg && !inDarkRelBand && !inDarkFooter);

  // Glide logo + name:
  //   p = 0 -> 1: top-left -> top-center
  //   p = 1 -> 2 (page 3 Selected Works): stays at top-center
  //   p = 2 -> 3 (page 4 About) & p = 4 (FAQs): slides to top-left and stays there
  const startX = getPadLeftPx();
  const brandW = brandLink.offsetWidth || 120;
  const centerX = (window.innerWidth - brandW) / 2;
  const logoP = Math.min(1, p);
  const backLeftP = Math.max(0, Math.min(1, p - 2));
  const bx = window.innerWidth <= 760
    ? startX
    : (p <= 2
      ? startX + (centerX - startX) * logoP
      : centerX + (startX - centerX) * backLeftP);
  brandLink.style.transform = `translate3d(${bx}px, 0, 0)`;

  if (p < 2.9) {
    document.body.classList.remove('chrome-hidden');
  }
}

window.addEventListener('resize', () => {
  applyScrollLayout(slideProgress);
  const maxW = getMaxWorkScroll();
  workScrollPx = Math.min(workScrollPx, maxW);
  workTargetPx = Math.min(workTargetPx, maxW);
  applyWorkTrack();
});
brandLink.querySelectorAll('img').forEach((img) => {
  img.addEventListener('load', () => applyScrollLayout(slideProgress));
});

let clawApi = null;
try {
  clawApi = initClawScene({
    host: document.querySelector('#stage'),
    statusEl: null,
    hintEl: null,
    soundBtn: null,
  });
} catch (err) {
  console.error('mKavs 3D scene failed:', err);
}

// Automatic single-scroll slide transitions (0 = Hero, 1 = Services, 2 = Selected Works, 3 = About + Relationships, 4 = FAQs + Footer)
const TRANS_DURATION = 900; // ms
let currentSlide = 0;
let slideProgress = 0;
let animating = false;
let animStart = 0;
let animFrom = 0;
let animTo = 0;
let lastTriggerAt = 0;

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function updateSlideAccessibility(activeIdx) {
  slides.forEach((slide, idx) => {
    if (!slide) return;
    const inactive = idx !== activeIdx;
    slide.inert = inactive;
    slide.setAttribute('aria-hidden', inactive ? 'true' : 'false');
  });
  faqSlide.classList.toggle('is-active', activeIdx === 4);
  Object.entries(navLinks).forEach(([idx, link]) => {
    if (!link) return;
    const active = Number(idx) === activeIdx;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = () => Boolean(reducedMotionQuery?.matches);

function stepTransition(now) {
  if (!animating) return;
  const raw = Math.min(1, (now - animStart) / TRANS_DURATION);
  const eased = easeOutQuart(raw);
  slideProgress = animFrom + (animTo - animFrom) * eased;
  applyScrollLayout(slideProgress);
  if (clawApi) clawApi.setSlideProgress(slideProgress);
  if (raw < 1) {
    requestAnimationFrame(stepTransition);
  } else {
    animating = false;
    currentSlide = animTo;
    slideProgress = animTo;
    applyScrollLayout(slideProgress);
    updateSlideAccessibility(currentSlide);
    if (clawApi) clawApi.setSlideProgress(slideProgress);
  }
}

const SLIDE_PATHS = {
  0: '/Home',
  1: '/Services',
  2: '/Work',
  3: '/About',
  4: '/FAQs',
};

function syncSlideUrl(slide) {
  const targetPath = SLIDE_PATHS[slide];
  if (!targetPath) return;
  const nextUrl = targetPath + window.location.search;
  if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
    history.replaceState(null, '', nextUrl);
  }
}

function resolveInitialSlide() {
  const hashMap = { '#home': 0, '#services': 1, '#work': 2, '#about': 3, '#faqs': 4 };
  const hashKey = window.location.hash.toLowerCase();
  if (hashKey in hashMap) return hashMap[hashKey];
  const pathMap = { '/home': 0, '/services': 1, '/work': 2, '/about': 3, '/faqs': 4 };
  const pathKey = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (pathKey in pathMap) return pathMap[pathKey];
  return 0;
}

function goToSlide(target, { instant = false } = {}) {
  const clamped = Math.max(0, Math.min(4, target));
  const now = performance.now();
  if (!instant) {
    if (animating && animTo === clamped) return;
    if (!animating && currentSlide === clamped) return;
    if (now - lastTriggerAt < 250) return;
    lastTriggerAt = now;
  }

  const prevSlide = currentSlide;
  syncSlideUrl(clamped);
  if (clamped === 3) {
    // Scrolling up from FAQs (slide 4) lands on the Built on Relationships panel at the bottom of slide 3
    aboutSlide.scrollTop = prevSlide === 4 ? aboutSlide.scrollHeight : 0;
  } else if (clamped === 4) {
    faqSlide.scrollTop = 0;
    if (clawApi?.setFaqScrollTop) clawApi.setFaqScrollTop(0);
  }

  if (clamped < 2 || (instant && clamped === 2)) {
    workTargetPx = 0;
    workScrollPx = 0;
    applyWorkTrack();
  } else if (clamped >= 3) {
    const maxW = getMaxWorkScroll();
    workTargetPx = maxW;
    workScrollPx = maxW;
    applyWorkTrack();
  }

  updateSlideAccessibility(clamped);
  if (instant || prefersReducedMotion()) {
    animating = false;
    currentSlide = clamped;
    slideProgress = clamped;
    applyScrollLayout(slideProgress);
    if (clawApi) clawApi.setSlideProgress(slideProgress);
    return;
  }
  animFrom = slideProgress;
  animTo = clamped;
  animStart = now;
  animating = true;
  requestAnimationFrame(stepTransition);
}

// Smooth horizontal interpolation loop for Slide 3's 6 panels
function tickWorkTrack() {
  if (Math.abs(workTargetPx - workScrollPx) > 0.25) {
    if (prefersReducedMotion()) {
      workScrollPx = workTargetPx;
    } else {
      workScrollPx += (workTargetPx - workScrollPx) * (isTouchingWork ? 0.45 : 0.11);
    }
    applyWorkTrack();
  }
  requestAnimationFrame(tickWorkTrack);
}
requestAnimationFrame(tickWorkTrack);

const isInitialContact =
  window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/contact' ||
  window.location.hash.toLowerCase() === '#contact';

// Ensure initial state is locked on Hero (or requested route/hash)
const initHashSlide = resolveInitialSlide();
currentSlide = initHashSlide;
slideProgress = initHashSlide;
applyScrollLayout(initHashSlide);
updateSlideAccessibility(initHashSlide);
if (isInitialContact) {
  history.replaceState(null, '', '/Contact' + window.location.search);
} else {
  syncSlideUrl(initHashSlide);
}
if (clawApi) clawApi.setSlideProgress(initHashSlide);

const modal = document.querySelector('#contactModal');
const servicesDrawer = document.querySelector('#servicesDrawer');
const portfolioDrawer = document.querySelector('#portfolioDrawer');
const isModalOpen = () => modal.classList.contains('open');
const isServicesOpen = () => servicesDrawer.classList.contains('open');
const isPortfolioOpen = () => portfolioDrawer.classList.contains('open');
const isAnyOverlayOpen = () => isModalOpen() || isServicesOpen() || isPortfolioOpen();

const EDGE_PAUSE_MS = 450;
let aboutBottomHitAt = 0;
let aboutTopHitAt = 0;
let faqTopHitAt = 0;
let lastAboutScrollTop = 0;
let lastFaqScrollTop = 0;

aboutSlide.addEventListener('scroll', () => {
  const st = aboutSlide.scrollTop;
  const atTop = st <= 2;
  const atBottom = st + aboutSlide.clientHeight >= aboutSlide.scrollHeight - 2;
  if (!atBottom) aboutBottomHitAt = 0;
  if (!atTop) aboutTopHitAt = 0;
  if (currentSlide === 3) {
    if (st <= 8 || st < lastAboutScrollTop - 2) {
      document.body.classList.remove('chrome-hidden');
    } else if (st > lastAboutScrollTop + 2 && st > 16) {
      document.body.classList.add('chrome-hidden');
    }
  }
  lastAboutScrollTop = st;
  applyScrollLayout(slideProgress);
}, { passive: true });

faqSlide.addEventListener('scroll', () => {
  const st = faqSlide.scrollTop;
  if (st > 2) faqTopHitAt = 0;
  if (currentSlide === 4) {
    if (st < lastFaqScrollTop - 2) {
      document.body.classList.remove('chrome-hidden');
    } else if (st > lastFaqScrollTop + 2 && st > 16) {
      document.body.classList.add('chrome-hidden');
    }
  }
  lastFaqScrollTop = st;
  if (clawApi?.setFaqScrollTop) clawApi.setFaqScrollTop(st);
  applyScrollLayout(slideProgress);
}, { passive: true });

// Show/hide chrome immediately on wheel direction in last 2 pages (About & FAQs)
window.addEventListener('wheel', (e) => {
  if (isAnyOverlayOpen() || animating) return;
  if (currentSlide === 3 || currentSlide === 4) {
    if (e.deltaY < -4) {
      document.body.classList.remove('chrome-hidden');
    } else if (e.deltaY > 4 && (currentSlide === 4 || aboutSlide.scrollTop > 16)) {
      document.body.classList.add('chrome-hidden');
    }
  }
}, { passive: true });

// Wheel handler
window.addEventListener(
  'wheel',
  (e) => {
    if (isAnyOverlayOpen()) return;
    if (animating) {
      e.preventDefault();
      return;
    }
    if (currentSlide === 2) {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const maxW = getMaxWorkScroll();
      if (delta < 0 && workTargetPx <= 2) {
        if (delta < -14) goToSlide(1);
        return;
      }
      if (delta > 0 && workTargetPx >= maxW - 2) {
        if (delta > 14) goToSlide(3);
        return;
      }
      workTargetPx = Math.max(0, Math.min(maxW, workTargetPx + delta * 1.15));
      return;
    }
    if (currentSlide === 3) {
      const now = performance.now();
      const atTop = aboutSlide.scrollTop <= 2;
      const atBottom = aboutSlide.scrollTop + aboutSlide.clientHeight >= aboutSlide.scrollHeight - 2;
      if (e.deltaY > 0 && atBottom) {
        e.preventDefault();
        if (!aboutBottomHitAt) {
          aboutBottomHitAt = now;
          return;
        }
        if (now - aboutBottomHitAt >= EDGE_PAUSE_MS && e.deltaY > 16) {
          aboutBottomHitAt = 0;
          goToSlide(4);
        }
        return;
      }
      if (e.deltaY < 0 && atTop) {
        e.preventDefault();
        if (!aboutTopHitAt) {
          aboutTopHitAt = now;
          return;
        }
        if (now - aboutTopHitAt >= EDGE_PAUSE_MS && e.deltaY < -16) {
          aboutTopHitAt = 0;
          goToSlide(2);
        }
        return;
      }
      aboutBottomHitAt = 0;
      aboutTopHitAt = 0;
      return;
    }
    if (currentSlide === 4) {
      const now = performance.now();
      const atTop = faqSlide.scrollTop <= 2;
      if (e.deltaY < 0 && atTop) {
        e.preventDefault();
        if (!faqTopHitAt) {
          faqTopHitAt = now;
          return;
        }
        if (now - faqTopHitAt >= EDGE_PAUSE_MS && e.deltaY < -16) {
          faqTopHitAt = 0;
          goToSlide(3);
        }
        return;
      }
      faqTopHitAt = 0;
      return;
    }
    if (Math.abs(e.deltaY) < 12) return;
    if (e.deltaY > 0) {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.deltaY < 0 && currentSlide > 0) {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    }
  },
  { passive: false }
);

// Touch swipe handler for mobile/tablet
let touchStartY = null;
let touchStartX = null;
let lastTouchY = null;
let lastTouchX = null;
let lastTouchTime = 0;
let workMomentumVel = 0;
let isTouchingWork = false;
window.addEventListener(
  'touchstart',
  (e) => {
    if (isAnyOverlayOpen()) return;
    const t = e.touches[0];
    touchStartY = t?.clientY ?? null;
    touchStartX = t?.clientX ?? null;
    lastTouchY = touchStartY;
    lastTouchX = touchStartX;
    lastTouchTime = performance.now();
    workMomentumVel = 0;
    isTouchingWork = currentSlide === 2;
  },
  { passive: true }
);
window.addEventListener(
  'touchmove',
  (e) => {
    if (isAnyOverlayOpen() || touchStartY === null || animating) return;
    const curY = e.touches[0]?.clientY ?? touchStartY;
    const curX = e.touches[0]?.clientX ?? touchStartX;

    if (currentSlide === 2) {
      const now = performance.now();
      const dt = Math.max(4, now - lastTouchTime);
      const stepY = (lastTouchY ?? curY) - curY;
      const stepX = (lastTouchX ?? curX) - curX;
      const step = Math.abs(stepX) >= Math.abs(stepY) ? stepX : stepY;
      const maxW = getMaxWorkScroll();
      workTargetPx = Math.max(0, Math.min(maxW, workTargetPx + step * 1.45));
      const instVel = (step * 1.45) / dt;
      workMomentumVel = workMomentumVel * 0.55 + instVel * 0.45;
      lastTouchY = curY;
      lastTouchX = curX;
      lastTouchTime = now;
      return;
    }

    if (currentSlide !== 0 && currentSlide !== 1) return;
    const dy = touchStartY - curY;
    const dx = touchStartX - curX;
    if (Math.abs(dy) > 22 && Math.abs(dy) > Math.abs(dx) * 1.2) {
      touchStartY = null;
      touchStartX = null;
      if (dy > 0) goToSlide(currentSlide + 1);
      else if (currentSlide > 0) goToSlide(currentSlide - 1);
    }
  },
  { passive: true }
);
window.addEventListener(
  'touchend',
  (e) => {
    isTouchingWork = false;
    if (isAnyOverlayOpen() || touchStartY === null || animating) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const dy = touchStartY - endY;
    const dx = touchStartX - endX;
    touchStartY = null;
    touchStartX = null;
    lastTouchY = null;
    lastTouchX = null;

    if (currentSlide === 2) {
      const swipe = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      const maxW = getMaxWorkScroll();
      if (swipe < -45 && workTargetPx <= 2) {
        goToSlide(1);
        return;
      }
      if (swipe > 45 && workTargetPx >= maxW - 2) {
        goToSlide(3);
        return;
      }
      const momentumCarry = workMomentumVel * 360;
      workTargetPx = Math.max(0, Math.min(maxW, workTargetPx + momentumCarry));
      workMomentumVel = 0;
      return;
    }

    if (currentSlide === 3 || currentSlide === 4) {
      const scroller = currentSlide === 3 ? aboutSlide : faqSlide;
      if (scroller) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        if (dy < -40 && atTop) {
          goToSlide(currentSlide - 1);
        } else if (dy > 40 && atBottom && currentSlide === 3) {
          goToSlide(4);
        }
        return;
      }
    }

    if (dy > 40) goToSlide(currentSlide + 1);
    else if (dy < -40 && currentSlide > 0) goToSlide(currentSlide - 1);
  },
  { passive: true }
);

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (isAnyOverlayOpen() || animating) return;
  if (currentSlide === 2) {
    const maxW = getMaxWorkScroll();
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
      if (workTargetPx >= maxW - 2) goToSlide(3);
      else workTargetPx = Math.min(maxW, workTargetPx + 380);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (workTargetPx <= 2) goToSlide(1);
      else workTargetPx = Math.max(0, workTargetPx - 380);
    }
    return;
  }
  if (currentSlide === 3 || currentSlide === 4) {
    const scroller = currentSlide === 3 ? aboutSlide : faqSlide;
    if (scroller) {
      const atTop = scroller.scrollTop <= 2;
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (atBottom) {
          if (currentSlide === 3) goToSlide(4);
        } else {
          scroller.scrollBy({ top: 320, behavior: 'smooth' });
        }
        return;
      }
      if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (atTop) goToSlide(currentSlide - 1);
        else scroller.scrollBy({ top: -320, behavior: 'smooth' });
        return;
      }
    }
  }
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
});

// Built on Relationships Carousel inside Slide 4 (auto-changes every 2s + arrow buttons)
const REL_ITEMS = [
  {
    src: './assets/images/highlights/bydps.jpg',
    alt: 'Brand Identity for ByDPS.com',
    caption: 'ByDPS.com — 5 digital builds under Prof. DP Sudhagar',
  },
  {
    src: './assets/images/highlights/gan-eden-biotic.jpg',
    alt: 'Collaboration with Gan Eden Biotic',
    caption: 'Gan Eden Biotic — Partnering with Sebin Cyriac & Jitha Ajay',
  },
  {
    src: './assets/images/highlights/swasth-ashraya.jpg',
    alt: 'Contract signed with Swasth Ashraya',
    caption: 'Swasth Ashraya — Organic micro-greens digital initiatives',
  },
  {
    src: './assets/images/brand/glass-card-hand.jpg?v=2',
    alt: 'mKavs Brand Craftsmanship',
    caption: 'mKavs Studio — Crafted identities from favicon to enterprise',
  },
  {
    src: './assets/images/brand/optical-hand.jpg?v=2',
    alt: 'Visual Direction & Long-term Partnerships',
    caption: 'Long-term Care — Strategy, engineering & support post-launch',
  },
];
const relImg = document.querySelector('#relImg');
const relCaption = document.querySelector('#relCaption');
const relCounter = document.querySelector('#relCounter');
const relBand = document.querySelector('#relationshipsBand');
let relIndex = 0;
let relPaused = false;

function renderRelSlide() {
  const item = REL_ITEMS[relIndex];
  if (!item) return;
  relImg.src = item.src;
  relImg.alt = item.alt;
  relImg.style.objectPosition = item.position || 'center';
  relCaption.textContent = item.caption;
  relCounter.textContent = `${String(relIndex + 1).padStart(2, '0')} / ${String(REL_ITEMS.length).padStart(2, '0')}`;
}

function stepRel(delta) {
  relIndex = (relIndex + delta + REL_ITEMS.length) % REL_ITEMS.length;
  renderRelSlide();
}

document.querySelector('#relPrev').addEventListener('click', () => stepRel(-1));
document.querySelector('#relNext').addEventListener('click', () => stepRel(1));
relBand.addEventListener('mouseenter', () => { relPaused = true; });
relBand.addEventListener('mouseleave', () => { relPaused = false; });
window.setInterval(() => {
  if (!relPaused) stepRel(1);
}, 2000);
renderRelSlide();

// Footer & Quick Jump triggers
document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', () => goToSlide(Number(el.dataset.jump)));
});
document.querySelectorAll('[data-drawer-jump]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const targetSlide = Number(el.dataset.drawerJump);
    // Jump immediately to the target slide before hiding the drawer so it starts right on that page
    goToSlide(targetSlide, { instant: true });
    if (isServicesOpen()) {
      servicesDrawer.classList.remove('open');
      servicesDrawer.inert = true;
      servicesDrawer.scrollTop = 0;
      lastServiceTrigger = null;
    }
    if (isPortfolioOpen()) {
      portfolioDrawer.classList.remove('open');
      portfolioDrawer.inert = true;
      portfolioDrawer.scrollTop = 0;
      lastPortfolioTrigger = null;
    }
  });
});
document.querySelectorAll('[data-drawer-top]').forEach((el) => {
  el.addEventListener('click', () => {
    const drawer = document.getElementById(el.dataset.drawerTop);
    if (drawer) drawer.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Nav & Logo smooth triggers
const heroHamburger = document.querySelector('#heroHamburger');
const mobileNavDrawer = document.querySelector('#mobileNavDrawer');
const mobileNavClose = document.querySelector('#mobileNavClose');

function closeMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.classList.remove('open');
  mobileNavDrawer.inert = true;
  heroHamburger?.setAttribute('aria-expanded', 'false');
}

heroHamburger?.addEventListener('click', () => {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.inert = false;
  mobileNavDrawer.classList.add('open');
  heroHamburger.setAttribute('aria-expanded', 'true');
  mobileNavClose?.focus();
});

mobileNavClose?.addEventListener('click', closeMobileNav);
mobileNavDrawer?.addEventListener('click', (e) => {
  if (e.target === mobileNavDrawer) {
    closeMobileNav();
    return;
  }
  const slideLink = e.target.closest('[data-mobile-slide]');
  if (slideLink) {
    e.preventDefault();
    closeMobileNav();
    goToSlide(Number(slideLink.dataset.mobileSlide));
    return;
  }
  if (e.target.closest('a')) {
    closeMobileNav();
  }
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNavDrawer?.classList.contains('open')) {
    closeMobileNav();
  }
});

// FAQ Accordion toggle
const faqList = document.querySelector('#faqList');
faqList?.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-q');
  if (!btn) return;
  const item = btn.closest('.faq-item');
  if (!item) return;
  const willOpen = !item.classList.contains('open');
  faqList.querySelectorAll('.faq-item.open').forEach((other) => {
    if (other !== item) {
      other.classList.remove('open');
      other.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    }
  });
  item.classList.toggle('open', willOpen);
  btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
});

// Custom Service Dropdown inside Contact Modal
const mfSelect = document.querySelector('#mfServiceSelect');
const mfSelectBtn = document.querySelector('#mfServiceBtn');
const mfSelectVal = mfSelectBtn?.querySelector('.mf-select-val');
const mfSelectMenu = document.querySelector('#mfServiceMenu');
const mfServiceInput = document.querySelector('#mfService');
const mfForm = document.querySelector('#contactForm');

function closeServiceMenu() {
  if (!mfSelect || !mfSelectMenu || !mfSelectBtn) return;
  mfSelect.classList.remove('is-open');
  mfSelectMenu.hidden = true;
  mfSelectBtn.setAttribute('aria-expanded', 'false');
}

mfSelectBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!mfSelect || !mfSelectMenu) return;
  const open = !mfSelect.classList.contains('is-open');
  if (open) {
    mfSelect.classList.add('is-open');
    mfSelectMenu.hidden = false;
    mfSelectBtn.setAttribute('aria-expanded', 'true');
  } else {
    closeServiceMenu();
  }
});

mfSelectMenu?.addEventListener('click', (e) => {
  const opt = e.target.closest('li[role="option"]');
  if (!opt || !mfServiceInput || !mfSelectVal || !mfSelectBtn) return;
  const val = opt.dataset.value || '';
  mfServiceInput.value = val;
  mfSelectVal.textContent = opt.textContent.trim();
  mfSelectBtn.classList.toggle('is-placeholder', !val);
  mfSelectMenu.querySelectorAll('li[role="option"]').forEach((li) => {
    li.setAttribute('aria-selected', li === opt ? 'true' : 'false');
  });
  closeServiceMenu();
});

document.addEventListener('click', (e) => {
  if (mfSelect && !mfSelect.contains(e.target)) {
    closeServiceMenu();
  }
});

mfForm?.addEventListener('reset', () => {
  if (mfServiceInput) mfServiceInput.value = '';
  if (mfSelectVal) mfSelectVal.textContent = 'Select a service';
  mfSelectBtn?.classList.add('is-placeholder');
  mfSelectMenu?.querySelectorAll('li[role="option"]').forEach((li, idx) => {
    li.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
  });
  closeServiceMenu();
});

document.querySelector('#brandLink').addEventListener('click', (e) => {
  e.preventDefault();
  goToSlide(0);
});
document.querySelector('#navServices').addEventListener('click', (e) => {
  e.preventDefault();
  goToSlide(1);
});
document.querySelectorAll('[data-go-work="true"]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    goToSlide(2);
  });
});

// Modal controls with focus trap & focus restoration
const closeBtn = document.querySelector('#closeModal');
const statusEl = document.querySelector('#formStatus');
let lastFocusedEl = null;
let urlBeforeModal = isInitialContact ? '/Home' + window.location.search : null;

function getModalFocusables() {
  return Array.from(
    modal.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')
  ).filter((el) => !el.disabled && el.offsetParent !== null);
}

function openContactModal(triggerEl = null) {
  closeMobileNav();
  lastFocusedEl = triggerEl;
  if (!isModalOpen()) {
    urlBeforeModal = SLIDE_PATHS[currentSlide] + window.location.search;
    history.replaceState(null, '', '/Contact' + window.location.search);
  }
  modal.inert = false;
  modal.classList.add('open');
  closeBtn.focus();
}

document.querySelectorAll('[data-open-modal="true"]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openContactModal(el);
  });
});

const closeModal = () => {
  if (!isModalOpen()) return;
  modal.classList.remove('open');
  modal.inert = true;
  const restoreUrl = urlBeforeModal || (SLIDE_PATHS[currentSlide] + window.location.search);
  urlBeforeModal = null;
  if (window.location.pathname + window.location.search + window.location.hash !== restoreUrl) {
    history.replaceState(null, '', restoreUrl);
  }
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
  lastFocusedEl = null;
};

if (isInitialContact) {
  modal.inert = false;
  modal.classList.add('open');
  closeBtn.focus();
}
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (!isModalOpen()) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
    return;
  }
  if (e.key === 'Tab') {
    const focusables = getModalFocusables();
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

initContactForm();

// ---------- SUB-PAGES: ALL 11 SERVICES & PORTFOLIO ARCHIVE ----------
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const servicesDrawerBody = document.querySelector('#servicesDrawerBody');
let activeServiceSlug = null;
let lastServiceTrigger = null;

function renderServicesDrawer() {
  if (activeServiceSlug) {
    const srv = SERVICES_DETAIL.find((s) => s.slug === activeServiceSlug);
    if (!srv) {
      activeServiceSlug = null;
      renderServicesDrawer();
      return;
    }
    servicesDrawerBody.innerHTML = `
          <header class="catalog-page-hero">
            <div class="catalog-page-inner">
              <div class="catalog-hero-top">
                <button type="button" class="catalog-detail-back" data-srv-back="true">← Back to all 7 pillars</button>
                <button type="button" class="catalog-close" data-close-services="true" aria-label="Close services page">← Back to site</button>
              </div>
              <span class="catalog-kicker">${escapeHtml(srv.eyebrow)}</span>
              <h2 class="catalog-title">${escapeHtml(srv.name)}</h2>
              <p class="catalog-sub" style="color:#fff;font-weight:600;">${escapeHtml(srv.heroHeadline)}</p>
              <p class="catalog-sub">${escapeHtml(srv.heroCopy)}</p>
            </div>
          </header>
          <div class="catalog-body-wrap">
            <div class="catalog-page-inner">
              <div class="catalog-detail-box" style="margin-top:28px;">
                <h4>What It Is</h4>
                <p style="margin:0;font-size:15px;line-height:1.65;color:#11122E;">${escapeHtml(srv.whatItIs)}</p>
                <div class="catalog-tags" style="margin-top:14px;">
                  ${srv.technologies.map((t) => `<span class="catalog-tag">${escapeHtml(t)}</span>`).join('')}
                </div>
              </div>
              <div class="catalog-detail-cols">
                <div class="catalog-detail-box">
                  <h4>Problems Solved</h4>
                  <ul>${srv.problemsSolved.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
                </div>
                <div class="catalog-detail-box">
                  <h4>Key Deliverables</h4>
                  <ul>${srv.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
                </div>
                <div class="catalog-detail-box">
                  <h4>Delivery Process</h4>
                  <ol>${srv.process.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
                </div>
              </div>
              ${srv.faqs?.length ? `
                <div class="catalog-detail-box" style="margin-top:20px;">
                  <h4>Common Questions</h4>
                  <div style="display:flex;flex-direction:column;gap:14px;">
                    ${srv.faqs.map((f) => `<div><strong style="display:block;color:#11122E;margin-bottom:4px;">${escapeHtml(f.q)}</strong><span style="font-size:14px;color:#50556D;">${escapeHtml(f.a)}</span></div>`).join('')}
                  </div>
                </div>
              ` : ''}
              <div class="catalog-cta-bar">
                <div>
                  <strong style="font-size:18px;">Ready to scope ${escapeHtml(srv.name)}?</strong>
                  <p style="margin:4px 0 0;font-size:13.5px;color:rgba(255,255,255,.76);">Book a free consultation with the mKavs team.</p>
                </div>
                <button type="button" class="btn btn-red" data-book-service="${escapeHtml(srv.name)}">Book a free call</button>
              </div>
            </div>
          </div>
        `;
    return;
  }

  servicesDrawerBody.innerHTML = `
        <header class="catalog-page-hero">
          <div class="catalog-page-inner">
            <div class="catalog-hero-top">
              <button type="button" class="catalog-close" data-close-services="true" aria-label="Close services page">← Back to site</button>
            </div>
            <h2 class="catalog-title">One ecosystem covering build, brand, AI, and growth.</h2>
            <p class="catalog-sub">Every technical capability is framed around a concrete business outcome — faster interfaces, cleaner operations, stronger search visibility, and durable architecture.</p>
            <div class="catalog-jump-row">
              ${SERVICE_PILLARS.map((p) => `
                <button type="button" class="catalog-jump-pill" data-jump-pillar="${escapeHtml(p.id)}">${escapeHtml(p.index)} ${escapeHtml(p.shortTitle)}</button>
              `).join('')}
            </div>
          </div>
        </header>
        <div class="catalog-body-wrap">
          <div class="catalog-page-inner">
            ${SERVICE_PILLARS.map((p) => `
              <section class="pillar-band" id="pillar-${escapeHtml(p.id)}">
                <div>
                  <span class="pillar-idx">PILLAR ${escapeHtml(p.index)}</span>
                  <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
                  <p class="pillar-tagline">${escapeHtml(p.tagline)}</p>
                  <p class="pillar-desc">${escapeHtml(p.description)}</p>
                </div>
                <div>
                  <h4 class="pillar-col-label">CAPABILITIES INCLUDED</h4>
                  <ul class="pillar-cap-list">
                    ${p.capabilities.map((cap) => `<li>${escapeHtml(cap)}</li>`).join('')}
                  </ul>
                </div>
              </section>
            `).join('')}
          </div>
        </div>
      `;
}

function openServicesDrawer(slug = null) {
  lastServiceTrigger = document.activeElement;
  activeServiceSlug = slug;
  renderServicesDrawer();
  servicesDrawer.inert = false;
  servicesDrawer.classList.add('open');
  servicesDrawer.scrollTop = 0;
  servicesDrawer.querySelector('[data-close-services]')?.focus();
}

function closeServicesDrawer() {
  servicesDrawer.classList.remove('open');
  servicesDrawer.inert = true;
  if (lastServiceTrigger && typeof lastServiceTrigger.focus === 'function') {
    lastServiceTrigger.focus();
  }
  lastServiceTrigger = null;
}

document.querySelector('#openServicesCatalog')?.addEventListener('click', () => openServicesDrawer());
document.querySelectorAll('[data-open-services="true"]').forEach((btn) => {
  btn.addEventListener('click', () => openServicesDrawer());
});
servicesDrawer.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-services]')) {
    closeServicesDrawer();
    return;
  }
  const jumpBtn = e.target.closest('[data-jump-pillar]');
  if (jumpBtn) {
    const targetEl = servicesDrawer.querySelector(`#pillar-${jumpBtn.getAttribute('data-jump-pillar')}`);
    if (targetEl) targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    return;
  }
  const openSrvBtn = e.target.closest('[data-open-service]');
  if (openSrvBtn) {
    activeServiceSlug = openSrvBtn.getAttribute('data-open-service');
    renderServicesDrawer();
    servicesDrawer.scrollTop = 0;
    return;
  }
  if (e.target.closest('[data-srv-back]')) {
    activeServiceSlug = null;
    renderServicesDrawer();
    servicesDrawer.scrollTop = 0;
    return;
  }
  const bookBtn = e.target.closest('[data-book-service]');
  if (bookBtn) {
    const srvName = bookBtn.getAttribute('data-book-service');
    closeServicesDrawer();
    if (mfServiceInput && srvName) {
      mfServiceInput.value = srvName;
      if (mfSelectVal) mfSelectVal.textContent = srvName;
      mfSelectBtn?.classList.remove('is-placeholder');
      mfSelectMenu?.querySelectorAll('li[role="option"]').forEach((li) => {
        li.setAttribute('aria-selected', li.dataset.value === srvName ? 'true' : 'false');
      });
    }
    const modalTrigger = document.querySelector('[data-open-modal="true"]');
    if (modalTrigger) modalTrigger.click();
  }
});

// Portfolio Archive Page (Full-Page Dark Hero + White Editorial Grid & Case Study View)
const portfolioDrawerBody = document.querySelector('#portfolioDrawerBody');
const PORTFOLIO_CATS = ['All', 'E-Commerce', 'Company Sites', 'Portals & Dashboards', 'Portfolio Sites'];
let activePortfolioCat = 'All';
let activeProjectSlug = null;
let lastPortfolioTrigger = null;

function renderPortfolioDrawer() {
  if (activeProjectSlug) {
    const proj = PROJECTS.find((p) => p.slug === activeProjectSlug);
    if (!proj) {
      activeProjectSlug = null;
      renderPortfolioDrawer();
      return;
    }
    portfolioDrawerBody.innerHTML = `
          <header class="catalog-page-hero">
            <div class="catalog-page-inner">
              <div class="catalog-hero-top">
                <button type="button" class="catalog-detail-back" data-proj-back="true">← Back to portfolio archive</button>
                <button type="button" class="catalog-close" data-close-portfolio="true" aria-label="Close portfolio archive">← Back to site</button>
              </div>
              <span class="catalog-kicker">${escapeHtml(proj.category)} · ${escapeHtml(proj.year)} · ${escapeHtml(proj.industry)}</span>
              <h2 class="catalog-title">${escapeHtml(proj.title)}</h2>
              <p class="catalog-sub">${escapeHtml(proj.summary)}</p>
            </div>
          </header>
          <div class="catalog-body-wrap">
            <div class="catalog-page-inner">
              ${proj.image ? `<img class="catalog-detail-img" src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} preview">` : ''}
              <div class="catalog-results-row">
                ${proj.results.map((r) => `
                  <div class="catalog-result-stat">
                    <strong>${escapeHtml(r.metric)}</strong>
                    <span>${escapeHtml(r.label)}</span>
                  </div>
                `).join('')}
              </div>
              <div class="catalog-detail-cols">
                <div class="catalog-detail-box"><h4>Challenge</h4><p style="margin:0;font-size:14.5px;line-height:1.6;color:#50556D;">${escapeHtml(proj.challenge)}</p></div>
                <div class="catalog-detail-box"><h4>Approach</h4><p style="margin:0;font-size:14.5px;line-height:1.6;color:#50556D;">${escapeHtml(proj.approach)}</p></div>
                <div class="catalog-detail-box"><h4>Design &amp; Engineering</h4><p style="margin:0;font-size:14.5px;line-height:1.6;color:#50556D;">${escapeHtml(proj.design)} ${escapeHtml(proj.development)}</p></div>
              </div>
              <div class="catalog-tags" style="margin-top:20px;">
                ${proj.tech.map((t) => `<span class="catalog-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="catalog-cta-bar">
                <div>
                  <strong style="font-size:17px;">Impact</strong>
                  <p style="margin:4px 0 0;font-size:13.5px;color:rgba(255,255,255,.8);">${escapeHtml(proj.impact)}</p>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  ${proj.liveUrl ? `<a class="btn btn-red" href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer">Visit Live Site ↗</a>` : ''}
                  <button type="button" class="btn btn-ghost" data-proj-inquire="${escapeHtml(proj.title)}">Start Similar Project</button>
                </div>
              </div>
            </div>
          </div>
        `;
    return;
  }

  const filtered = activePortfolioCat === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activePortfolioCat);

  portfolioDrawerBody.innerHTML = `
        <header class="catalog-page-hero">
          <div class="catalog-page-inner">
            <div class="catalog-hero-top">
              <button type="button" class="catalog-close" data-close-portfolio="true" aria-label="Close portfolio archive">← Back to site</button>
            </div>
            <h2 class="catalog-title">Selected builds, case studies &amp; live platforms.</h2>
            <p class="catalog-sub">14 detailed client builds and 4 live production deployments across e-commerce, company platforms, portals, and portfolios.</p>
            <div class="catalog-jump-row" role="tablist" aria-label="Filter projects by category">
              ${PORTFOLIO_CATS.map((cat) => `
                <button type="button" class="catalog-jump-pill ${activePortfolioCat === cat ? 'is-active' : ''}" data-proj-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
              `).join('')}
            </div>
          </div>
        </header>
        <div class="catalog-body-wrap">
          <div class="catalog-page-inner">
            <div class="catalog-grid">
              ${filtered.map((proj) => `
                <article class="catalog-card">
                  <div class="catalog-card-thumb">
                    ${proj.image
      ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} preview" loading="lazy">`
      : `<div class="catalog-card-placeholder"><span>${escapeHtml(proj.category)} · ${escapeHtml(proj.year)}</span><strong>${escapeHtml(proj.title)}</strong></div>`
    }
                  </div>
                  <div class="catalog-card-body">
                    <span class="catalog-card-meta">${escapeHtml(proj.category)} · ${escapeHtml(proj.year)}</span>
                    <h3 class="catalog-card-title">${escapeHtml(proj.title)}</h3>
                    <p class="catalog-card-desc">${escapeHtml(proj.summary)}</p>
                    <div class="catalog-tags">
                      ${proj.tags.map((t) => `<span class="catalog-tag">${escapeHtml(t)}</span>`).join('')}
                    </div>
                    <div class="catalog-card-actions">
                      <button type="button" class="catalog-link-btn" data-open-project-detail="${escapeHtml(proj.slug)}">CASE STUDY →</button>
                      ${proj.liveUrl
      ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="catalog-link-btn" style="color:var(--red);">LIVE ↗</a>`
      : `<span class="catalog-tag">${escapeHtml(proj.industry)}</span>`
    }
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>

            <div style="margin-top:4px;">
              <a href="/AboutUs" style="display:inline-flex;align-items:center;gap:8px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#fff;text-decoration:none;border-bottom:1.5px solid rgba(255,255,255,.6);padding-bottom:4px;">
                LEARN MORE ABOUT US <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      `;
}

function openPortfolioDrawer(slug = null) {
  lastPortfolioTrigger = document.activeElement;
  activeProjectSlug = slug;
  renderPortfolioDrawer();
  portfolioDrawer.inert = false;
  portfolioDrawer.classList.add('open');
  portfolioDrawer.scrollTop = 0;
  portfolioDrawer.querySelector('[data-close-portfolio]')?.focus();
}

function closePortfolioDrawer() {
  portfolioDrawer.classList.remove('open');
  portfolioDrawer.inert = true;
  if (lastPortfolioTrigger && typeof lastPortfolioTrigger.focus === 'function') {
    lastPortfolioTrigger.focus();
  }
  lastPortfolioTrigger = null;
}

document.querySelector('#openPortfolioArchive')?.addEventListener('click', () => openPortfolioDrawer());
document.querySelectorAll('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', () => openPortfolioDrawer(btn.getAttribute('data-open-project')));
});
portfolioDrawer.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-portfolio]')) {
    closePortfolioDrawer();
    return;
  }
  const catBtn = e.target.closest('[data-proj-cat]');
  if (catBtn) {
    activePortfolioCat = catBtn.getAttribute('data-proj-cat');
    activeProjectSlug = null;
    renderPortfolioDrawer();
    return;
  }
  const detailBtn = e.target.closest('[data-open-project-detail]');
  if (detailBtn) {
    activeProjectSlug = detailBtn.getAttribute('data-open-project-detail');
    renderPortfolioDrawer();
    portfolioDrawer.scrollTop = 0;
    return;
  }
  if (e.target.closest('[data-proj-back]')) {
    activeProjectSlug = null;
    renderPortfolioDrawer();
    portfolioDrawer.scrollTop = 0;
    return;
  }
  const inquireBtn = e.target.closest('[data-proj-inquire]');
  if (inquireBtn) {
    closePortfolioDrawer();
    const modalTrigger = document.querySelector('[data-open-modal="true"]');
    if (modalTrigger) modalTrigger.click();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || isModalOpen()) return;
  if (isServicesOpen()) {
    e.preventDefault();
    closeServicesDrawer();
  } else if (isPortfolioOpen()) {
    e.preventDefault();
    closePortfolioDrawer();
  }
});
