const openBtn = document.getElementById("openBtn");
const hidden = document.getElementById("hiddenContent");
const textEl = document.getElementById("typeText");
const particles = document.getElementById("particles");

const text =
  "I don’t know where life will take us. But talking to you feels real, calm, and special. I just wanted you to know that.";

openBtn.addEventListener("click", () => {
  openBtn.style.display = "none";
  hidden.style.display = "block";
  typeWriter();
  startParticles();
});

function typeWriter() {
  let i = 0;
  function write() {
    if (i < text.length) {
      textEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(write, 40);
    }
  }
  write();
}

function startParticles() {
  setInterval(() => {
    const p = document.createElement("div");
    p.className = "particle";
    p.innerHTML = Math.random() > 0.5 ? "✨" : "⭐";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (Math.random() * 3 + 2) + "s";
    particles.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }, 300);
}
