/* Kotak hadiah + karakter kucing */
const Gift = {
  opened: false, lines: 0,
  open() {
    if (this.opened) return; this.opened = true;
    $("#gift").classList.add("opened"); Sound.sfx("open"); Sound.play();
    const r = $("#gift").getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .35;
    gsap.timeline()
      .to("#gift", { keyframes: { x: [-6, 6, -5, 5, -3, 0], easeEach: "none" }, duration: .55 })
      .to(".bow", { rotation: 10, scale: 1.15, yoyo: true, repeat: 1, duration: .2, transformOrigin: "50% 80%" }, "<")
      .call(() => FX.burst(cx, cy, 14), null, "<.1")
      .to("#title,#subtitle,#openBtn", { opacity: 0, y: -20, duration: .4, onComplete() { gsap.set("#title,#subtitle,#openBtn", { display: "none" }); } })
      .to(".g-lid", { y: -120, x: 46, rotation: 24, rotationX: -30, duration: .8, ease: "back.out(1.5)" }, "<.1")
      .fromTo(".g-light", { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: .6 }, "<.1")
      .call(() => { FX.burst(cx, cy, 40); FX.confetti(cx, cy); FX.rise("balloon", 7); FX.rise("heart", 14); }, null, "<.3")
      .to(".g-cat", { opacity: 1, y: -135, duration: 1, ease: "elastic.out(1,.55)" }, "-=.2")
      .to(".g-light", { opacity: .3, duration: .8 }, "<")
      .call(() => Cat.say(CONFIG.catSays[0]))
      .fromTo(".item", { y: -130, scale: 0, opacity: 0, rotation: () => rnd(-90, 90) }, { y: 0, scale: 1, opacity: 1, rotation: 0, stagger: .12, duration: .7, ease: "back.out(1.7)" }, "+=.3")
      .to("#actions", { opacity: 1, y: 0, duration: .5, onStart() { $("#actions").classList.add("on"); } })
      .call(() => Cat.idle());
  }
};

const Cat = {
  say(t) { const b = $("#bubble"); b.textContent = t; gsap.fromTo(b, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: "back.out(2)" }); },
  idle() { if (!REDUCED) gsap.to(".g-cat", { y: -145, duration: .9, yoyo: true, repeat: -1, ease: "sine.inOut" }); },
  react(e) {
    Sound.sfx("click"); const r = e.currentTarget.getBoundingClientRect();
    gsap.fromTo("#cat", { scaleY: .85, scaleX: 1.1 }, { scaleY: 1, scaleX: 1, duration: .7, ease: "elastic.out(1,.4)", transformOrigin: "50% 100%" });
    FX.burst(r.left + r.width / 2, r.top + 30, 10); this.say(CONFIG.catSays[++Gift.lines % CONFIG.catSays.length]);
  }
};
