// --- CONFIGURATION ---
const CONFIG = {
  name: "Sushree",
  birthday: "2026-07-23T00:00:00",
  memories: [
    { year: "2019", title: "The Beginning", caption: "The night the stars first aligned." },
    { year: "2020", title: "Golden Hour", caption: "Laughter that lit up every room." },
    { year: "2021", title: "Rain & Chai", caption: "Ordinary moments made extraordinary." },
    { year: "2022", title: "Sea Song", caption: "Whispers of the ocean, held in a smile." },
    { year: "2023", title: "Firelight", caption: "Warmth from a thousand tiny sparks." },
    { year: "2024", title: "Constellations", caption: "You became a sky I could read." },
    { year: "2025", title: "This Year", caption: "Everything, finally, in its right place." }
  ],
  wishes: [
    "May your days be gilded with light.",
    "You are the poem I forgot I was writing.",
    "A universe of joy — all for you.",
    "Bloom in every language of love.",
    "Wherever you go, may kindness follow.",
    "The world is softer because of you."
  ],
  // --- CHAPTER IV: LOCAL IMAGES CONFIGURATION ---
  photos: [
    { src: "images/photo1_3x4.jpg",  ratio: "3/4"  },
    { src: "images/photo2_3x4.jpg",  ratio: "3/4"  },
    { src: "images/photo3_9x16.jpg", ratio: "9/16" },
    { src: "images/photo4_1x1.jpg",  ratio: "1/1"  },
    { src: "images/photo5_3x4.jpg",  ratio: "3/4"  },
    { src: "images/photo6_3x4.jpg",  ratio: "3/4"  },
    { src: "images/photo7_4x3.jpg",  ratio: "4/3"  }
  ],
  roseMessages: [
    "Your smile turns ordinary days into poetry.",
    "In a world full of noise, your presence is soft music.",
    "Every memory with you feels like a gentle breeze.",
    "You bring warmth to the coldest nights.",
    "Like a rose, you bloom with grace in every season.",
    "Forever grateful for the light you bring into my world."
  ],
  gifts: [
    { label: "A Message", content: "You are, quietly and completely, my favourite person." },
    { label: "A Memory", content: "That evening on the terrace — the sky bled gold and you laughed like you'd invented joy." },
    { label: "A Promise", content: "To keep making ordinary days feel like ceremonies." },
    { label: "A Wish", content: "That every year finds you softer, braver, and more loved than the last." }
  ]
};

// --- INITIALIZE LENIS SMOOTH SCROLL ---
const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// --- SCROLL PROGRESS BAR ---
window.addEventListener('scroll', () => {
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / totalHeight) * 100;
  document.getElementById('progressBar').style.width = progress + '%';
});

// --- AMBIENT PARTICLES ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedY = Math.random() * 0.4 + 0.1;
    this.opacity = Math.random() * 0.7 + 0.3;
  }
  update() {
    this.y -= this.speedY;
    if (this.y < 0) this.reset();
  }
  draw() {
    ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < 35; i++) particles.push(new Particle());
function renderParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(renderParticles);
}
renderParticles();

// --- GSAP SCENE 1 ANIMATION ---
gsap.registerPlugin(ScrollTrigger);
gsap.to('.s1-line', { opacity: 1, y: 0, stagger: 1, duration: 1.5, ease: 'power2.out' });

// --- SCENE 3: REALISTIC ENVELOPE OPENING ---
const envelopeBtn = document.getElementById('envelopeBtn');
envelopeBtn.addEventListener('click', () => {
  envelopeBtn.classList.add('open');
  setTimeout(() => {
    showModal(`
      <h3 class="serif gold-text" style="font-size: 1.8rem;">Dearest ${CONFIG.name},</h3>
      <p style="margin-top: 1rem; line-height: 1.6; color: #ddd;">
        If the stars ever wrote letters, they would begin, exactly, like this — with your name.
      </p>
      <p class="cursive gold-text" style="font-size: 1.8rem; margin-top: 1rem; text-align: right;">— Yours, always.</p>
    `);
    confetti({ particleCount: 50, spread: 70 });
  }, 600);
});

