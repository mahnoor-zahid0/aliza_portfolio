/**
 * PORTFOLIO INTERACTION SCRIPT - ALIZA FATIMA
 * Handles Icon Initialization, Smooth Scrolling, and Active Navigation State
 */

// 1. Initialize Lucide Icons on Page Load
lucide.createIcons();

/**
 * Function to handle smooth navigation between sections
 * @param {string} id - The ID of the target section
 */
function navigate(id) {
    const target = document.getElementById(id);
    
    if (target) {
        // Perform smooth scroll to target section
        window.scrollTo({
            top: target.offsetTop,
            behavior: 'smooth'
        });
    }

    // Update active state of navigation icons manually on click
    const navIcons = document.querySelectorAll('.nav-icon');
    navIcons.forEach(icon => icon.classList.remove('active'));

    // Safely apply 'active' class to the currently clicked element
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active');
    }
}

/**
 * Scroll Event Listener to auto-detect the current section in view
 * and highlight the corresponding sidebar icon.
 */
window.addEventListener('scroll', () => {
    let currentSectionId = "";
    const sections = document.querySelectorAll('section');
    const navIcons = document.querySelectorAll('.nav-icon');

    // Detect which section is currently at the top of the viewport
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Offset of 60px to trigger the active state slightly earlier
        if (window.pageYOffset >= sectionTop - 60) {
            currentSectionId = section.getAttribute('id');
        }
    });

    // Update the Sidebar UI based on the current scroll position
    navIcons.forEach(icon => {
        icon.classList.remove('active');
        
        // Match the 'onclick' attribute string with the current section ID
        const iconAction = icon.getAttribute('onclick');
        if (iconAction && iconAction.includes(currentSectionId)) {
            icon.classList.add('active');
        }
    });
});