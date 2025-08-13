// Mobile menu
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
toggle.addEventListener('click', () => navLinks.classList.toggle('show'));

// Close menu on link click (mobile)
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('show'));
});

// Scroll reveal animations
const animated = document.querySelectorAll('.fade-in, .slide-up, .scale-in');
function onScroll() {
  const trigger = window.innerHeight * 0.85;
  animated.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < trigger) el.classList.add('show');
  });
}
window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

// Contact form (demo)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const name = data.get('name');
  alert(`Thanks, ${name}! Your message has been sent.`);
  e.target.reset();
});

