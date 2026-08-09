/* ============================================
   LANDING PAGE INTERACTIONS
   ============================================ */

class LandingPage {
  constructor() {
    this.init();
  }

  init() {
    this.initCounterAnimation();
    this.initExplanationPanel();
    this.initSmoothScroll();
  }

  /**
   * Initialize counter animation for stats
   */
  initCounterAnimation() {
    observeElements('.stat-number', (element) => {
      const target = parseInt(element.dataset.target);
      animateCounter(element, target, 2000);
    });
  }

  /**
   * Initialize explanation panel toggle
   */
  initExplanationPanel() {
    const explainBtn = document.getElementById('explainBtn');
    const explanationPanel = document.getElementById('explanationPanel');

    if (explainBtn && explanationPanel) {
      explainBtn.addEventListener('click', () => {
        explanationPanel.classList.toggle('active');
        
        // Scroll to panel if opening
        if (explanationPanel.classList.contains('active')) {
          setTimeout(() => {
            explanationPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 100);
        }
      });
    }
  }

  /**
   * Initialize smooth scroll for navigation links
   */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
          e.preventDefault();
          smoothScroll(href, 80);
        }
      });
    });
  }
}

/**
 * Initialize all landing page features
 */
document.addEventListener('DOMContentLoaded', () => {
  new LandingPage();

  // Add keyboard shortcut for command menu (Ctrl+K)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      showToast('Command menu coming soon!', 'info');
    }
  });

  // Log initialization
  console.log('TalentAI Landing Page Initialized');
});

/**
 * Handle theme switching
 */
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.style.colorScheme === 'dark';
  
  if (isDark) {
    html.style.colorScheme = 'light';
    setStorageItem('theme', 'light');
  } else {
    html.style.colorScheme = 'dark';
    setStorageItem('theme', 'dark');
  }
}

/**
 * Initialize theme from storage
 */
function initTheme() {
  const savedTheme = getStorageItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.style.colorScheme = theme;
}

// Initialize theme on page load
initTheme();
