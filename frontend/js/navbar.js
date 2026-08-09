/* ============================================
   NAVBAR FUNCTIONALITY
   ============================================ */

class Navbar {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.navbarToggle = document.getElementById('navbarToggle');
    this.navbarMenu = document.getElementById('navbarMenu');
    this.navbarActions = document.querySelector('.navbar-actions');
    this.lastScrollY = 0;

    this.init();
  }

  init() {
    // Mobile menu toggle
    this.navbarToggle.addEventListener('click', () => this.toggleMobileMenu());

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });

    // Scroll event listener
    window.addEventListener('scroll', () => this.handleScroll());
  }

  toggleMobileMenu() {
    this.navbarToggle.classList.toggle('active');
    this.navbarMenu.classList.toggle('active');
    this.navbarActions.classList.toggle('active');
  }

  closeMobileMenu() {
    this.navbarToggle.classList.remove('active');
    this.navbarMenu.classList.remove('active');
    this.navbarActions.classList.remove('active');
  }

  handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }

    this.lastScrollY = scrollY;
  }
}

// Initialize navbar when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new Navbar();
});
