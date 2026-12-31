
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

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();

  const button = contactForm.querySelector('.submit-button');
  button.textContent = 'Sending...';
  button.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: {
        Accept: 'application/json'
      }
    });

    if (response.ok) {
      contactForm.querySelector('.form-status').textContent =
        'Enquiry sent successfully! Thank you.';
      contactForm.reset();
    } else {
      throw new Error('Submission failed');
    }
  } catch (error) {
    contactForm.querySelector('.form-status').textContent =
      'Something went wrong. Please try again.';
  }

  button.textContent = 'Submit Enquiry ↗';
  button.disabled = false;
});