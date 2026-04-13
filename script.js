// ** High-Performance JavaScript: Intersection Observer for Efficiency **

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SMOOTH SCROLLING & MOBILE NAV CLOSE ---
    const navLinksList = document.querySelector('.nav-links');
    const navToggle = document.getElementById('navToggle');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href').length > 1) {
                e.preventDefault();

                // Close mobile menu if open
                navLinksList.classList.remove('active');
                if (navToggle) {
                    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }

                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offset = 80; // Height of sticky nav
                    const targetPosition = targetSection.offsetTop - offset;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- MOBILE MENU TOGGLE ---
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('active');
            const isActive = navLinksList.classList.contains('active');
            navToggle.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    // --- 2. ACTIVE NAVIGATION HIGHLIGHT (Performance Optimized) ---
    const navLinks = document.querySelectorAll('.nav-links a');
    // Select all sections AND the hero header
    const sections = document.querySelectorAll('section, header#hero');

    // Configuration for the Intersection Observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        // 50% visibility threshold for activation
        threshold: 0.5
    };

    /**
     * Callback function executed when a target element intersects the viewport.
     * Improved logic to ensure only one active link at a time based on intersection ratio.
     */
    const sectionObserver = new IntersectionObserver((entries) => {
        // Find the entry with the highest intersection ratio
        const mostIntersecting = entries.reduce((prev, current) => {
            return (prev.intersectionRatio > current.intersectionRatio) ? prev : current;
        });

        if (mostIntersecting.isIntersecting) {
            const currentId = mostIntersecting.target.id;
            const activeLink = document.querySelector(`.nav-links a[href="#${currentId}"]`);

            if (activeLink) {
                navLinks.forEach(link => link.classList.remove('active'));
                activeLink.classList.add('active');
            }
        }
    }, {
        root: null,
        rootMargin: '-20% 0px -70% 0px', // Adjusted margins for better triggering
        threshold: [0, 0.25, 0.5, 0.75, 1]
    });

    // Start observing each section
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- 3. SIMPLE HEADER SHADOW ON SCROLL (Aesthetic) ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Applies a subtle shadow using the accent color for a professional lift
            nav.style.boxShadow = '0 2px 10px rgba(0, 255, 200, 0.15)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });
});