# TalentAI - Premium AI Recruitment Platform

**"Find the right opportunity. Build the right career."**

A modern, venture-backed SaaS recruitment platform built with vanilla HTML, CSS, and JavaScript. Features AI-powered job matching, resume analysis, and career guidance for both candidates and recruiters.

## 🎯 Project Overview

TalentAI is designed to look and feel like a real startup product with the quality and polish of platforms like Linear, Stripe, and Vercel. The platform focuses on:

- **AI-Powered Matching** - Semantic understanding of candidate-job fit
- **Resume Analysis** - Actionable insights to improve your resume
- **Career Guidance** - Personalized learning roadmaps
- **Fair Hiring** - Bias detection and transparent AI decisions

## 📁 Project Structure

```
talentai/
├── frontend/
│   ├── index.html                 # Landing page
│   ├── css/
│   │   ├── design-system.css      # Design tokens, colors, typography
│   │   ├── components.css         # Reusable component styles
│   │   └── landing.css            # Landing page specific styles
│   ├── js/
│   │   ├── navbar.js              # Navbar functionality
│   │   ├── utils.js               # Utility functions
│   │   └── landing.js             # Landing page interactions
│   └── assets/
│       └── (images, icons, etc.)
├── README.md                      # This file
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- No build tools or dependencies required!

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/mkomalmishra16-byte/talentai.git
cd talentai
```

2. **Open the landing page**
- Option A: Open `frontend/index.html` directly in your browser
- Option B: Use a local server (recommended)

**Using Python 3:**
```bash
cd frontend
python -m http.server 8000
```
Then visit `http://localhost:8000`

**Using Python 2:**
```bash
cd frontend
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd frontend
http-server
```

**Using VS Code Live Server:**
- Install the "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

## 📋 Design System

### Color Palette
```css
Primary:        #4F46E5 (Indigo)
Secondary:      #7C3AED (Purple)
Accent:         #06B6D4 (Cyan)
Background:     #F8FAFC (Light Blue Gray)
Surface:        #FFFFFF (White)
Text Primary:   #0F172A (Dark Blue)
Text Secondary: #64748B (Gray)
```

### Typography
- Font Family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'Manrope'
- Sizes: 12px → 64px (8 levels)
- Weights: 400, 500, 600, 700

### Spacing System
Base unit: 4px
Scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px

### Border Radius
- Small: 8px
- Medium: 12px
- Large: 16px
- Extra Large: 20px
- 2XL: 24px

## 🎨 Component Library

Pre-built reusable components in `css/components.css`:

### Buttons
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-accent">Accent</button>
<button class="btn btn-lg">Large</button>
<button class="btn btn-sm">Small</button>
```

### Cards
```html
<div class="card">
  <h3 class="card-title">Card Title</h3>
  <p class="card-description">Description</p>
  <div class="card-content">Content here</div>
</div>
```

### Badges
```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>
```

### Match Score
```html
<div class="match-score excellent">
  <div class="match-score-percentage">92%</div>
  <div class="match-score-label">Excellent Match</div>
</div>
```

### Forms
```html
<div class="form-group">
  <label>Email</label>
  <input type="email" placeholder="you@example.com">
  <span class="form-error">This field is required</span>
</div>
```

### Toast Notifications
```javascript
showToast('Success!', 'success');
showToast('Error occurred', 'error');
showToast('Warning', 'warning');
showToast('Info', 'info');
```

## 🛠️ Utility Functions

Available helper functions in `js/utils.js`:

### Animation & Interaction
```javascript
animateCounter(element, target, duration)    // Animate numbers
observeElements(selector, callback)          // Intersection Observer
smoothScroll(selector, offset)               // Smooth scroll to element
```

### DOM Manipulation
```javascript
addClass(element, className)
removeClass(element, className)
toggleClass(element, className)
hasClass(element, className)
show(element)
hide(element)
toggleVisibility(element)
```

### UI Feedback
```javascript
showToast(message, type, duration)           // Show notification
```

### Storage
```javascript
setStorageItem(key, value)                   // Save to localStorage
getStorageItem(key)                          // Get from localStorage
removeStorageItem(key)                       // Remove from localStorage
```

### Utilities
```javascript
debounce(func, delay)                        // Limit function calls
throttle(func, limit)                        // Rate limit function
isInViewport(element)                        // Check if visible
isValidEmail(email)                          // Email validation
formatDate(date)                             // Format date string
formatPercentage(value, decimals)            // Format as percentage
copyToClipboard(text)                        // Copy to clipboard
apiCall(url, options)                        // Fetch wrapper
```

## 📱 Features

### Landing Page
- ✅ Fixed navbar with scroll effects
- ✅ Hero section with gradient text
- ✅ Dashboard preview visualization
- ✅ Animated statistics counters
- ✅ Feature grid (6 features)
- ✅ How it works timeline
- ✅ AI matching demonstration
- ✅ Benefit sections (candidates & recruiters)
- ✅ Call-to-action section
- ✅ Professional footer
- ✅ 100% responsive design
- ✅ Dark mode support
- ✅ Smooth scroll navigation

### Responsive Design
- Desktop (1280px+)
- Tablet (768px - 1279px)
- Mobile (< 768px)

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus states
- Color contrast compliance
- Reduced motion support
- High contrast mode support

## 🧪 Testing

### Visual Testing
1. Open `http://localhost:8000` in your browser
2. Verify navbar stickiness on scroll
3. Check responsive design at different breakpoints
4. Test mobile menu toggle
5. Verify all button hover states
6. Test smooth scroll navigation