// --- SCENE 4: DYNAMIC 7-PHOTO GALLERY (MASONRY) ---
const photoGrid = document.getElementById('photoGrid');
CONFIG.photos.forEach(item => {
  const src = typeof item === 'string' ? item : item.src;
  const ratio = typeof item === 'object' && item.ratio ? item.ratio : '3/4';

  const wrapper = document.createElement('div');
  wrapper.className = 'photo-item-wrapper';

  const card = document.createElement('div');
  card.className = 'photo-thumb';
  card.style.backgroundImage = `url('${src}')`;
  card.style.aspectRatio = ratio;

  card.onclick = () => showModal(`
    <img src="${src}" style="width: 100%; max-height: 75vh; object-fit: contain; border-radius: 12px; border: 2px solid var(--gold);" />
  `);

  wrapper.appendChild(card);
  photoGrid.appendChild(wrapper);
});

// --- SCENE 5: TIMELINE ---
const timelineContainer = document.getElementById('timelineContainer');
CONFIG.memories.forEach(m => {
  const card = document.createElement('div');
  card.className = 'timeline-card';
  card.innerHTML = `
    <div class="timeline-year">${m.year}</div>
    <div class="timeline-title">${m.title}</div>
    <div class="timeline-caption">${m.caption}</div>
  `;
  timelineContainer.appendChild(card);
});

// --- SCENE 6: MUSIC PLAYER ---
const vinyl = document.getElementById('vinyl');
const bgAudio = document.getElementById('bgAudio');
const musicStatus = document.getElementById('musicStatus');

vinyl.addEventListener('click', () => {
  if (bgAudio.paused) {
    bgAudio.play();
    vinyl.classList.add('playing');
    musicStatus.innerText = '[ Playing Soft Melody... ]';
  } else {
    bgAudio.pause();
    vinyl.classList.remove('playing');
    musicStatus.innerText = '[ Tap Vinyl to Play Melody ]';
  }
});

// --- SCENE 7: FLOATING ROSES ---
const roseGrid = document.getElementById('roseGrid');
const roseSvgGraphic = `
<svg class="rose-svg" viewBox="0 0 64 64" fill="none">
  <path d="M32 58C32 58 31 42 28 34C25 26 18 20 18 20" stroke="#2d5a27" stroke-width="3" stroke-linecap="round"/>
  <path d="M28 38C20 38 12 30 12 30C12 30 22 30 28 35Z" fill="#3a7033"/>
  <path d="M32 46C40 44 48 38 48 38C48 38 40 44 32 44Z" fill="#2d5a27"/>
  <circle cx="32" cy="22" r="16" fill="url(#roseGrad)"/>
  <path d="M32 10C24 10 20 16 20 22C20 28 26 32 32 32C38 32 44 28 44 22C44 16 40 10 32 10Z" fill="#ff4d8d"/>
  <path d="M32 14C28 14 24 18 26 22C28 26 32 28 32 28C32 28 36 26 38 22C40 18 36 14 32 14Z" fill="#ffd28a"/>
  <defs>
    <radialGradient id="roseGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 22) scale(16)">
      <stop stop-color="#ffb0c5"/>
      <stop offset="0.6" stop-color="#ff4d8d"/>
      <stop offset="1" stop-color="#8b0e2f"/>
    </radialGradient>
  </defs>
</svg>`;

CONFIG.roseMessages.forEach((msg, idx) => {
  const card = document.createElement('div');
  card.className = 'rose-card';
  card.innerHTML = `${roseSvgGraphic}<span class="rose-label">Rose 0${idx+1}</span>`;
  
  card.onclick = () => {
    showModal(`
      <div style="text-align: center;">
        <div style="margin-bottom: 1rem;">${roseSvgGraphic}</div>
        <span class="chapter-tag">Rose Message</span>
        <p class="serif italic gold-text" style="font-size: 1.4rem; margin-top: 0.8rem;">“${msg}”</p>
      </div>
    `);
    confetti({ particleCount: 35, spread: 50 });
  };
  roseGrid.appendChild(card);
});

