// KYTHOS Landing Page - JavaScript
// =============================================

// Global App State
const KYTHOS = {
    initialized: false,
    currentSection: null,
    animations: {
        particles: [],
        observers: []
    },
    forms: {
        newsletter: null
    }
};

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    if (KYTHOS.initialized) return;
    
    initializeNavigation();
    initializeScrollAnimations();
    initializeParticleSystem();
    initializeSystemDiagram();
    initializeForms();
    initializeScrollTracking();
    initializeTypingEffects();
    
    KYTHOS.initialized = true;
    console.log('🚀 KYTHOS Landing Page Initialized');
});

// Navigation Functions
// =============================================

function initializeNavigation() {
    const nav = document.querySelector('.nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            animateHamburger(navToggle);
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            resetHamburger(navToggle);
        });
    });
    
    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.style.background = 'rgba(10, 11, 20, 0.98)';
            nav.style.backdropFilter = 'blur(30px)';
        } else {
            nav.style.background = 'rgba(10, 11, 20, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
        }
        
        // Auto-hide nav on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Smooth scroll to sections
    initializeSmoothScroll();
}

function animateHamburger(toggle) {
    const spans = toggle.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
}

function resetHamburger(toggle) {
    const spans = toggle.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
}

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Particle System
// =============================================

function initializeParticleSystem() {
    const particleContainer = document.querySelector('.hero-particles');
    if (!particleContainer) return;
    
    // Create initial particles
    createParticles(particleContainer, 15);
    
    // Regenerate particles periodically
    setInterval(() => {
        refreshParticles(particleContainer);
    }, 10000);
}

function createParticles(container, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size and position
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.opacity = Math.random() * 0.6 + 0.2;
        
        // Random animation delay and duration
        particle.style.animationDelay = `${Math.random() * 3}s`;
        particle.style.animationDuration = `${Math.random() * 4 + 4}s`;
        
        container.appendChild(particle);
        KYTHOS.animations.particles.push(particle);
    }
}

function refreshParticles(container) {
    // Remove old particles
    KYTHOS.animations.particles.forEach(particle => {
        if (particle.parentNode) {
            particle.style.opacity = '0';
            setTimeout(() => particle.remove(), 500);
        }
    });
    
    KYTHOS.animations.particles = [];
    
    // Create new particles
    setTimeout(() => createParticles(container, 15), 500);
}

