// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
function updateActiveLink() {
  let currentSection = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
  });
  navItems.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}
window.addEventListener("scroll", updateActiveLink);

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// A small typing effect in the hero heading.
const typingText = document.getElementById("typingText");
const phrases = ["1st-Year Student", "AI & Data Analytics Learner", "Future Problem Solver"];
let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = false;
function typePhrase() {
  const phrase = phrases[phraseIndex];
  if (!deleting) {
    characterIndex++;
    typingText.textContent = phrase.slice(0, characterIndex);
    if (characterIndex >= phrase.length) {
      deleting = true;
      setTimeout(typePhrase, 1200);
      return;
    }
  } else {
    characterIndex--;
    typingText.textContent = phrase.slice(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typePhrase, deleting ? 45 : 85);
}
setTimeout(typePhrase, 1400);

// Dark/light theme toggle. The selected theme is saved in this browser.
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("portfolioTheme") === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Project cards: keyboard users can focus and activate the card for a subtle highlight.
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("project-selected");
      card.style.borderColor = card.classList.contains("project-selected") ? "var(--orange)" : "";
    }
  });
});

// Certificate preview modal. Add an image path to data-image to show a real certificate.
const modal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalPreview = document.getElementById("modalPreview");
document.querySelectorAll(".certificate-button").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    const imagePath = button.dataset.image;
    modalPreview.innerHTML = "";
    if (imagePath) {
      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = `${button.dataset.title} certificate`;
      modalPreview.appendChild(image);
    } else {
      modalPreview.textContent = "Certificate image not added yet. Update this button's data-image attribute with your image path.";
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Contact form validation only: no message is sent because there is no backend.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please complete every field.";
    return;
  }
  if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }
  formStatus.textContent = "All fields look good! This demo does not send messages yet.";
  contactForm.reset();
});

// Resume placeholder: replace the file path with your actual PDF resume.
document.getElementById("resumeLink").addEventListener("click", event => {
  event.preventDefault();
  alert("Add your resume PDF to the assets folder and update the Download Resume link in index.html.");
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