// --- SCENE 8: WISHES ---
const wishContainer = document.getElementById('wishContainer');
CONFIG.wishes.forEach(w => {
  const bubble = document.createElement('div');
  bubble.className = 'wish-bubble';
  bubble.innerText = '✦ ' + w.split(' ')[0] + ' ' + w.split(' ')[1] + '...';
  bubble.onclick = () => showModal(`<p class="serif italic text-xl gold-text">“${w}”</p>`);
  wishContainer.appendChild(bubble);
});

// --- SCENE 9: ASTRONOMICAL S-U-S-H-R-E-E CONSTELLATION SVG ---
const svg = document.getElementById('constellationSvg');
svg.innerHTML = `
  <circle cx="400" cy="110" r="190" stroke="rgba(255,255,255,0.05)" stroke-width="1" fill="none" stroke-dasharray="4,4"/>
  <circle cx="400" cy="110" r="120" stroke="rgba(212,175,55,0.08)" stroke-width="1" fill="none"/>
  <line x1="50" y1="110" x2="750" y2="110" stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="3,6"/>

  <!-- S -->
  <line x1="60" y1="40" x2="110" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2" stroke-dasharray="2,2"/>
  <line x1="60" y1="40" x2="60" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="60" y1="90" x2="110" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="110" y1="90" x2="110" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="110" y1="140" x2="60" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2" stroke-dasharray="2,2"/>
  <circle cx="60" cy="40" r="4" fill="#FFF" class="star-point"/><text x="48" y="32" fill="rgba(255,255,255,0.5)" font-size="8">α-S</text>
  <circle cx="110" cy="40" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="60" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="110" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="110" cy="140" r="4" fill="#FFF" class="star-point"/>
  <circle cx="60" cy="140" r="3" fill="#FFE5A3" class="star-point"/>

  <!-- U -->
  <line x1="160" y1="40" x2="160" y2="120" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="160" y1="120" x2="190" y2="145" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="190" y1="145" x2="220" y2="120" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="220" y1="120" x2="220" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <circle cx="160" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="160" cy="120" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="190" cy="145" r="4.5" fill="#FFF" class="star-point"/><text x="182" y="160" fill="rgba(255,255,255,0.5)" font-size="8">β-U</text>
  <circle cx="220" cy="120" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="220" cy="40" r="3.5" fill="#FFF" class="star-point"/>

  <!-- S -->
  <line x1="270" y1="40" x2="320" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2" stroke-dasharray="2,2"/>
  <line x1="270" y1="40" x2="270" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="270" y1="90" x2="320" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="320" y1="90" x2="320" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="320" y1="140" x2="270" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2" stroke-dasharray="2,2"/>
  <circle cx="270" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="320" cy="40" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="270" cy="90" r="4" fill="#FFF" class="star-point"/>
  <circle cx="320" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="320" cy="140" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="270" cy="140" r="3" fill="#FFE5A3" class="star-point"/>

  <!-- H -->
  <line x1="370" y1="40" x2="370" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="370" y1="90" x2="420" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="420" y1="40" x2="420" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <circle cx="370" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="370" cy="90" r="4.5" fill="#FFF" class="star-point"/><text x="358" y="94" fill="rgba(255,255,255,0.5)" font-size="8">γ-H</text>
  <circle cx="370" cy="140" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="420" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="420" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="420" cy="140" r="3.5" fill="#FFF" class="star-point"/>

  <!-- R -->
  <line x1="470" y1="40" x2="470" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="470" y1="40" x2="515" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="515" y1="40" x2="515" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="515" y1="90" x2="470" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="470" y1="90" x2="515" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <circle cx="470" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="515" cy="40" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="515" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="470" cy="90" r="4" fill="#FFF" class="star-point"/>
  <circle cx="515" cy="140" r="4" fill="#FFF" class="star-point"/><text x="522" y="148" fill="rgba(255,255,255,0.5)" font-size="8">δ-R</text>

  <!-- E -->
  <line x1="565" y1="40" x2="565" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="565" y1="40" x2="610" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="565" y1="90" x2="600" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="565" y1="140" x2="610" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <circle cx="565" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="610" cy="40" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="565" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="600" cy="90" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="565" cy="140" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="610" cy="140" r="3" fill="#FFE5A3" class="star-point"/>

  <!-- E -->
  <line x1="660" y1="40" x2="660" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="660" y1="40" x2="705" y2="40" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="660" y1="90" x2="695" y2="90" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <line x1="660" y1="140" x2="705" y2="140" stroke="rgba(212,175,55,0.6)" stroke-width="1.2"/>
  <circle cx="660" cy="40" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="705" cy="40" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="660" cy="90" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="695" cy="90" r="3" fill="#FFE5A3" class="star-point"/>
  <circle cx="660" cy="140" r="3.5" fill="#FFF" class="star-point"/>
  <circle cx="705" cy="140" r="4.5" fill="#FFF" class="star-point"/><text x="712" y="148" fill="rgba(255,255,255,0.5)" font-size="8">ε-E</text>
`;

