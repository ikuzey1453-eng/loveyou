/* ======================================================
   script.js — Premium Romantik Sürpriz Sitesi
   Tüm etkileşimler, animasyonlar ve efektler
   ====================================================== */

/* ===================== KONFİGÜRASYON ===================== */

// İlişki başlangıç tarihi (gg mm yyyy ss)
const RELATIONSHIP_START = new Date('2026-03-05T00:00:00');

// Hero fotoğrafı
const HERO_PHOTO = 'fotograflar/hero.jpg';

// Galeri fotoğrafları (fotograflar/ klasörüne koyun)
const PHOTO_FILES = [
  'fotograflar/1.jpg',
  'fotograflar/2.jpg',
  'fotograflar/3.jpg',
  'fotograflar/4.jpg',
];

// Galeri başlıkları
const PHOTO_CAPTIONS = [
  'İlk Günümüz',
  'Mutlu Anımız',
  'Birlikte Gülen',
  'Özel Anımız',
];

/* ===================== ROMANTİK CÜMLELER ===================== */

const ROMANTIC_REASONS = [
  'Gülüşün dünyanın en güzel manzarası.',
  'Gözlerine her baktığımda kayboluyorum.',
  'Sesin duyduğum en huzurlu melodi.',
  'Sen varken her şey daha anlamlı.',
  'En zor anımda bile beni güldürebiliyorsun.',
  'Seninle geçen her saniye özel.',
  'Kalbin o kadar güzel ki, insanlığa inancım tazeleniyor.',
  'Seninle uyumak dünyanın en huzurlu hissi.',
  'Bana kendimi özel hissettiriyorsun.',
  'Hayal kurmayı seninle yeniden sevdim.',
  'Her halin ayrı güzel, ama en çok mutluyken güzel.',
  'Beni olduğum gibi kabul eden tek insansın.',
  'Seninle geleceği hayal etmek çok güzel.',
  'Ellerini tutmak dünyanın en doğal hissi.',
  'Sen benim ilham kaynağımsın.',
  'Küçük şeylerden mutlu olmayı senden öğrendim.',
  'Seninle her gün yeni bir macera.',
  'Sana sarılırken kendimi evimde hissediyorum.',
  'Dürüstlüğün ve açık yürekliliğin hayranlık uyandırıcı.',
  'Seni sevmek hayatıma en güzel armağan.',
  'Birlikte geçirdiğimiz her anı bir kere daha yaşamak isterim.',
  'Seninle yaşlanmayı hayal etmek bile güzel.',
  'İçtenliğin ve samimiyetin her şeyden değerli.',
  'Seni düşünürken geçen zaman asla kayıp değil.',
  'Beraber sessiz kalabilmek bile seninle çok kıymetli.',
  'Senin için en iyisini istemek benim en doğal içgüdüm.',
  'Gülünce gözlerinin içi gülüyor, işte o an bittiğim an.',
  'Senin sevgin beni daha iyi bir insan yapıyor.',
  'Her sabah seni düşünerek uyanmak en büyük motivasyonum.',
  'Bana verdiğin güven sayesinde kendimle barışığım.',
];

/* ===================== YAZILAR ===================== */

const HERO_TITLE = 'İyi ki hayatımdasın.';
const HERO_PARAGRAPH = 'Seninle tanıştığım gün, hayatımın en güzel sayfası açıldı. Her geçen gün sana olan sevgim büyüyor, her anımız daha da değerleniyor. İyi ki varsın, iyi ki benimsin.';
const SURPRISE_MESSAGE = 'İlk 4 ayımız belki sadece bir başlangıç... Ben daha nice ayları, yılları ve güzel anıları seninle yaşamak istiyorum. İyi ki varsın. Seni çok seviyorum. ❤️';

/* ======================================================
   1. YILDIZLI ARKAPLAN (GPU hızlandırmalı)
   ====================================================== */

