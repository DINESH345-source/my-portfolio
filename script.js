// Dark / Light Toggle
function toggleMode() {
  document.body.classList.toggle("dark");
}

// Scroll Animation
const scrollElements = document.querySelectorAll(".scroll-anim");

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

scrollElements.forEach(el => scrollObserver.observe(el));
