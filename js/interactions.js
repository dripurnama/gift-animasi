/* Modal, surat, bunga, finale, kursor */
const UI = {
  icon: (n, fb) => window.lucide ? `<i data-lucide="${n}"></i>` : fb,
  refresh() { window.lucide && lucide.createIcons(); },
  open(id) { $("#" + id).classList.add("open"); },
  close(id) { $("#" + id).classList.remove("open"); }
};

const Modal = {
  show(item, onExtra) {
    $("#mArt").innerHTML = ICONS[item.id]; $("#mTitle").textContent = item.title; $("#mText").textContent = item.text;
    const ex = $("#mExtra"); ex.hidden = !item.extra; ex.textContent = item.extra === "letter" ? "READ MY LETTER" : "A FLOWER FOR YOU"; ex.onclick = () => { UI.close("modal"); onExtra(item.extra); };
    UI.open("modal"); Sound.sfx("click");
    const art = "#mArt", a = { flip: { rotationY: 180 }, flipX: { rotationX: 180 }, grow: { scale: 0 }, rise: { y: 120, opacity: 0 }, spin: { rotation: -360, scale: 0 } }[item.anim];
    gsap.from(art, { ...a, duration: 1, ease: "back.out(1.4)" }); gsap.from("#modal .m", { scale: .8, opacity: 0, duration: .4, ease: "back.out(1.6)" });
    const r = $(art).getBoundingClientRect(); FX.burst(r.left + 60, r.top + 60, 16);
  }
};

const Letter = {
  fill() {
    $("#lTitle").textContent = CONFIG.letterTitle; $("#lTo").textContent = "Para: " + CONFIG.recipientName; $("#lMsg").textContent = CONFIG.letterMessage;
    $("#lClose").textContent = CONFIG.closingMessage; $("#lFrom").textContent = "— " + CONFIG.senderName; $("#lDate").textContent = CONFIG.letterDate; $("#lDate").hidden = !CONFIG.letterDate;
  },
  open() {
    UI.open("letterOv"); Sound.sfx("letter");
    gsap.set(".paper", { autoAlpha: 0 }); gsap.set(".env", { autoAlpha: 1, y: 0 }); gsap.set(".flap", { rotationX: 0, zIndex: 3 }); gsap.set(".mini", { y: 0 });
    gsap.timeline()
      .from(".env", { y: 80, scale: .6, autoAlpha: 0, duration: .6, ease: "back.out(1.6)" })
      .to(".flap", { rotationX: 180, zIndex: 0, duration: .6, ease: "power2.inOut" })
      .to(".mini", { y: -90, duration: .6 })
      .to(".env", { y: 260, autoAlpha: 0, duration: .5 }, "+=.2")
      .fromTo(".paper", { y: 60, scale: .9, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .7, ease: "back.out(1.4)" }, "<.1")
      .call(() => FX.rise("heart", 16), null, "<");
  }
};

const Flower = {
  build(el, cols, small) { el.innerHTML = cols.map((c, i) => flowerSVG(i % 3, c)).join(""); },
  open() {
    UI.open("flowerOv"); Sound.sfx("pop"); const tl = gsap.timeline();
    gsap.set("#flMsg", { opacity: 0 });
    $$("#flRow svg").forEach((s, i) => {
      const t = i * .45, pet = $$(".petal", s);
      gsap.set($(".stem", s), { strokeDashoffset: 1 }); gsap.set($(".leaf", s), { scale: 0, svgOrigin: "50 125" }); gsap.set(pet, { scale: 0, svgOrigin: "50 50" });
      tl.to($(".stem", s), { strokeDashoffset: 0, duration: 1.1, ease: "power1.out" }, t).to($(".leaf", s), { scale: 1, duration: .5, ease: "back.out(2)" }, t + .6)
        .to(pet, { scale: 1, stagger: .08, duration: .5, ease: "back.out(2)" }, t + 1)
        .call(() => { const r = s.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + 30, 8); }, null, t + 1.5);
    });
    tl.to("#flMsg", { opacity: 1, y: 0, duration: .6 });
  }
};

const Finale = {
  show() {
    UI.open("finale"); Sound.sfx("open"); const t = $("#finTitle");
    t.innerHTML = [..."YOU ARE SOMEONE SPECIAL 💗"].map(c => `<span>${c}</span>`).join("");
    gsap.from("#finTitle span", { y: 30, opacity: 0, stagger: .04, duration: .5, ease: "back.out(2)" });
    gsap.from("#finFl svg", { y: 80, opacity: 0, stagger: .15, duration: .8, ease: "back.out(1.6)" });
    gsap.from("#finName,#finMsg,#finale .row", { opacity: 0, y: 20, stagger: .25, delay: 1.2, duration: .6 });
    FX.rise("heart", 18); FX.confetti(innerWidth / 2, innerHeight / 2);
  }
};

const Pointer = {
  init() {
    const bg = $("#bg"); let last = 0;
    ["♥", "✦", "✿", "★", "♥", "✦", "✿", "♥", "★", "✦", "♥", "✿"].forEach((g, i) => {
      const s = document.createElement("span"); s.textContent = g; s.dataset.d = rnd(8, 30);
      Object.assign(s.style, { left: rnd(2, 95) + "%", top: rnd(2, 92) + "%", fontSize: rnd(16, 38) + "px", animationDelay: -rnd(0, 7) + "s" }); bg.appendChild(s);
    });
    const qx = gsap.quickTo(bg, "x", { duration: .8 }), qy = gsap.quickTo(bg, "y", { duration: .8 }), tilt = $("#tilt");
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || REDUCED) return;
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; qx(-nx * 30); qy(-ny * 30);
      gsap.to(tilt, { rotationY: nx * 22, rotationX: -ny * 16, duration: .6 });
      if (e.timeStamp - last > 60) { last = e.timeStamp; const p = FX.make(`<span style="color:var(--rose)">✦</span>`, 12); if (p) gsap.fromTo(p, { x: e.clientX, y: e.clientY }, { y: e.clientY + 26, opacity: 0, duration: .7, onComplete: () => p.remove() }); }
    }, { passive: true });
    addEventListener("pointerdown", e => { if (!e.target.closest("button,input,.gift")) FX.burst(e.clientX, e.clientY, e.pointerType === "touch" ? 6 : 8); }, { passive: true });
  }
};