(function createStars() {
  const container = document.getElementById('stars-container');
  if (!container) return;
  const count = 200;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = 1 + Math.random() * 2.5;
    star.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      width:${size}px;
      height:${size}px;
      animation-duration:${2 + Math.random() * 4}s;
      animation-delay:${Math.random() * 4}s;
    `;
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
})();

/* ======================================================
   2. UÇAN KALPLER (arka plan)
   ====================================================== */

(function createFloatingHearts() {
  const symbols = ['❤️', '💕', '💖', '💗', '💝'];
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = symbols[i % symbols.length];
    el.style.cssText = `
      left:${5 + Math.random() * 90}%;
      top:${5 + Math.random() * 90}%;
      font-size:${16 + Math.random() * 28}px;
      animation-duration:${5 + Math.random() * 5}s;
      animation-delay:${Math.random() * 5}s;
    `;
    document.body.appendChild(el);
  }
})();

/* ======================================================
   3. AÇILIŞ EKRANI — SİNEMATİK GEÇİŞ + MÜZİK
   ====================================================== */

const splash = document.getElementById('splash-screen');
const splashBtn = document.getElementById('surprise-btn');
const mainContent = document.getElementById('main-content');
const audioEl = document.getElementById('love-song');

splashBtn.addEventListener('click', function () {
  splash.classList.add('hidden');
  mainContent.classList.add('visible');

  // Müziği yumuşak fade-in ile başlat
  if (audioEl) {
    audioEl.volume = 0;
    audioEl.currentTime = 0;
    audioEl.play().catch(function () {});
    let fadeVal = 0;
    const fadeTarget = 0.7;
    const fadeStep = fadeTarget / 40;
    const fadeInterval = setInterval(function () {
      fadeVal = Math.min(fadeTarget, fadeVal + fadeStep);
      audioEl.volume = fadeVal;
      if (fadeVal >= fadeTarget) clearInterval(fadeInterval);
    }, 50);
  }

  setTimeout(startTypewriter, 1100);
  setTimeout(startCounter, 1300);
  setTimeout(buildGallery, 700);
});

/* ======================================================
   4. DAKTİLO EFEKTİ (imleçli)
   ====================================================== */

function typeWriter(el, text, speed, cb) {
  let i = 0;
  el.innerHTML = '';
  el.style.visibility = 'visible';

  const cursorEl = document.createElement('span');
  cursorEl.className = 'cursor';
  el.appendChild(cursorEl);

  function tick() {
    if (i < text.length) {
      el.insertBefore(document.createTextNode(text.charAt(i)), cursorEl);
      i++;
      setTimeout(tick, speed);
    } else if (cb) {
      cb();
    }
  }
  tick();
}

function startTypewriter() {
  const titleEl = document.getElementById('hero-title');
  const textEl = document.getElementById('hero-text');
  if (!titleEl || !textEl) return;

  typeWriter(titleEl, HERO_TITLE, 65, function () {
    setTimeout(function () {
      typeWriter(textEl, HERO_PARAGRAPH, 28);
    }, 500);
  });
}

/* ======================================================
   5. GALERİ — POLAROİD KARTLAR
   ====================================================== */

function buildGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = '';

  PHOTO_FILES.forEach(function (src, index) {
    const card = document.createElement('div');
    card.className = 'gallery-card';

    // Rastgele eğim
    const tilt = (Math.random() - 0.5) * 5;
    card.style.setProperty('--tilt', tilt + 'deg');

    const img = document.createElement('img');
    img.src = src;
    img.alt = PHOTO_CAPTIONS[index] || 'Fotoğraf ' + (index + 1);
    img.loading = 'lazy';

    // Hata durumunda placeholder
    img.onerror = function () {
      this.style.background = 'linear-gradient(135deg, #2a1035, #1a0030)';
      this.style.objectFit = 'none';
      this.alt = 'Fotoğraf yüklenemedi';
    };

    const caption = document.createElement('div');
    caption.className = 'polaroid-caption';
    caption.textContent = PHOTO_CAPTIONS[index] || 'Anı ' + (index + 1);

    card.appendChild(img);
    card.appendChild(caption);

    // Lightbox
    card.addEventListener('click', function () {
      openLightbox(img.src, img.alt);
    });

    grid.appendChild(card);
  });
}

/* ======================================================
   6. LIGHTBOX
   ====================================================== */

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

/* ======================================================
   7. ZAMAN ÇİZELGESİ — SCROLL AÇILIMI
   ====================================================== */

(function observeTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay')) || 0;
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

  items.forEach(function (item) { obs.observe(item); });
})();

/* ======================================================
   8. SAYAÇ — ANİMASYONLU RAKAMLAR
   ====================================================== */

let counterInterval;

function pad(n) { return String(n).padStart(2, '0'); }

function updateCounter() {
  const diff = Math.max(0, Date.now() - RELATIONSHIP_START.getTime());
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;

  animateNumber('days', pad(days));
  animateNumber('hours', pad(hours));
  animateNumber('minutes', pad(mins));
  animateNumber('seconds', pad(secs));
}

const prevValues = { days: '', hours: '', minutes: '', seconds: '' };

function animateNumber(id, val) {
  const el = document.getElementById(id);
  if (!el) return;

  if (prevValues[id] !== val) {
    prevValues[id] = val;
    el.textContent = val;
    el.classList.remove('bump');
    // Force reflow
    void el.offsetWidth;
    el.classList.add('bump');
  }
}

function startCounter() {
  updateCounter();
  counterInterval = setInterval(updateCounter, 1000);
}

/* ======================================================
   9. NEDEN SENİ SEVİYORUM
   ====================================================== */

const reasonBtn = document.getElementById('reason-btn');
const reasonText = document.getElementById('reason-text');
const reasonIcon = document.getElementById('reason-icon');
let currentReason = -1;

const animClasses = ['slide-left', 'slide-up', 'zoom-in', 'rotate-in'];

function getRandomReason() {
  let idx;
  do {
    idx = Math.floor(Math.random() * ROMANTIC_REASONS.length);
  } while (idx === currentReason && ROMANTIC_REASONS.length > 1);
  currentReason = idx;
  return ROMANTIC_REASONS[idx];
}

if (reasonBtn) {
  reasonBtn.addEventListener('click', function () {
    // Fade out
    reasonText.classList.add('fade');

    setTimeout(function () {
      const reason = getRandomReason();

      // Rastgele ikon değiştir
      const icons = ['💖', '💗', '💕', '🥰', '💝', '✨'];
      if (reasonIcon) {
        reasonIcon.textContent = icons[Math.floor(Math.random() * icons.length)];
        reasonIcon.style.animation = 'none';
        void reasonIcon.offsetWidth;
        reasonIcon.style.animation = 'iconPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      }

      reasonText.textContent = '“' + reason + '”';

      // Rastgele animasyon sınıfı
      const cls = animClasses[Math.floor(Math.random() * animClasses.length)];
      reasonText.className = 'reason-text ' + cls;
    }, 400);

    // Kalp yağmuru
    createHeartRain(20);
  });
}

/* ======================================================
   10. KALP YAĞMURU (gelişmiş fizik)
   ====================================================== */

function createHeartRain(count) {
  count = count || 25;
  const symbols = ['❤️', '💕', '💖', '💗', '💝', '🥰'];
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'heart-rain';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const drift = (Math.random() - 0.5) * 80;
    el.style.cssText = `
      left:${Math.random() * 100}%;
      font-size:${14 + Math.random() * 20}px;
      animation-duration:${2.5 + Math.random() * 3}s;
      animation-delay:${Math.random() * 0.6}s;
      --drift:${drift}px;
    `;
    frag.appendChild(el);
  }

  document.body.appendChild(frag);

  // Temizlik
  setTimeout(function () {
    const hearts = document.querySelectorAll('.heart-rain');
    hearts.forEach(function (h) {
      if (h.parentNode) h.parentNode.removeChild(h);
    });
  }, 6000);
}

/* ======================================================
   11. SÜRPRİZ — HARF HARF YAZI + KONFETİ + FİNAL
   ====================================================== */

const surpriseSection = document.getElementById('surprise');
const surpriseTextEl = document.getElementById('surprise-text');
const confettiCanvas = document.getElementById('confetti-canvas');
const finalMessage = document.getElementById('final-message');
let surpriseRevealed = false;
let confettiAnimId = null;

function revealSurprise() {
  if (surpriseRevealed) return;
  surpriseRevealed = true;

  if (!surpriseTextEl) return;
  surpriseTextEl.textContent = '';
  surpriseTextEl.style.visibility = 'visible';

  // Tipwriter imleci
  const cursorEl = document.createElement('span');
  cursorEl.className = 'cursor';
  surpriseTextEl.appendChild(cursorEl);

  const text = SURPRISE_MESSAGE;
  let i = 0;

  function tick() {
    if (i < text.length) {
      surpriseTextEl.insertBefore(document.createTextNode(text.charAt(i)), cursorEl);
      i++;
      setTimeout(tick, 35);
    } else {
      // İmleci kaldır
      if (cursorEl.parentNode) cursorEl.parentNode.removeChild(cursorEl);

      // Konfeti + kalp yağmuru
      startConfetti();
      createHeartRain(60);

      // Final mesajı
      setTimeout(function () {
        if (finalMessage) finalMessage.classList.add('visible');
        setTimeout(function () {
          startConfetti();
          createHeartRain(40);
        }, 1500);
      }, 800);
    }
  }
  tick();
}

/* ======================================================
   13. KONFETİ + HAVAI FİŞEK (Canvas)
   ====================================================== */

const ctx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
let confettiPieces = [];
let confettiRunning = false;

function resizeConfettiCanvas() {
  if (!confettiCanvas) return;
  const rect = confettiCanvas.parentElement.getBoundingClientRect();
  confettiCanvas.width = rect.width;
  confettiCanvas.height = rect.height;
}

if (confettiCanvas) {
  window.addEventListener('resize', resizeConfettiCanvas);
}

function startConfetti() {
  if (!ctx || !confettiCanvas) return;

  resizeConfettiCanvas();

  confettiPieces = [];
  const colors = ['#ff6b9d', '#c084fc', '#f43f5e', '#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#fb923c', '#a78bfa', '#6ee7b7'];

  // Normal konfeti
  for (let i = 0; i < 150; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: 4 + Math.random() * 8,
      h: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 2,
      r: Math.random() * 360,
      rs: (Math.random() - 0.5) * 10,
      o: 0.7 + Math.random() * 0.3,
      type: 'rect',
    });
  }

  // Kalp şeklinde parçacıklar
  for (let i = 0; i < 50; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: 8 + Math.random() * 6,
      h: 8 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 1.5 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 3,
      r: Math.random() * 360,
      rs: (Math.random() - 0.5) * 6,
      o: 0.8 + Math.random() * 0.2,
      type: 'heart',
    });
  }

  confettiRunning = true;
  animateConfetti();
}

function drawHeartPath(x, y, size) {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + s / 3);
  ctx.bezierCurveTo(x - s, y - s / 2, x - s / 2, y - s, x, y - s / 3);
  ctx.bezierCurveTo(x + s / 2, y - s, x + s, y - s / 2, x, y + s / 3);
  ctx.closePath();
}

function animateConfetti() {
  if (!confettiRunning || !ctx || !confettiCanvas) return;

  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  let anyAlive = false;

  for (const p of confettiPieces) {
    p.y += p.vy;
    p.x += p.vx;
    p.r += p.rs;

    if (p.y < confettiCanvas.height + 30) {
      anyAlive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.r * Math.PI) / 180);
      ctx.globalAlpha = p.o;
      ctx.fillStyle = p.color;

      if (p.type === 'heart') {
        drawHeartPath(0, 0, p.w);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    }
  }

  if (anyAlive) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
  }
}

/* ======================================================
   14. SÜRPRİZ BÖLÜMÜNÜ TETİKLE
   ====================================================== */

(function initSurpriseObserver() {
  if (!surpriseSection) return;

  const obs = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting && !surpriseRevealed) {
        revealSurprise();
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.25 });

  obs.observe(surpriseSection);
})();

/* ======================================================
   15. MOUSE İZİ — KALPLER (kaliteli)
   ====================================================== */

(function initMouseHearts() {
  let throttle = 0;
  const hearts = ['❤️', '💕', '💖', '💗'];

  document.addEventListener('mousemove', function (e) {
    throttle++;
    if (throttle % 4 !== 0) return;

    const el = document.createElement('div');
    el.className = 'mouse-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.cssText = `
      left:${e.clientX}px;
      top:${e.clientY}px;
      --size:${14 + Math.random() * 18}px;
      --tx:${(Math.random() - 0.5) * 80}px;
      --ty:${-(40 + Math.random() * 60)}px;
    `;
    document.body.appendChild(el);

    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1500);
  });

  // Touch için
  document.addEventListener('touchmove', function (e) {
    const touch = e.touches[0];
    if (!touch) return;
    throttle++;
    if (throttle % 4 !== 0) return;

    const el = document.createElement('div');
    el.className = 'mouse-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.cssText = `
      left:${touch.clientX}px;
      top:${touch.clientY}px;
      --size:${14 + Math.random() * 18}px;
      --tx:${(Math.random() - 0.5) * 80}px;
      --ty:${-(40 + Math.random() * 60)}px;
    `;
    document.body.appendChild(el);

    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1500);
  }, { passive: true });
})();

/* ======================================================
   16. SCROLL — BÖLÜM FADE-IN
   ====================================================== */

(function initScrollFade() {
  const sections = document.querySelectorAll('.section');
  if (!sections.length) return;

  sections.forEach(function (s) { s.classList.add('fade-in'); });

  const obs = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  sections.forEach(function (s) { obs.observe(s); });
})();
