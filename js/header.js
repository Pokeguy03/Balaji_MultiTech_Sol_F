// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Detect current page and apply navbar color
    const header = document.querySelector('header');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (header) {
        // Remove all page classes first
        header.classList.remove('home-page', 'product-page', 'service-page', 'about-page', 'reviews-page', 'request-page');

        // Add appropriate class based on current page
        if (currentPage === 'index.html' || currentPage === '') {
            header.classList.add('home-page');
        } else if (currentPage === 'product.html') {
            header.classList.add('product-page');
        } else if (currentPage === 'service.html') {
            header.classList.add('service-page');
        } else if (currentPage === 'about.html') {
            header.classList.add('about-page');
        } else if (currentPage === 'request.html') {
            header.classList.add('request-page');
        }
    }

    // Header scroll effect
    const headerElement = document.querySelector('header');

    if (headerElement) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 50) {
                headerElement.classList.add('scrolled');
            } else {
                headerElement.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            });
        });



        // Close menu when clicking outside
        document.addEventListener('click', function (event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);

            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }

    // Floating WhatsApp Button Injection
    const whatsappFloat = document.createElement('a');
    whatsappFloat.href = 'https://wa.me/919384250035?text=Hello!%20I%20would%20like%20to%20book%20a%20service.';
    whatsappFloat.className = 'whatsapp-float-btn';
    whatsappFloat.target = '_blank';
    whatsappFloat.ariaLabel = 'Chat on WhatsApp';
    whatsappFloat.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.08 16.29C4.24 14.94 3.8 13.45 3.8 11.91C3.8 7.37 7.5 3.67 12.04 3.67C14.25 3.67 16.32 4.53 17.89 6.09C19.45 7.65 20.32 9.73 20.32 11.92C20.32 16.46 16.61 20.16 12.05 20.16ZM16.59 14.86C16.34 14.73 15.12 14.13 14.89 14.05C14.66 13.97 14.5 13.92 14.33 14.17C14.17 14.42 13.69 14.99 13.54 15.16C13.39 15.33 13.25 15.35 13 15.22C12.75 15.09 11.95 14.83 11 13.99C10.26 13.33 9.76 12.52 9.61 12.26C9.46 12 9.6 11.87 9.72 11.75C9.83 11.63 9.97 11.45 10.09 11.31C10.21 11.17 10.25 11.07 10.33 10.91C10.42 10.74 10.37 10.61 10.31 10.48C10.25 10.36 9.75 9.13 9.54 8.63C9.33 8.13 9.13 8.2 8.97 8.2H8.56C8.42 8.2 8.18 8.25 7.97 8.48C7.76 8.71 7.17 9.27 7.17 10.4C7.17 11.53 7.98 12.63 8.1 12.79C8.21 12.95 9.76 15.34 12.13 16.37C12.69 16.61 13.13 16.76 13.48 16.87C14.03 17.04 14.54 17.02 14.94 16.96C15.39 16.89 16.34 16.39 16.54 15.83C16.74 15.27 16.74 14.79 16.68 14.68C16.62 14.58 16.48 14.53 16.59 14.86Z">
            </path>
        </svg>
    `;
    document.body.appendChild(whatsappFloat);
}); // End of DOMContentLoaded
