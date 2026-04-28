// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initParallaxEffects();
    initFormHandling();
    initHeroAnimations();
    initAIDashboard();
    initSmoothScrolling();
});

// Navigation Toggle
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '';
                });
            });
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.backdropFilter = 'blur(30px)';
        } else {
            navbar.style.background = 'var(--glass-bg)';
            navbar.style.backdropFilter = 'blur(20px)';
        }
    });
}

// Enhanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Create satellite elements for sections
                if (entry.target.classList.contains('section-transition')) {
                    createSatelliteElements(entry.target);
                }
                
                // Add stagger effect for grids
                if (entry.target.classList.contains('services-grid') || 
                    entry.target.classList.contains('projects-grid') ||
                    entry.target.classList.contains('about-grid')) {
                    const cards = entry.target.querySelectorAll('.glass-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                            addTrendingPulse(card);
                        }, index * 150);
                    });
                }
                
                // Update scroll indicator
                updateScrollIndicator(entry.target.id);
            }
        });
    }, observerOptions);

    // Observe elements with enhanced animations
    const elementsToObserve = document.querySelectorAll('.glass-card, .section-title, .dashboard-container, .contact-container, .section-transition');
    elementsToObserve.forEach((el, index) => {
        // Assign different animation classes based on element type and position
        if (el.classList.contains('section-title')) {
            el.classList.add('trending-slide');
        } else if (el.classList.contains('glass-card')) {
            const randomAnimation = ['fade-in', 'slide-in-left', 'slide-in-right', 'scale-in'][Math.floor(Math.random() * 4)];
            el.classList.add(randomAnimation);
        } else if (el.classList.contains('section-transition')) {
            el.classList.add('wave-reveal');
        } else {
            el.classList.add('fade-in');
        }
        observer.observe(el);
    });

    // Special animations for different sections
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.classList.add('satellite-orbit');
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.classList.add('slide-in-left');
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    document.querySelectorAll('.dashboard-card').forEach((card, index) => {
        card.classList.add('slide-in-right');
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });

    // Initialize scroll indicator
    initScrollIndicator();
}

// Parallax Effects
function initParallaxEffects() {
    const heroBackground = document.querySelector('.hero-background');
    const aiParticles = document.querySelector('.ai-particles');
    
    if (heroBackground && aiParticles) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            aiParticles.style.transform = `translateY(${scrolled * parallaxSpeed * 0.8}px)`;
        });
    }

    // Mouse parallax effect removed to keep hero content stationary
}

// Create Satellite Elements
function createSatelliteElements(section) {
    if (section.dataset.satellitesCreated) return;
    
    for (let i = 0; i < 8; i++) {
        const satellite = document.createElement('div');
        satellite.className = 'satellite-element';
        satellite.style.left = `${Math.random() * 100}%`;
        satellite.style.top = `${Math.random() * 100}%`;
        satellite.style.animationDelay = `${i * 0.2}s`;
        section.appendChild(satellite);
        
        setTimeout(() => {
            satellite.classList.add('visible');
        }, i * 100);
    }
    
    section.dataset.satellitesCreated = 'true';
}

// Add Trending Pulse Effect
function addTrendingPulse(element) {
    element.classList.add('trending-pulse');
    setTimeout(() => {
        element.classList.add('visible');
    }, 100);
}

// Initialize Scroll Indicator
function initScrollIndicator() {
    const scrollDots = document.querySelectorAll('.scroll-dot');
    
    scrollDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const targetSection = this.dataset.section;
            const targetElement = document.getElementById(targetSection);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Update Scroll Indicator
function updateScrollIndicator(sectionId) {
    const scrollDots = document.querySelectorAll('.scroll-dot');
    scrollDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.dataset.section === sectionId) {
            dot.classList.add('active');
        }
    });
}

// Form Handling
function initFormHandling() {
    const form = document.querySelector('.contact-form form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Show success message
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            
            // Reset form
            form.reset();
        });
    }

    // Add input animations
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
}

