document.addEventListener('DOMContentLoaded', () => {
  const logoImg = document.querySelector('nav img[alt="ESJS Logo"], nav img[src*="PrimaryLogo"]');
  const logoLink = logoImg ? logoImg.closest('a') : null;
  const mainBtn = document.querySelector('nav a[href*="journals.ed.ac.uk"]');

  const mq = window.matchMedia('(max-width: 640px)');

  function updateNav(e) {
    const hide = e.matches;
    if (logoLink) logoLink.style.display = hide ? 'none' : '';
    // if (logoLink) logoLink.style.height = '5px'; // Adjust the height as needed
    if (mainBtn) mainBtn.style.display = hide ? 'none' : '';
  }

  updateNav(mq);
  if (mq.addEventListener) mq.addEventListener('change', updateNav);
  else mq.addListener(updateNav);

    //   Increase padding between the links in the nav
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.style.marginRight = '1.5rem'; // Adjust the value as needed
    });
});
