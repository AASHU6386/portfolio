const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const body = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    formMessage.textContent = 'Sending...';
    formMessage.classList.remove('success', 'error');

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message.');
      }

      formMessage.textContent = result.message;
      formMessage.classList.add('success');
      contactForm.reset();
    } catch (error) {
      formMessage.textContent = error.message;
      formMessage.classList.add('error');
    }
  });
}
