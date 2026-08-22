/**
 * Mcswazsting Fitness Academy - Navigation Menu Toggle
 * Handles mobile menu open/close and link navigation
 */

// Get menu toggle button and navigation menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Setup menu toggle button click handler
if (toggle) {
  toggle.addEventListener('click', () => {
    // Toggle 'open' class on navigation menu
    const open = nav.classList.toggle('open');
    
    // Update aria-expanded attribute for accessibility
    toggle.setAttribute('aria-expanded', open);
  });
}

// Close menu when a navigation link is clicked
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});
