const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');
menuToggle.addEventListener('click', () => {
 const isOpen = navbar.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="bx bx-x"></i>'
    : '<i class="bx bx-menu"></i>';
});

document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="bx bx-menu"></i>';
    document.querySelectorAll('.navbar a').forEach(item => {
      item.classList.remove('active');
    });

    link.classList.add('active');
  });
});

const roles = [
  'Full Stack Developer',
  'Web Developer',
  'Software Developer'
];
const roleElement = document.getElementById('typed-role');
let roleIndex = 0;
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.textContent = roles[roleIndex];
}, 2200);
document.getElementById('year').textContent =
  new Date().getFullYear();
