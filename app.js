// RVS MOTO HUB - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
            }
        });
    });
    
    // Smooth scrolling for navigation links - Fixed version
    function smoothScrollTo(targetId) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    // Add event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                smoothScrollTo(targetId);
            }
        });
    });
    
    // CTA buttons functionality - Fixed version
    const ctaButtons = document.querySelectorAll('.btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's an internal link, handle smooth scrolling
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
            // External links will work normally with their default behavior
        });
    });
    
    // Active navigation link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + (header ? header.offsetHeight : 80) + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active class to current section's nav link
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }
    
    // Header background opacity on scroll
    function updateHeaderBackground() {
        if (!header) return;
        
        const scrollPosition = window.scrollY;
        const opacity = Math.min(scrollPosition / 100, 0.95);
        
        if (scrollPosition > 50) {
            header.style.background = `rgba(19, 52, 59, ${Math.max(opacity, 0.95)})`;
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'rgba(19, 52, 59, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
    }
    
    // Animate elements on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.service-card, .highlight-card, .feature-item, .contact-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-in');
            }
        });
    }
    
    // Add animation and mobile menu styles
    const animationStyles = `
        .service-card,
        .highlight-card,
        .feature-item,
        .contact-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .service-card.animate-in,
        .highlight-card.animate-in,
        .feature-item.animate-in,
        .contact-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(19, 52, 59, 0.98);
                flex-direction: column;
                padding: var(--space-20);
                border-top: 1px solid rgba(33, 128, 141, 0.2);
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                gap: var(--space-16);
            }
            
            .nav-menu.active {
                display: flex;
            }
            
            .nav-toggle {
                display: flex;
            }
            
            .nav-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .nav-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .nav-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
        
        body {
            opacity: 0;
            transition: opacity 0.5s ease-in-out;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
    
    // Inject styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = animationStyles;
    document.head.appendChild(styleSheet);
    
    // Performance optimization: Throttle scroll events
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Throttled scroll handler
    const throttledScrollHandler = throttle(function() {
        updateActiveNavLink();
        updateHeaderBackground();
        animateOnScroll();
    }, 16); // ~60fps
    
    // Initial calls
    updateActiveNavLink();
    updateHeaderBackground();
    animateOnScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', throttledScrollHandler);
    
    // Phone number click feedback
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Add a subtle feedback effect
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.15s ease';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card, .highlight-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0px)';
        });
    });
    
    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
            }
        }
        
        // Arrow keys for navigation (when focused on nav links)
        if (document.activeElement && document.activeElement.classList.contains('nav-link')) {
            const currentIndex = Array.from(navLinks).indexOf(document.activeElement);
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % navLinks.length;
                navLinks[nextIndex].focus();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + navLinks.length) % navLinks.length;
                navLinks[prevIndex].focus();
            }
        }
    });
    
    // Smooth reveal animation for hero section
    function revealHero() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 1s ease-out';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }
    }
    
    // External links security
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            try {
                this.rel = 'noopener noreferrer';
            } catch (error) {
                console.warn('External link security setup failed:', error);
            }
        });
    });
    
    // Simple analytics event tracking (placeholder)
    function trackEvent(category, action, label) {
        console.log('Event tracked:', { category, action, label });
    }
    
    // Track important user interactions
    document.querySelectorAll('.btn--primary').forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('CTA', 'Click', this.textContent.trim());
        });
    });
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Contact', 'Phone Call', this.getAttribute('href'));
        });
    });
    
    // Page load handler
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        revealHero();
        
        // Re-run animations after page load
        setTimeout(() => {
            animateOnScroll();
        }, 100);
    });
    
    // Immediate initialization for elements that should be visible
    document.body.classList.add('loaded');
    
    // Console message for developers
    console.log('🚗 RVS MOTO HUB - Website loaded successfully!');
    console.log('German & Luxury Car Specialists in Thiruvananthapuram');
    console.log('Contact: +91 96339 65644 | +91 98478 05644');
});