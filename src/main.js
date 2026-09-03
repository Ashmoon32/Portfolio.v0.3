import './style.css'

// 1. Select the elements from the DOM
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// 2. Listen for a click event on the hamburger button
menuBtn.addEventListener('click', () => {
    // toggle() adds the 'hidden' class if it's missing, and removes it if it's there
    mobileMenu.classList.toggle('hidden');
});

// 3. Loop through each mobile link so the menu closes when a user clicks a section
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});