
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
  const status = contactForm.querySelector('.form-status');

  button.disabled = true;
  button.textContent = 'Sending...';
  status.textContent = '';

  try {
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    const response = await fetch(
      'https://formsubmit.co/ajax/aatifidrisi02@gmail.com',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    if (!response.ok || result.success === false) {
      throw new Error('Submission failed');
    }

    status.textContent = 'Enquiry sent successfully!';
    contactForm.reset();

  } catch (error) {
    status.textContent = 'Something went wrong. Please try again.';
  }

  button.disabled = false;
  button.innerHTML = 'Submit Enquiry ↗';
});