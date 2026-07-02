const nav = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a');

function toggleMobileMenu() {
  nav.classList.toggle('navbar-open');
}

function closeMobileMenu() {
  nav.classList.remove('navbar-open');
}

function handleScroll() {
  if (window.scrollY > 40) {
    nav.classList.add('navbar-scrolled');
  } else {
    nav.classList.remove('navbar-scrolled');
  }
}

function handleNavLinkClick(event) {
  event.preventDefault();
  const targetId = event.currentTarget.getAttribute('href');
  const targetElement = document.querySelector(targetId);
  if (!targetElement) return;

  targetElement.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });

  closeMobileMenu();
}

const burgerButton = document.querySelector('.burger-menu');
if (burgerButton) {
  burgerButton.addEventListener('click', toggleMobileMenu);
}

navLinks.forEach(link => {
  link.addEventListener('click', handleNavLinkClick);
});

window.addEventListener('scroll', handleScroll);

// Active le style initial au chargement si déjà défilé
handleScroll();
