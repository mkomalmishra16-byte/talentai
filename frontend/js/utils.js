/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

/**
 * Animate counter numbers from 0 to target
 * @param {Element} element - The element containing the number
 * @param {number} target - The target number to animate to
 * @param {number} duration - Animation duration in ms (default: 2000)
 */
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

/**
 * Observe elements and trigger animation when in viewport
 * @param {string} selector - CSS selector for elements to observe
 * @param {Function} callback - Callback function when element is in view
 */
function observeElements(selector, callback) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll(selector).forEach(element => {
    observer.observe(element);
  });
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type of toast: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Display duration in ms (default: 3000)
 */
function showToast(message, type = 'info', duration = 3000) {
  // Create container if it doesn't exist
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Add icon based on type
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.innerHTML = `
    <span style="font-weight: bold; font-size: 18px;">${icons[type]}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Remove after duration
  setTimeout(() => {
    toast.style.animation = 'slideInRight 300ms ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Smooth scroll to element
 * @param {string} selector - CSS selector of target element
 * @param {number} offset - Offset from top in pixels (default: 80 for navbar)
 */
function smoothScroll(selector, offset = 80) {
  const element = document.querySelector(selector);
  if (element) {
    const top = element.offsetTop - offset;
    window.scrollTo({
      top: top,
      behavior: 'smooth'
    });
  }
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in ms
 * @returns {Function} - Debounced function
 */
function debounce(func, delay = 300) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function} - Throttled function
 */
function throttle(func, limit = 300) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Check if element is in viewport
 * @param {Element} element - Element to check
 * @returns {boolean}
 */
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

/**
 * Add event listener to multiple elements
 * @param {string} selector - CSS selector
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
function addEventListenerToAll(selector, event, handler) {
  document.querySelectorAll(selector).forEach(element => {
    element.addEventListener(event, handler);
  });
}

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} - Formatted date
 */
function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}

/**
 * Format number as percentage
 * @param {number} value - Value between 0 and 1
 * @param {number} decimals - Number of decimal places
 * @returns {string} - Formatted percentage
 */
function formatPercentage(value, decimals = 0) {
  return (value * 100).toFixed(decimals) + '%';
}

/**
 * Get query parameter value
 * @param {string} param - Parameter name
 * @returns {string|null}
 */
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise}
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
    return true;
  } catch (err) {
    showToast('Failed to copy', 'error');
    return false;
  }
}

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Toggle class on element
 * @param {Element} element - Element to toggle class on
 * @param {string} className - Class name to toggle
 */
function toggleClass(element, className) {
  element.classList.toggle(className);
}

/**
 * Add class to element
 * @param {Element} element - Element
 * @param {string} className - Class name
 */
function addClass(element, className) {
  element.classList.add(className);
}

/**
 * Remove class from element
 * @param {Element} element - Element
 * @param {string} className - Class name
 */
function removeClass(element, className) {
  element.classList.remove(className);
}

/**
 * Check if element has class
 * @param {Element} element - Element
 * @param {string} className - Class name
 * @returns {boolean}
 */
function hasClass(element, className) {
  return element.classList.contains(className);
}

/**
 * Show element
 * @param {Element} element - Element to show
 */
function show(element) {
  element.style.display = '';
}

/**
 * Hide element
 * @param {Element} element - Element to hide
 */
function hide(element) {
  element.style.display = 'none';
}

/**
 * Toggle element visibility
 * @param {Element} element - Element to toggle
 */
function toggleVisibility(element) {
  if (element.style.display === 'none') {
    show(element);
  } else {
    hide(element);
  }
}

/**
 * API call helper
 * @param {string} url - API endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise}
 */
async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    showToast('Something went wrong', 'error');
    throw error;
  }
}

/**
 * Local storage helper - set item
 * @param {string} key - Key
 * @param {*} value - Value (will be JSON stringified)
 */
function setStorageItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/**
 * Local storage helper - get item
 * @param {string} key - Key
 * @returns {*} - Parsed value or null
 */
function getStorageItem(key) {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
}

/**
 * Local storage helper - remove item
 * @param {string} key - Key
 */
function removeStorageItem(key) {
  localStorage.removeItem(key);
}