// Scroll Animations
// =============================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(`
        .problem-card, .feature-card, .integration-card,
        .hero-stats .stat, .vision-feature, .cta-content
    `);
    
    animatableElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.transitionDelay = `${index * 0.1}s`;
        
        observer.observe(el);
    });
    
    KYTHOS.animations.observers.push(observer);
}

function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add special effects for certain elements
            if (entry.target.classList.contains('stat')) {
                animateCounter(entry.target.querySelector('.stat-number'));
            }
        }
    });
}

// Counter Animation
function animateCounter(element) {
    if (!element || element.dataset.animated) return;
    
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const suffix = element.textContent.replace(/\d/g, '');
    let current = 0;
    const increment = target / 60; // 60 frames at 60fps = 1 second
    
    element.dataset.animated = 'true';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16); // ~60fps
}

// System Diagram Animation
// =============================================

function initializeSystemDiagram() {
    const diagram = document.querySelector('.system-diagram');
    if (!diagram) return;
    
    // Create connection lines between nodes
    createDiagramConnections(diagram);
    
    // Add hover effects to nodes
    const nodes = diagram.querySelectorAll('.ring-node, .center-node');
    nodes.forEach(node => {
        node.addEventListener('mouseenter', () => {
            highlightConnections(node);
        });
        
        node.addEventListener('mouseleave', () => {
            resetConnections();
        });
    });
}

function createDiagramConnections(diagram) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.inset = '0';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '-1';
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    
    // Create animated lines
    for (let i = 0; i < 6; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '50%');
        line.setAttribute('y1', '50%');
        
        const angle = (i * 60) * (Math.PI / 180);
        const x = 50 + Math.cos(angle) * 40;
        const y = 50 + Math.sin(angle) * 40;
        
        line.setAttribute('x2', `${x}%`);
        line.setAttribute('y2', `${y}%`);
        line.setAttribute('stroke', 'rgba(59, 130, 246, 0.3)');
        line.setAttribute('stroke-width', '2');
        line.style.opacity = '0.5';
        
        svg.appendChild(line);
    }
    
    diagram.appendChild(svg);
}

function highlightConnections(node) {
    const diagram = node.closest('.system-diagram');
    const lines = diagram.querySelectorAll('line');
    lines.forEach(line => {
        line.style.stroke = 'rgba(59, 130, 246, 0.8)';
        line.style.strokeWidth = '3';
        line.style.opacity = '1';
    });
}

function resetConnections() {
    const lines = document.querySelectorAll('.system-diagram line');
    lines.forEach(line => {
        line.style.stroke = 'rgba(59, 130, 246, 0.3)';
        line.style.strokeWidth = '2';
        line.style.opacity = '0.5';
    });
}

// Form Handling
// =============================================

function initializeForms() {
    const newsletterForm = document.querySelector('.cta-form');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    
    // Real-time email validation
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if (emailInput) {
        emailInput.addEventListener('input', handleEmailValidation);
        emailInput.addEventListener('blur', handleEmailValidation);
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const submitBtn = form.querySelector('button');
    
    if (!validateEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Animate button
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Joining...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showFormMessage('🎉 Welcome to KYTHOS! Check your inbox for next steps.', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Track event
        trackEvent('newsletter_signup', { email_domain: email.split('@')[1] });
    }, 2000);
}

function handleEmailValidation(e) {
    const input = e.target;
    const isValid = validateEmail(input.value);
    
    if (input.value && !isValid) {
        input.style.borderColor = '#ef4444';
        input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    } else {
        input.style.borderColor = 'var(--border-color)';
        input.style.boxShadow = 'none';
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) existingMessage.remove();
    
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.innerHTML = message;
    messageEl.style.cssText = `
        margin-top: 1rem;
        padding: 0.75rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.9rem;
        background: ${type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)'};
        border: 1px solid ${type === 'error' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 197, 94, 0.3)'};
        color: ${type === 'error' ? '#ef4444' : '#22c55e'};
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
    `;
    
    const form = document.querySelector('.cta-form');
    form.appendChild(messageEl);
    
    // Animate in
    setTimeout(() => {
        messageEl.style.opacity = '1';
        messageEl.style.transform = 'translateY(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.style.opacity = '0';
            messageEl.style.transform = 'translateY(-10px)';
            setTimeout(() => messageEl.remove(), 300);
        }
    }, 5000);
}

// Scroll Tracking & Analytics
// =============================================

function initializeScrollTracking() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';
    
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                if (sectionId !== currentSection) {
                    currentSection = sectionId;
                    KYTHOS.currentSection = sectionId;
                    
                    // Update nav active state
                    updateNavActiveState(sectionId);
                    
                    // Track section view
                    trackEvent('section_view', { section: sectionId });
                }
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => sectionObserver.observe(section));
}

function updateNavActiveState(sectionId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// Typing Effects
// =============================================

function initializeTypingEffects() {
    const typewriterElements = document.querySelectorAll('[data-typewriter]');
    
    typewriterElements.forEach(element => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.typed) {
                    typeWriter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    });
}

function typeWriter(element) {
    const text = element.dataset.typewriter;
    const speed = parseInt(element.dataset.speed) || 50;
    
    element.innerHTML = '';
    element.dataset.typed = 'true';
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            
            // Add blinking cursor
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            cursor.style.cssText = `
                display: inline-block;
                background: var(--primary-blue);
                width: 2px;
                height: 1.2em;
                margin-left: 2px;
                animation: blink 1s infinite;
            `;
            element.appendChild(cursor);
        }
    }, speed);
}

// Analytics & Tracking
// =============================================

function trackEvent(eventName, properties = {}) {
    // In a real app, this would send to your analytics service
    console.log('📊 Event:', eventName, properties);
    
    // Example integration with common analytics services:
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Mixpanel
    if (typeof mixpanel !== 'undefined') {
        mixpanel.track(eventName, properties);
    }
    
    // Custom analytics
    if (window.KYTHOS_ANALYTICS) {
        window.KYTHOS_ANALYTICS.track(eventName, properties);
    }
}

// Performance Monitoring
// =============================================

function initializePerformanceMonitoring() {
    // Monitor Core Web Vitals
    if ('web-vital' in window) {
        import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
            getCLS(metric => trackEvent('performance_cls', metric));
            getFID(metric => trackEvent('performance_fid', metric));
            getFCP(metric => trackEvent('performance_fcp', metric));
            getLCP(metric => trackEvent('performance_lcp', metric));
            getTTFB(metric => trackEvent('performance_ttfb', metric));
        });
    }
    
    // Monitor page load time
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        trackEvent('page_load_time', { duration: loadTime });
    });
}

// Keyboard Navigation
// =============================================

function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // ESC to close mobile menu
        if (e.key === 'Escape') {
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                resetHamburger(navToggle);
            }
        }
        
        // Enter to submit newsletter form
        if (e.key === 'Enter' && e.target.type === 'email') {
            e.target.closest('form').dispatchEvent(new Event('submit'));
        }
    });
}

// Dark Mode Toggle (Future Feature)
// =============================================

function initializeDarkModeToggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Listen for system dark mode changes
    prefersDark.addEventListener('change', (e) => {
        if (e.matches) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    });
}

// Utility Functions
// =============================================

function debounce(func, wait) {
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Error Handling
// =============================================

window.addEventListener('error', (e) => {
    trackEvent('javascript_error', {
        message: e.message,
        filename: e.filename,
        line: e.lineno,
        column: e.colno
    });
});

window.addEventListener('unhandledrejection', (e) => {
    trackEvent('promise_rejection', {
        reason: e.reason.toString()
    });
});

// CSS Animation Classes
// =============================================

// Add these styles dynamically for JavaScript-controlled animations
const dynamicStyles = `
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        animation: fadeIn 0.6s ease forwards;
    }
    
    @keyframes fadeIn {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-link.active::after {
        width: 100%;
    }
    
    .particle {
        pointer-events: none;
        z-index: 1;
    }
`;

// Inject dynamic styles
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Initialize additional features on load
window.addEventListener('load', () => {
    initializePerformanceMonitoring();
    initializeKeyboardNavigation();
    initializeDarkModeToggle();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KYTHOS;
}

console.log('🎯 KYTHOS JavaScript Loaded Successfully');