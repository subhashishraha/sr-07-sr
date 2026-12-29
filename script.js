const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");
giftButton.addEventListener("click", () => {
  giftMessage.classList.add("show");
  giftButton.querySelector(".gift-box").textContent = "💝";
  giftButton.querySelector(".gift-caption").textContent = "A gift from my heart";
  burstHearts(12);
});

const reasons = [
  "The way your smile makes my day brighter.",
  "Because I can be completely myself with you.",
  "Your kindness makes the world feel softer.",
  "Even an ordinary moment feels special with you.",
  "You make me want to become a better person.",
  "Your laugh is one of my favourite sounds.",
  "Because you are wonderfully, perfectly you.",
  "And simply because my heart chooses you."
];
let reasonIndex = 0;
const reasonText = document.getElementById("reasonText");
const reasonNumber = document.getElementById("reasonNumber");
document.getElementById("reasonButton").addEventListener("click", () => {
  reasonIndex = (reasonIndex + 1) % reasons.length;
  reasonText.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(8px)"}],{duration:160}).onfinish = () => {
    reasonText.textContent = reasons[reasonIndex];
    reasonNumber.textContent = `${String(reasonIndex + 1).padStart(2,"0")} / ${String(reasons.length).padStart(2,"0")}`;
    reasonText.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"translateY(0)"}],{duration:250});
  };
  burstHearts(5);
});

document.getElementById("heartButton").addEventListener("click", () => burstHearts(24));

function burstHearts(amount) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-pop";
    heart.textContent = Math.random() > .35 ? "♥" : "♡";
    heart.style.left = `${15 + Math.random() * 70}%`;
    heart.style.top = `${55 + Math.random() * 30}%`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1900);
  }
}
