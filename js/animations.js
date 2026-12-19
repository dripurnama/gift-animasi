/* Efek visual: partikel, ikon SVG, bunga, audio */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const Pal = ["#FFD6E5", "#FF82A9", "#E94D89", "#DCC7F5", "#FFF8ED", "#fff"];
const rnd = (a, b) => gsap.utils.random(a, b), pick = a => gsap.utils.random(a);
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

const FX = {
  layer: null, MAX: 140,
  init() { this.layer = $("#fx"); },
  make(html, size) {
    if (document.hidden || this.layer.childElementCount > this.MAX) return null;
    const e = document.createElement("i"); e.className = "p"; e.innerHTML = html; e.style.fontSize = size + "px";
    this.layer.appendChild(e); return e;
  },
  burst(x, y, n = 20) {
    n = REDUCED ? Math.ceil(n / 3) : n;
    for (let i = 0; i < n; i++) {
      const e = this.make(`<span style="color:${pick(Pal.slice(1, 5))}">${pick(["♥", "✦", "✿", "★"])}</span>`, rnd(10, 26)); if (!e) return;
      gsap.fromTo(e, { x, y, scale: 0 }, { x: x + rnd(-150, 150), y: y + rnd(-170, 60), scale: 1, rotation: rnd(-120, 120), duration: rnd(.7, 1.3), ease: "power2.out",
        onComplete: () => gsap.to(e, { opacity: 0, duration: .3, onComplete: () => e.remove() }) });
    }
  },
  confetti(x, y, n = 40) {
    n = REDUCED ? 8 : n;
    for (let i = 0; i < n; i++) {
      const e = this.make(`<span style="display:block;width:8px;height:12px;background:${pick(Pal.slice(0, 5))};border-radius:2px"></span>`, 12); if (!e) return;
      gsap.timeline({ onComplete: () => e.remove() })
        .fromTo(e, { x, y, rotation: 0 }, { x: x + rnd(-200, 200), y: y - rnd(120, 300), rotation: rnd(-360, 360), duration: .7, ease: "power2.out" })
        .to(e, { y: innerHeight + 30, x: "+=" + rnd(-60, 60), rotation: "+=360", duration: rnd(1.5, 2.6), ease: "power1.in" });
    }
  },
  rise(kind, n = 6) {
    n = REDUCED ? Math.ceil(n / 3) : n;
    for (let i = 0; i < n; i++) {
      const c = pick(Pal.slice(1, 4)), s = rnd(18, 44);
      const html = kind === "balloon" ? `<svg width="${s}" height="${s * 1.5}" viewBox="0 0 42 62"><ellipse cx="21" cy="22" rx="18" ry="21" fill="${c}"/><path d="M21 43l-4 6h8z" fill="${c}"/><path d="M21 49q-6 6 0 12" stroke="#fff" fill="none"/></svg>` : `<span style="color:${c}">♥</span>`;
      const e = this.make(html, s); if (!e) return; const x = rnd(0, innerWidth - 40);
      const sway = gsap.to(e, { x: x + rnd(-30, 30), duration: rnd(1, 2), yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.fromTo(e, { y: innerHeight + 80 }, { y: -140, duration: rnd(4.5, 8), delay: i * .15, ease: "none", onComplete: () => { sway.kill(); e.remove(); } });
    }
  }
};

const ICONS = {
  letter: `<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="38" rx="6" fill="#FF82A9"/><path d="M6 18l26 20 26-20" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M32 30c-6-6-12 1-6 6l6 5 6-5c6-5 0-12-6-6z" fill="#fff"/></svg>`,
  bouquet: `<svg viewBox="0 0 64 64"><path d="M32 60L18 30h28z" fill="#DCC7F5"/><circle cx="20" cy="22" r="9" fill="#FF82A9"/><circle cx="44" cy="22" r="9" fill="#E94D89"/><circle cx="32" cy="14" r="9" fill="#FFD6E5"/><circle cx="32" cy="14" r="3" fill="#FFD66B"/><circle cx="20" cy="22" r="3" fill="#FFD66B"/><circle cx="44" cy="22" r="3" fill="#FFD66B"/></svg>`,
  balloon: `<svg viewBox="0 0 64 64"><path d="M32 54C8 36 12 8 32 20 52 8 56 36 32 54z" fill="#E94D89"/><path d="M32 54l-5 6h10z" fill="#E94D89"/><path d="M20 18q4-4 8-2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  card: `<svg viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="36" rx="6" fill="#DCC7F5"/><rect x="8" y="26" width="48" height="8" fill="#fff"/><path d="M32 26v24" stroke="#E94D89" stroke-width="6"/><path d="M32 20c-6-8-14 2-6 6h12c8-4 0-14-6-6z" fill="#FF82A9"/></svg>`,
  star: `<svg viewBox="0 0 64 64"><path d="M32 6l7 17 18 2-14 12 5 18-16-10-16 10 5-18L7 25l18-2z" fill="#FFD66B" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`
};

function flowerSVG(type, c) {
  let h = "", mid = `<circle cx="50" cy="50" r="10" fill="#FFD66B"/>`;
  if (type === 0) for (let i = 0; i < 8; i++) h += `<ellipse class="petal" cx="50" cy="26" rx="8" ry="18" fill="${c}" transform="rotate(${i * 45} 50 50)"/>`;
  if (type === 1) for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; h += `<circle class="petal" cx="${50 + 20 * Math.sin(a)}" cy="${50 - 20 * Math.cos(a)}" r="14" fill="${c}"/>`; }
  if (type === 2) { h = `<path class="petal" d="M28 24Q26 62 50 68Q74 62 72 24L61 38 50 18 39 38Z" fill="${c}"/>`; mid = ""; }
  return `<svg viewBox="0 0 100 165"><path class="stem" pathLength="1" d="M50 60C50 100 46 135 50 165" stroke="#7bc79a" stroke-width="5" fill="none" stroke-linecap="round"/><path class="leaf" d="M49 125q-28-4-32-30 26 4 32 30" fill="#9edbb3"/><g class="head">${h}${mid}</g></svg>`;
}

const Sound = {
  ctx: null, muted: false, vol: .6, music: null,
  setup() { this.music = new Audio(CONFIG.musicFile); this.music.loop = true; this.music.addEventListener("error", () => { this.music = null; }, { once: true }); },
  tone(f, t, d = .22) {
    if (this.muted) return; this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), s = this.ctx.currentTime + t;
    o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.25 * this.vol + .0001, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(g).connect(this.ctx.destination); o.start(s); o.stop(s + d + .05);
  },
  sfx(n) { const m = { open: [523, 659, 784, 1047, 1319], click: [880, 1175], letter: [659, 784, 988], pop: [1047, 1319] }; (m[n] || []).forEach((f, i) => this.tone(f, i * .09)); },
  play() { if (this.music && !this.muted) { this.music.volume = this.vol * .5; this.music.play().catch(() => {}); } },
  toggle() { this.muted = !this.muted; if (this.music) this.muted ? this.music.pause() : this.play(); },
  setVol(v) { this.vol = +v; if (this.music) this.music.volume = this.vol * .5; }
};
