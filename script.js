
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);
  const studioEmail = 'aatifidrisi02@gmail.com';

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


  