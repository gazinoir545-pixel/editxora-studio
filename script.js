
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);
  const studioEmail = ghazinoir545@gmail.com

  const subject = encodeURIComponent(
    'EDITXORA Project Enquiry'
  );

  const body = encodeURIComponent(
    `Name: ${form.get('name')}
Email: ${form.get('email')}
Service: ${form.get('service')}

Message:
${form.get('message')}`
  );

  window.location.href =
    `mailto:${studioEmail}?subject=${subject}&body=${body}`;
});

  