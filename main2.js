document.addEventListener("DOMContentLoaded", () => {

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => document.body.classList.remove("not-loaded"), 1000);
});

// ===== MUSIC =====
const music = document.getElementById("bg-music");
if (music) {
  music.volume = 0.6;
  music.play().catch(() => {
    window.addEventListener("pointerdown", () => music.play(), { once: true });
  });
}

// ===== ITEMS =====
const items = Array.from({ length: 16 }, (_, i) => {
  const n = i + 1;
  return {
    n,
    type: n <= 4 ? "img" : "video",
    src: n <= 4 ? `video/${n}.jpg` : `video/${n}.mp4`
  };
});

const loveMsgs = [
  "You make the world feel softer ✨",
  "A little moment, a lot of feeling ❤",
  "You’re my favorite calm 🌙",
  "Even the stars feel warmer 💫"
];

const loveDeclarations = [
  "I love you more than words can explain ❤\nYou are my calm, my home, my happiness 🌙✨",
  "With you, everything feels lighter 💗\nI choose you… today and always 🌹",
  "I don’t want perfect… I want you 💞",
];

const noTexts = ["No ❌","Never 😤","Impossible 🙅‍♀️","Try again 😈","Nope 😜"];

// ===== REFS =====
const orbit = document.getElementById("orbit");
const modal = document.getElementById("modal");
const modalMedia = document.getElementById("modalMedia");
const modalMsg = document.getElementById("modalMsg");
const modalClose = document.getElementById("modalClose");
const modalX = document.getElementById("modalX");

const loveModal = document.getElementById("loveModal");
const loveBackdrop = document.getElementById("loveBackdrop");
const loveText = document.getElementById("loveText");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const surpriseBtn = document.getElementById("surpriseBtn");

let pendingItem = null;

// ===== MEDIA MODAL =====
function openItem(it){
  modal.classList.add("show");
  modalMsg.textContent = loveMsgs[Math.floor(Math.random()*loveMsgs.length)];
  modalMedia.innerHTML = "";

  if(it.type === "img"){
    const img = document.createElement("img");
    img.src = it.src;
    modalMedia.appendChild(img);
  } else {
    const v = document.createElement("video");
    v.src = it.src;
    v.controls = true;
    v.autoplay = true;
    modalMedia.appendChild(v);
  }
}

function closeModal(){
  modal.classList.remove("show");
  modalMedia.innerHTML = "";
}

modalClose?.addEventListener("click", closeModal);
modalX?.addEventListener("click", closeModal);

// ===== LOVE MODAL =====
function openLoveModal(it){
  pendingItem = it || null;
  loveText.textContent =
    loveDeclarations[Math.floor(Math.random()*loveDeclarations.length)];

  loveModal.classList.add("show");
  resetNoButton();
}

function closeLoveModal(){
  loveModal.classList.remove("show");
}

function resetNoButton(){
  btnNo.style.left = "50%";
  btnNo.style.top = "50%";
  btnNo.style.transform = "translate(-50%,-50%)";
}

function moveNo(){
  btnNo.textContent =
    noTexts[Math.floor(Math.random()*noTexts.length)];

  const area = loveModal.querySelector(".loveModal__actions");
  const rect = area.getBoundingClientRect();
  const btnRect = btnNo.getBoundingClientRect();

  const x = Math.random()*(rect.width - btnRect.width);
  const y = Math.random()*(rect.height - btnRect.height);

  btnNo.style.left = x + "px";
  btnNo.style.top = y + "px";
  btnNo.style.transform = "translate(0,0)";
}

btnNo.addEventListener("mouseenter", moveNo);
btnNo.addEventListener("pointerdown", e => { e.preventDefault(); moveNo(); });

btnYes.addEventListener("click", () => {
  closeLoveModal();
  if(pendingItem) openItem(pendingItem);
});

// surprise button
surpriseBtn.addEventListener("click", () => openLoveModal(null));
loveBackdrop.addEventListener("click", closeLoveModal);

// ===== BUILD ORBIT =====
if(orbit){
  const total = items.length;

  items.forEach((it, idx)=>{
    const btn = document.createElement("button");
    btn.className = "orbit__btn";
    btn.textContent = it.n;

    const angle = (360/total)*idx;
    btn.style.setProperty("--a", angle+"deg");

    btn.addEventListener("click", () => openLoveModal(it));

    orbit.appendChild(btn);
  });
}
 });

