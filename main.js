// Initialize Lucide icons
lucide.createIcons();

// Navigation tabs (switch between sections)
const navButtons = document.querySelectorAll('.nav-button');
const sections = document.querySelectorAll('.section');

navButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    // Remove active state
    navButtons.forEach(b => b.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    // Set active
    btn.classList.add('active');
    sections[index].classList.add('active');
  });
});
