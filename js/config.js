/* ===== Edit semua teks & tema di sini ===== */
const CONFIG = {
  recipientName: "Someone Special",
  senderName: "Your Secret Admirer",
  title: "A Little Surprise For You",
  subtitle: "Someone has prepared something special for you...",
  catSays: ["Yay! You found your surprise! 💗", "Hehe, that tickles!", "You make everyone smile!", "Meow! Keep exploring ✨"],
  letterTitle: "Dear You",
  letterDate: "",                      // contoh: "19 December 2026" (kosongkan untuk menyembunyikan)
  letterMessage: "Write your message here...\n\nThank you for being you.",
  closingMessage: "You deserve all the happiness.",
  flowerMessage: "Three little flowers, because one is never enough.",
  finalMessage: "Every day is brighter with you in it.",
  theme: "pink",                       // "pink" | "lavender" | "peach"
  musicFile: "assets/sounds/lagu.mp3", // taruh file musik sendiri di sini (opsional)
  items: [
    { id: "letter",  label: "Love letter",   title: "A Love Letter",   text: "Words I kept just for you.", anim: "flip",  extra: "letter" },
    { id: "bouquet", label: "Bouquet",       title: "Flower Bouquet",  text: "Picked fresh, never wilting.", anim: "grow", extra: "flower" },
    { id: "balloon", label: "Heart balloon", title: "Heart Balloon",   text: "Let your worries float away.", anim: "rise" },
    { id: "card",    label: "Gift card",     title: "Gift Card",       text: "Valid for one big hug. No expiry.", anim: "flipX" },
    { id: "star",    label: "Star sparkle",  title: "A Star For You",  text: "You shine brighter than you know.", anim: "spin" }
  ]
};
