/* Penghubung seluruh scene */
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.dataset.theme = CONFIG.theme;
  FX.init(); Sound.setup(); Pointer.init(); Letter.fill();
  $("#title").textContent = CONFIG.title; $("#subtitle").textContent = CONFIG.subtitle;
  $("#finName").textContent = CONFIG.recipientName; $("#finMsg").textContent = CONFIG.finalMessage; $("#flMsg").textContent = CONFIG.flowerMessage;
  Flower.build($("#flRow"), ["#FF82A9", "#DCC7F5", "#FFB3C9"]); Flower.build($("#finFl"), ["#E94D89", "#DCC7F5", "#FFD6E5"]);

  const found = new Set(), fin = $("#finalBtn");
  $("#items").innerHTML = CONFIG.items.map(i => `<button class="item glass" data-id="${i.id}" aria-label="${i.label}">${ICONS[i.id]}</button>`).join("");
  const extra = k => k === "letter" ? Letter.open() : Flower.open();
  $("#items").addEventListener("click", e => {
    const b = e.target.closest(".item"); if (!b) return; const it = CONFIG.items.find(i => i.id === b.dataset.id);
    b.classList.add("found"); found.add(it.id); Modal.show(it, extra);
    if (found.size === CONFIG.items.length && fin.hidden) { fin.hidden = false; gsap.from(fin, { scale: 0, duration: .6, ease: "back.out(2)" }); }
  });

  const g = $("#gift"); g.addEventListener("click", () => Gift.open());
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); Gift.open(); } });
  $("#openBtn").addEventListener("click", () => Gift.open());
  $("#cat").addEventListener("click", e => { e.stopPropagation(); if (Gift.opened) Cat.react(e); });
  $("#letterBtn").addEventListener("click", () => Letter.open());
  $("#flowerBtn").addEventListener("click", () => Flower.open());
  $("#mBack").addEventListener("click", () => UI.close("modal"));
  $$("[data-close]").forEach(b => b.addEventListener("click", () => UI.close(b.dataset.close)));
  fin.addEventListener("click", () => Finale.show());
  $("#again").addEventListener("click", () => UI.close("finale"));
  $("#replay").addEventListener("click", () => location.reload());
  addEventListener("keydown", e => { if (e.key === "Escape") $$(".ov.open").forEach(o => o.classList.remove("open")); });

  const mb = $("#muteBtn"), paint = () => { mb.innerHTML = UI.icon(Sound.muted ? "volume-x" : "volume-2", Sound.muted ? "🔇" : "🔊"); UI.refresh(); };
  mb.addEventListener("click", () => { Sound.toggle(); paint(); }); $("#vol").addEventListener("input", e => Sound.setVol(e.target.value)); paint();
  $$(".x").forEach(b => b.innerHTML = UI.icon("arrow-left", "←")); UI.refresh();

  addEventListener("load", () => {
    gsap.to("#loader", { opacity: 0, duration: .6, onComplete: () => $("#loader").remove() });
    gsap.from("#subtitle,#title,.float,#openBtn", { y: 30, opacity: 0, stagger: .2, duration: .9, delay: .3, ease: "power3.out" });
  });
});
