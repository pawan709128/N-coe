// Main JavaScript for National CoE Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initCounter();
    initBenefitsCarousel();
    initPartnersGrid();
    initScrollAnimations();
    initSmoothScrolling();
});

// Counter Animation
function initCounter() {
    const counters = document.querySelectorAll('.impact-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + suffix;
        }, 20);
    };

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Benefits Carousel
function initBenefitsCarousel() {
    const benefits = [
        {
            icon: 'rocket-takeoff',
            title: 'Incubation & Acceleration Support',
            description: 'Comprehensive support to transform your idea into a successful venture'
        },
        {
            icon: 'building',
            title: 'Assistance in Product Development and Market Adoption',
            description: 'Expert guidance in developing market-ready cybersecurity solutions'
        },
        {
            icon: 'people',
            title: 'State-of-the-Art Physical Infrastructure & Testing Facilities',
            description: 'Access to cutting-edge labs and testing environments'
        },
        {
            icon: 'eye',
            title: 'National & International Visibility',
            description: 'Platform to showcase your innovation on global stage'
        },
        {
            icon: 'currency-dollar',
            title: 'Funding / Investment Connect',
            description: 'Direct access to investors and funding opportunities'
        },
        {
            icon: 'lightbulb',
            title: 'Mentoring by Industry Experts',
            description: 'One-on-one guidance from cybersecurity industry veterans'
        },
        {
            icon: 'mortarboard',
            title: 'Capacity Building through CTFs, Acceleration Programs, Masterclasses',
            description: 'Continuous learning and skill development opportunities'
        },
        {
            icon: 'handshake',
            title: 'Enhanced Collaboration across Industry, Academia, and Government stakeholders',
            description: 'Network with key players in the cybersecurity ecosystem'
        }
    ];

    let currentIndex = 0;
    const itemsPerPage = getItemsPerPage();
    const maxIndex = Math.ceil(benefits.length / itemsPerPage) - 1;

    function getItemsPerPage() {
        if (window.innerWidth >= 992) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }

    function renderBenefits() {
        const grid = document.getElementById('benefitsGrid');
        const startIndex = currentIndex * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, benefits.length);
        
        grid.innerHTML = '';
        
        for (let i = startIndex; i < endIndex; i++) {
            const benefit = benefits[i];
            const col = document.createElement('div');
            col.className = getColumnClass();
            
            col.innerHTML = `
                <div class="benefit-card fade-in">
                    <div class="benefit-icon">
                        <i class="bi bi-${benefit.icon}"></i>
                    </div>
                    <h4>${benefit.title}</h4>
                    <p>${benefit.description}</p>
                </div>
            `;
            
            grid.appendChild(col);
        }
        
        // Trigger animation
        setTimeout(() => {
            grid.querySelectorAll('.fade-in').forEach(el => {
                el.classList.add('visible');
            });
        }, 100);
    }

    function getColumnClass() {
        const items = getItemsPerPage();
        if (items === 3) return 'col-lg-4';
        if (items === 2) return 'col-md-6';
        return 'col-12';
    }

    function renderDots() {
        const dotsContainer = document.getElementById('benefitsDots');
        dotsContainer.innerHTML = '';
        
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('span');
            dot.className = `dot ${i === currentIndex ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                currentIndex = i;
                renderBenefits();
                renderDots();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function nextSlide() {
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        renderBenefits();
        renderDots();
    }

    function prevSlide() {
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        renderBenefits();
        renderDots();
    }

    // Event listeners
    document.getElementById('benefitsNext').addEventListener('click', nextSlide);
    document.getElementById('benefitsPrev').addEventListener('click', prevSlide);

    // Handle window resize
    window.addEventListener('resize', () => {
        const newItemsPerPage = getItemsPerPage();
        if (newItemsPerPage !== itemsPerPage) {
            location.reload(); // Simple solution for responsive carousel
        }
    });

    // Auto-play carousel
    setInterval(nextSlide, 5000);

    // Initial render
    renderBenefits();
    renderDots();
}

// Academic Partners Grid
// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.quick-link-card, .impact-card, .startup-card, .report-card, .partner-logo');
    
    animateElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar Background on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.custom-navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.98) 0%, rgba(118, 75, 162, 0.98) 50%, rgba(240, 147, 251, 0.98) 100%)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 50%, rgba(240, 147, 251, 0.95) 100%)';
    }
});

// Newsletter Form Submission
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    if (email) {
        // Simulate API call
        alert('Thank you for subscribing! You will receive updates about cybersecurity innovations.');
        this.reset();
    }
});

// Mobile Menu Close on Link Click
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-background');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Loading Animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Animate hero content
    setTimeout(() => {
        document.querySelector('.hero-content').classList.add('fade-in', 'visible');
    }, 500);
    
    setTimeout(() => {
        document.querySelector('.social-links').classList.add('fade-in', 'visible');
    }, 800);
});

// Intersection Observer for Performance
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Add loading states
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.href && this.href.includes('#')) {
            return; // Skip for anchor links
        }
        
        const originalText = this.innerHTML;
        this.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Loading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.disabled = false;
        }, 2000);
    });
});

// Error Handling
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}