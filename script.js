const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  // Replace this address with your real studio email before publishing.
  const studioEmail = 'your-email@example.com';
  const subject = encodeURIComponent('EDITXORA project enquiry — ' + form.get('service'));
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nService: ${form.get('service')}\n\nMessage:\n${form.get('message')}`
  );
  if (studioEmail === 'your-email@example.com') {
    document.querySelector('.form-status').textContent =
      'Demo form ready. To receive enquiries, replace your-email@example.com in script.js with your real email address.';
    return;
  }
  window.location.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
});
