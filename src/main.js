// Initialize Lucide Icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const navBrandText = document.getElementById('nav-brand-text');
const navLinks = document.querySelectorAll('.nav-link');
const menuIcon = document.getElementById('menu-icon');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('bg-[#0f172a]', 'shadow-lg', 'py-3');
    navbar.classList.remove('bg-transparent', 'py-6');
    navBrandText.classList.add('text-white');
    navBrandText.classList.remove('text-[#0f172a]');
    if (menuIcon) {
      menuIcon.classList.add('text-white');
      menuIcon.classList.remove('text-[#0f172a]');
    }
    navLinks.forEach(link => {
      link.classList.add('text-white/80');
      link.classList.remove('text-[#0f172a]/80');
    });
  } else {
    navbar.classList.remove('bg-[#0f172a]', 'shadow-lg', 'py-3');
    navbar.classList.add('bg-transparent', 'py-6');
    navBrandText.classList.remove('text-white');
    navBrandText.classList.add('text-[#0f172a]');
    if (menuIcon) {
      menuIcon.classList.remove('text-white');
      menuIcon.classList.add('text-[#0f172a]');
    }
    navLinks.forEach(link => {
      link.classList.remove('text-white/80');
      link.classList.add('text-[#0f172a]/80');
    });
  }
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (mobileMenuToggle && mobileMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mobileMenu) mobileMenu.classList.add('hidden');
  });
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your request. Our team will contact you shortly.');
    contactForm.reset();
  });
}

// Simple Scroll Reveal Animation
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-fade-in-up');
      entry.target.classList.remove('opacity-0');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('section > div').forEach(section => {
  section.classList.add('opacity-0', 'transition-opacity', 'duration-1000');
  observer.observe(section);
});
