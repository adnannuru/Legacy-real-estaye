/* GRAND LEGACY REAL ESTATE
   Modern Website JavaScript
*/

// Mobile menu interaction
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    console.log("Navigation:", link.textContent);
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Reveal elements when scrolling
const revealElements = document.querySelectorAll(
  ".section-title, .card, .about img, .about div"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// Current year
const footer = document.querySelector("footer");

if (footer) {
  footer.innerHTML = footer.innerHTML.replace(
    "2026",
    new Date().getFullYear()
  );
}

// Welcome message in browser console
console.log("Grand Legacy Real Estate Website Loaded Successfully!");