let angle = 0;
const track = document.getElementById("carousel-track");

// Auto rotation
let autoRotate = true;
let rotationInterval = setInterval(() => {
  if (autoRotate) {
    angle -= 0.2; // spin slowly
    track.style.transform = `rotateY(${angle}deg)`;
  }
}, 30);

// Manual controls
document.getElementById("next").addEventListener("click", () => {
  angle -= 72; // next card
  track.style.transform = `rotateY(${angle}deg)`;
  autoRotate = false;
});

document.getElementById("prev").addEventListener("click", () => {
  angle += 72; // previous card
  track.style.transform = `rotateY(${angle}deg)`;
  autoRotate = false;
});

console.log("🌍 GlobeTrotter 3D Carousel with working navigation!");
