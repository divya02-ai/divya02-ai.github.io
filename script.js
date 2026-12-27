const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const topBtn = document.getElementById('top');
const links = [...nav.querySelectorAll('a')];
const sections = [...document.querySelectorAll('main section')];

// Mobile menu
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
links.forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Active link highlighting and back-to-top button
function onScroll() {
  let current = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 150) current = s.id; });
  // The last section may be too short to reach the top
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = 'contact';
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  topBtn.classList.toggle('show', scrollY > 500);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.05 });
  sections.slice(1).forEach(s => { s.classList.add('reveal'); observer.observe(s); });
}

// Contact form validation
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  let firstBad = null;
  form.querySelectorAll('input, textarea').forEach(field => {
    let error = '';
    if (!field.value.trim()) error = 'Please fill in this field.';
    else if (field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value.trim()))
      error = 'Enter a valid email, like name@example.com.';
    field.nextElementSibling.textContent = error;
    field.setAttribute('aria-invalid', Boolean(error));
    if (error && !firstBad) firstBad = field;
  });
  if (firstBad) { firstBad.focus(); return; }

  const { name, email, subject, message } = Object.fromEntries(
    [...form.querySelectorAll('input, textarea')].map(f => [f.id, f.value.trim()]));
  location.href = 'mailto:divyasuresh29364@gmail.com?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  document.getElementById('status').textContent = 'Send the draft from your email app to finish.';
});

document.getElementById('year').textContent = new Date().getFullYear();