// Hero Animations
function initHeroAnimations() {
    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';
        
        let index = 0;
        const typeWriter = () => {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 500);
    }

    // Animated buttons
    const heroButtons = document.querySelectorAll('.hero-buttons button');
    heroButtons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            button.style.transition = 'all 0.6s ease';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 1500 + (index * 200));
    });
}

// AI Dashboard Animations
function initAIDashboard() {
    // Animate data flow lines
    const dataLines = document.querySelectorAll('.data-line');
    dataLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.5}s`;
    });

    // Animate performance bars
    const performanceBars = document.querySelectorAll('.bar-fill');
    performanceBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 2s ease-out';
            bar.style.width = width;
        }, 1000 + (index * 200));
    });

    // Pulse animation for assistant status
    const pulseRing = document.querySelector('.pulse-ring');
    if (pulseRing) {
        setInterval(() => {
            pulseRing.style.animation = 'none';
            setTimeout(() => {
                pulseRing.style.animation = 'pulseRing 2s infinite';
            }, 10);
        }, 4000);
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 10px;
        padding: 1rem 1.5rem;
        color: var(--text-primary);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    if (type === 'success') {
        notification.style.borderColor = 'var(--primary-color)';
        notification.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Interactive Service Cards
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
});

// Project Card Interactions
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show project details (placeholder)
            const projectTitle = this.querySelector('h3').textContent;
            showNotification(`Opening ${projectTitle} details...`, 'info');
        });
    });
});

// Footer Animation
document.addEventListener('DOMContentLoaded', function() {
    const footer = document.querySelector('.footer');
    const footerGlow = document.querySelector('.footer-glow');
    
    if (footer && footerGlow) {
        window.addEventListener('scroll', () => {
            const footerRect = footer.getBoundingClientRect();
            const isVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;
            
            if (isVisible) {
                footerGlow.style.opacity = '1';
            } else {
                footerGlow.style.opacity = '0.5';
            }
        });
    }
});

// Performance Optimization
document.addEventListener('DOMContentLoaded', function() {
    // Lazy load images when they come into view
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add floating particles to hero section
function createFloatingParticles() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(0, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
        `;
        particlesContainer.appendChild(particle);
    }
    
    heroBackground.appendChild(particlesContainer);
}

// Add floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize floating particles
createFloatingParticles();

// Add resize handler for responsive adjustments
window.addEventListener('resize', function() {
    // Recalculate positions if needed
    const navbar = document.querySelector('.navbar');
    if (window.innerWidth > 768) {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'Escape' to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }
});

// Advanced Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--gradient-neon);
        z-index: 10000;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.pageYOffset / scrollHeight) * 100;
        progressBar.style.width = `${scrollProgress}%`;
    });
}

// Smooth Page Transitions
function initPageTransitions() {
    // Add transition class to body
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Handle navigation clicks for smooth transitions
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Fade out effect
                document.body.style.opacity = '0.8';
                
                setTimeout(() => {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Fade in effect
                    setTimeout(() => {
                        document.body.style.opacity = '1';
                    }, 300);
                }, 200);
            }
        });
    });
}

// Magnetic Button Effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

// Scroll-Based Color Transitions
function initScrollColorTransitions() {
    const sections = document.querySelectorAll('section');
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop - 200 && scrollPosition < sectionTop + sectionHeight) {
                // Change navbar color based on section
                const colors = [
                    'rgba(10, 10, 15, 0.95)',
                    'rgba(26, 26, 46, 0.95)',
                    'rgba(10, 10, 15, 0.95)',
                    'rgba(26, 26, 46, 0.95)',
                    'rgba(10, 10, 15, 0.95)',
                    'rgba(26, 26, 46, 0.95)'
                ];
                
                if (navbar) {
                    navbar.style.background = colors[index] || colors[0];
                }
            }
        });
    });
}

// Initialize all advanced features
document.addEventListener('DOMContentLoaded', function() {
    initScrollProgress();
    initPageTransitions();
    initMagneticButtons();
    initScrollColorTransitions();
});

console.log('Xentriq website with enhanced animations initialized successfully! 🚀');
