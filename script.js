/**
 * UI Scroll Reveal Animation Engine
 * Automatically detects elements with '.reveal' class as they enter the viewport
 */

// Target all elements that require scroll-driven reveal animation
const revealElements = document.querySelectorAll('.reveal');

// Configuration for the viewport observer
const observerOptions = {
  root: null,          // Uses the browser viewport as default container
  threshold: 0.15      // Triggers the callback when 15% of the element becomes visible
};

// Callback handler logic when element enters viewport
const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Inject the activation class to run the CSS transition
      entry.target.classList.add('visible');
      
      // Stop tracking this specific element once it is shown for performance optimization
      observer.unobserve(entry.target);
    }
  });
};

// Initialize the API Instance
const scrollObserver = new IntersectionObserver(revealCallback, observerOptions);

// Attach the observer to all eligible UI components
revealElements.forEach(element => scrollObserver.observe(element));