### Device Testing
- Desktop (1920x1080, 1440x900)
- Tablet (768x1024)
- Mobile (375x667, 414x896)

### Browser Testing
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Common Issues & Solutions

**Issue: Styles not loading**
- Clear browser cache (Ctrl+Shift+Delete)
- Check file paths are correct
- Verify CSS files are in `frontend/css/`

**Issue: JavaScript not working**
- Open browser console (F12)
- Check for JS errors
- Verify scripts are loaded in correct order
- Check `js/` files are in `frontend/js/`

**Issue: Navigation not responsive**
- Test on actual mobile device or use Chrome DevTools (F12 → Toggle device toolbar)
- Check viewport meta tag is present in HTML
- Verify CSS media queries are applied

**Issue: Navbar not sticky**
- Check `position: fixed` is applied
- Verify z-index is set correctly
- Check scroll detection is working in `navbar.js`

## 🚦 Development Workflow

### Adding New Pages
1. Create new HTML file in `frontend/`
2. Link design system CSS files
3. Create page-specific CSS in `css/`
4. Add page-specific JS in `js/`
5. Use utility functions from `utils.js`

### Adding New Components
1. Add styles to `css/components.css`
2. Use CSS variables for colors/spacing
3. Follow existing naming conventions
4. Add documentation comment block
5. Create example HTML in this README

### Code Quality Checklist
- [ ] Semantic HTML (use proper tags)
- [ ] CSS variables used (no hardcoded values)
- [ ] Responsive breakpoints included
- [ ] Accessibility features added
- [ ] Dark mode support included
- [ ] No console errors
- [ ] Mobile tested
- [ ] Performance optimized

## 📚 Next Phases

### Phase 3: Authentication
- Login page
- Signup page
- Password reset
- Auth service integration

### Phase 4: Candidate Dashboard
- Dashboard overview
- Job search interface
- Applications tracking
- Saved jobs

### Phase 5-11: Additional Features
- Resume analyzer
- Skill gap detection
- AI career coach
- Interview simulator
- Recruiter dashboard
- Candidate ranking

## 🎓 Learning Resources

### CSS Design System
- [Open Props CSS Variables](https://open-props.style/)
- [Tailwind Design System](https://tailwindcss.com/)
- [8pt Grid System](https://spec.fm/specifics/8-pt-grid)

### Accessibility
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [a11y Project](https://www.a11yproject.com/)
- [Accessible Color Contrast](https://webaim.org/articles/contrast/)

### UI/UX Best Practices
- [Nielsen Norman Group](https://www.nngroup.com/)
- [Laws of UX](https://lawsofux.com/)
- [Design Patterns](https://designsystem.digital.gov/)

## 💡 Tips & Tricks

### Performance Optimization
```javascript
// Lazy load images
<img loading="lazy" src="..." />

// Debounce scroll events
window.addEventListener('scroll', debounce(handleScroll, 300));

// Lazy load CSS
<link rel="stylesheet" media="print" href="print.css">
```

### Mobile Optimization
```css
/* Touch-friendly buttons */
.btn {
  min-height: 44px;  /* iOS minimum */
  min-width: 44px;
}

/* Prevent zoom on input focus */
input {
  font-size: 16px;  /* >= 16px prevents zoom on iOS */
}
```

### Dark Mode
```javascript
// Check system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Listen for changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (e.matches) {
    // Switch to dark mode
  }
});
```

## 📝 File Checklist

- [x] `frontend/index.html` - Landing page structure
- [x] `frontend/css/design-system.css` - Design tokens
- [x] `frontend/css/components.css` - Component styles
- [x] `frontend/css/landing.css` - Page-specific styles
- [x] `frontend/js/navbar.js` - Navbar functionality
- [x] `frontend/js/utils.js` - Utility functions
- [x] `frontend/js/landing.js` - Page interactions
- [x] `README.md` - Documentation

## 🤝 Contributing

This is a personal project for learning and portfolio purposes.

## 📄 License

MIT License - Feel free to use this as a template for your projects.

## 🙋 Support

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Verify file paths are correct
3. Clear browser cache
4. Test in a different browser
5. Check this README's troubleshooting section

## 🎯 Next Steps

1. **Test the landing page** - Open it in your browser and interact with all sections
2. **Customize colors** - Edit CSS variables in `design-system.css`
3. **Add your content** - Replace placeholder text with real information
4. **Extend components** - Add new components as needed
5. **Move to Phase 3** - Start building authentication

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

**Status:** Phase 1 & 2 Complete ✅ | Landing Page Ready 🚀