// --- SCENE 10: COUNTDOWN ---
const targetDate = new Date(CONFIG.birthday).getTime();
function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('countdownHeading').innerText = "The Day Is Here!";
    return;
  }

  document.getElementById('c-days').innerText = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
  document.getElementById('c-hours').innerText = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
  document.getElementById('c-mins').innerText = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
  document.getElementById('c-secs').innerText = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
}
setInterval(updateCountdown, 1000);

// --- SCENE 11: REALISTIC CAKE CANDLES ---
const candlesRow = document.getElementById('candlesRow');
for (let i = 0; i < 4; i++) {
  const candle = document.createElement('div');
  candle.className = 'real-candle';
  candle.innerHTML = `
    <div class="wick"></div>
    <div class="real-flame" id="flame-${i}"></div>
    <div id="smoke-${i}"></div>
  `;
  candle.onclick = () => blowCandle(i);
  candlesRow.appendChild(candle);
}

function blowCandle(i) {
  const flame = document.getElementById(`flame-${i}`);
  const smokeContainer = document.getElementById(`smoke-${i}`);
  if (!flame.classList.contains('extinguished')) {
    flame.classList.add('extinguished');
    smokeContainer.className = 'smoke';
    checkAllCandles();
  }
}

function checkAllCandles() {
  const activeFlames = document.querySelectorAll('.real-flame:not(.extinguished)');
  if (activeFlames.length === 0) {
    document.getElementById('cakeMsg').innerText = "Wish Made! 🎉";
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
  }
}

// --- SCENE 12: REALISTIC GIFTS ---
const giftsGrid = document.getElementById('giftsGrid');
CONFIG.gifts.forEach(g => {
  const box = document.createElement('div');
  box.className = 'real-gift-box';
  box.innerHTML = `
    <div class="gift-box-lid"></div>
    <div class="gift-bow"></div>
    <div class="gift-ribbon-v"></div>
    <div class="gift-ribbon-h"></div>
    <div class="gift-tag">${g.label}</div>
  `;
  box.onclick = () => showModal(`
    <span class="chapter-tag">${g.label}</span>
    <p class="serif italic gold-text mt-3" style="font-size: 1.4rem;">“${g.content}”</p>
  `);
  giftsGrid.appendChild(box);
});

// --- MODAL CONTROLLER ---
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
document.getElementById('closeModal').onclick = () => modal.style.display = 'none';

function showModal(htmlContent) {
  modalContent.innerHTML = htmlContent;
  modal.style.display = 'flex';
}
