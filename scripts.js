document.addEventListener('DOMContentLoaded', () => {
  const logoImg = document.querySelector('nav img[alt="ESJS Logo"], nav img[src*="PrimaryLogo"]');
  const logoLink = logoImg ? logoImg.closest('a') : null;
  const mainBtn = document.querySelector('nav a[href*="journals.ed.ac.uk"]');

  // Ensure the parent nav element has relative positioning so absolute positioning works correctly
  const navContainer = document.querySelector('nav');
  if (navContainer && window.getComputedStyle(navContainer).position === 'static') {
    navContainer.style.position = 'relative';
  }

  const mq = window.matchMedia('(max-width: 640px)');

  function updateNav(e) {
    const isMobile = e.matches;

    // Handle the main website button (still hidden on mobile)
    if (mainBtn) mainBtn.style.display = isMobile ? 'none' : '';

    // Handle the logo link positioning and sizing
    if (logoLink) {
      if (isMobile) {
        logoLink.style.position = 'absolute';
        logoLink.style.right = '1rem';       // Aligns it to the right side
        logoLink.style.top = '50%';          // Positions top edge at the vertical center
        logoLink.style.transform = 'translateY(-50%)'; // Perfectly centers it vertically
        logoLink.style.zIndex = '1000';      // Places it on top of other elements

        if (logoImg) {
          logoImg.style.height = '30px';     // Makes the logo smaller (adjust as needed)
          logoImg.style.width = 'auto';
        }
      } else {
        // Reset styles completely when switching back to desktop
        logoLink.style.position = '';
        logoLink.style.right = '';
        logoLink.style.top = '';
        logoLink.style.transform = '';
        logoLink.style.zIndex = '';

        if (logoImg) {
          logoImg.style.height = '';
          logoImg.style.width = '';
        }
      }
    }
  }

  updateNav(mq);
  if (mq.addEventListener) mq.addEventListener('change', updateNav);
  else mq.addListener(updateNav);

  // Increase padding between the links in the nav
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.style.marginRight = '1.5rem'; // Adjust the value as needed
  });
});