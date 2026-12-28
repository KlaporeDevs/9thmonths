// stars
const stars = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.5 + .5;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.setProperty('--d', (Math.random() * 3 + 2) + 's');
  s.style.animationDelay = Math.random() * 3 + 's';
  stars.appendChild(s);
}

// floating hearts
const heartsBg = document.getElementById('heartsBg');
const heartChars = ['💗','💖','💕','💞','❤️','💘'];
for (let i = 0; i < 18; i++) {
  const h = document.createElement('div');
  h.className = 'heart-bg';
  h.textContent = heartChars[Math.floor(Math.random()*heartChars.length)];
  h.style.left = Math.random() * 100 + '%';
  h.style.fontSize = (Math.random() * 20 + 14) + 'px';
  h.style.setProperty('--t', (Math.random() * 8 + 9) + 's');
  h.style.animationDelay = Math.random() * 10 + 's';
  heartsBg.appendChild(h);
}

const fullText = "Happy 9th monthsary, my Wife.\n\nNine months of loving you from afar—and every single day has proved that distance is no match for what we have built. Long distance has tested us in ways people who get to hold each other every night never have to imagine. We have known the ache of missed moments, the weight of busy days and time zones, the frustration of bad signals or misunderstandings through a screen, and those quiet nights when all I wanted to do was pull you close and tell you everything was going to be okay.\n\nYet every challenge we have faced has shown me the exact same thing: we don't walk away when things get hard—we turn toward each other. When distance made things heavy, our patience made them lighter. When miscommunication or stress crept in, choosing honesty, grace, and softness over pride brought us right back to center. Our love hasn't just survived the hard days; it has been shaped and strengthened by them.\n\nYou are my calm, my home, and my favorite person to come back to at the end of every day, no matter how many miles sit between us. Thank you for choosing me again and again, for showing up even when you're tired, and for making nine months feel like just the beginning of something truly lasting.\n\nI love you endlessly—today, tomorrow, and for every month that brings us one step closer to closing the distance for good.\n\nHappy 9th monthsary, Wifey.";

let opened = false;
const envelope = document.getElementById('envelope');
const paper = document.getElementById('paper');
const typewriter = document.getElementById('typewriter');
const sig = document.getElementById('sig');
const images = document.getElementById('images');

function typeText(text, el, speed, cb) {
  let i = 0;
  el.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.color = 'var(--pink)';
  cursor.style.animation = 'pulse 1s infinite';
  el.appendChild(cursor);
  const interval = setInterval(() => {
    if (i < text.length) {
      cursor.before(document.createTextNode(text[i]));
      i++;
      const paperEl = document.getElementById('paper');
      if (paperEl) paperEl.scrollTop = paperEl.scrollHeight;
    } else {
      clearInterval(interval);
      cursor.remove();
      const paperEl = document.getElementById('paper');
      if (paperEl) paperEl.scrollTo({ top: 0, behavior: 'smooth' });
      if (cb) cb();
    }
  }, speed);
}

function burstHearts() {
  const burst = document.getElementById('burst');
  for (let i = 0; i < 24; i++) {
    const h = document.createElement('div');
    h.className = 'burst-heart';
    h.textContent = ['❤️','💖','💕','💗'][Math.floor(Math.random()*4)];
    const angle = (i / 24) * Math.PI * 2;
    const dist = 80 + Math.random() * 120;
    h.style.left = '50%';
    h.style.top = '50%';
    h.style.setProperty('--x', (Math.cos(angle) * dist) + 'px');
    h.style.setProperty('--y', (Math.sin(angle) * dist) + 'px');
    burst.appendChild(h);
    setTimeout(() => h.remove(), 1700);
  }
}

function confettiBurst() {
  const confetti = document.getElementById('confetti');
  const colors = ['#ff4fa3','#ff7aa2','#ffd97a','#ff9fc4','#fff'];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + '%';
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.setProperty('--dur', (Math.random() * 2 + 2.5) + 's');
    c.style.animationDelay = Math.random() * .6 + 's';
    c.style.transform = 'rotate(' + (Math.random()*360) + 'deg)';
    confetti.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

envelope.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  // 1. open flap
  envelope.classList.add('open');
  // 2. after flap opens, paper emerges (folded) and envelope hides
  setTimeout(() => {
    envelope.classList.add('hide');
    paper.classList.add('show'); // folded (scaleY small)
    paper.scrollTop = 0;
    setTimeout(() => { envelope.style.display = 'none'; }, 600);
  }, 800);
  // 3. unfold paper upward
  setTimeout(() => {
    paper.classList.add('unfold');
  }, 1400);
  // 4. typing
  setTimeout(() => {
    typeText(fullText, typewriter, 28, () => {
      sig.textContent = '— Forever yours 💗';
      burstHearts();
    });
    confettiBurst();
  }, 2300);
  // 5. show images after typing approx
  const typingDuration = fullText.length * 28 + 400;
  setTimeout(() => {
    images.classList.add('show');
  }, 2300 + typingDuration);
});

// image load handling
const imgFrames = Array.from(document.querySelectorAll('.img-frame'));
imgFrames.forEach(frame => {
  const img = frame.querySelector('img');
  const ph = frame.querySelector('.ph');
  if (img) {
    img.addEventListener('load', () => { if (ph) ph.style.display = 'none'; });
    img.addEventListener('error', () => { img.style.display = 'none'; if (ph) ph.style.display = 'flex'; });
  }
});

// music
let audioCtx = null, playing = false;
const melody = [523.25,587.33,659.25,523.25, 659.25,698.46,783.99,659.25,
                783.99,659.25,587.33,523.25, 587.33,523.25,493.88,523.25];
function playMusic() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  playing = true;
  let t = audioCtx.currentTime;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.08;
  gain.connect(audioCtx.destination);
  melody.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.6, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    osc.connect(g); g.connect(gain);
    osc.start(t); osc.stop(t + 0.6);
    t += 0.32;
  });
  const loop = setInterval(() => {
    if (!playing) { clearInterval(loop); return; }
    let tt = audioCtx.currentTime;
    const g2 = audioCtx.createGain();
    g2.gain.value = 0.08;
    g2.connect(audioCtx.destination);
    melody.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gg = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gg.gain.setValueAtTime(0, tt);
      gg.gain.linearRampToValueAtTime(0.6, tt + 0.05);
      gg.gain.exponentialRampToValueAtTime(0.001, tt + 0.55);
      osc.connect(gg); gg.connect(g2);
      osc.start(tt); osc.stop(tt + 0.6);
      tt += 0.32;
    });
  }, melody.length * 0.32 * 1000);
  window._musicLoop = loop;
}
function stopMusic() {
  playing = false;
  if (window._musicLoop) clearInterval(window._musicLoop);
}
document.getElementById('musicBtn').addEventListener('click', () => {
  if (playing) { stopMusic(); document.getElementById('musicBtn').textContent = '🎵'; }
  else { playMusic(); document.getElementById('musicBtn').textContent = '⏸'; }
});