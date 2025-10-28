// === Toggle Navigation Menu ===
function toggleMenu() {
  const navList = document.querySelector('nav ul');
  navList.classList.toggle('active');
}

document.querySelector('.hamburger').addEventListener('click', toggleMenu);

// === Smooth Scrolling for Internal Links ===
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// === Filter Projects by Category ===
function filterProjects(category) {
  const projects = document.querySelectorAll('#projects article');
  projects.forEach(project => {
    const matches = category === 'all' || project.dataset.category === category;
    project.style.display = matches ? 'block' : 'none';
  });
}

// === Lightbox Modal for Project Images ===
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = src;
  lightbox.style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

document.querySelectorAll('#projects img').forEach(img => {
  img.addEventListener('click', () => openLightbox(img.src));
});

// === Contact Form Validation and Feedback ===
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    feedback.textContent = 'Please fill in all fields.';
    feedback.classList.remove('success');
    return;
  }

  if (!validateEmail(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.classList.remove('success');
    return;
  }

  feedback.textContent = 'Thank you! Your message has been sent.';
  feedback.classList.add('success');
  form.reset();
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

['name', 'email', 'message'].forEach(field => {
  form[field].addEventListener('input', () => {
    feedback.textContent = '';
  });
});
