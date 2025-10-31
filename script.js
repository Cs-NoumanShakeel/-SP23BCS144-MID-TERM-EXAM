// Hide all cv-details initially
document.querySelectorAll('.cv-details').forEach(detail => {
  detail.style.display = 'none';
});

// Hide form container initially
const container = document.getElementById('cv-form-container');
container.style.display = 'none';

// Add click handlers to cv-menu items
document.querySelectorAll('.cv-menu').forEach(menu => {
  menu.addEventListener('click', e => {
    e.preventDefault();
    const target = menu.nextElementSibling;

    // Clear container
    container.innerHTML = '';

    // Clone and show selected form
    const clone = target.cloneNode(true);
    clone.style.display = 'block';
    container.appendChild(clone);
    container.style.display = 'block';

    // Smooth scroll to it
    setTimeout(() => {
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });
});