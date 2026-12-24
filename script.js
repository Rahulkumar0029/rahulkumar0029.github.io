/* ============================================
   RAHUL KUMAR BISHNOI PORTFOLIO
   JavaScript Interactivity & Animations
   ============================================ */

// ============================================
// 1. INITIALIZATION & DOM ELEMENTS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully');
    
    initializeParticles();
    initializeTypingAnimation();
    initializeNavigation();
    initializeScrollAnimations();
    initializeBackToTopButton();
    initializeContactForm();
    hideLoadingScreen();
});

// ============================================
// 2. PARTICLES BACKGROUND
// ============================================

function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = window.innerWidth < 768 ? 30 : 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    // Random size
    const size = Math.random() * 3 + 1;
    
    // Random duration and distance
    const duration = Math.random() * 20 + 10;
    const distanceY = Math.random() * 100 - 50;
    const distanceX = Math.random() * 100 - 50;
    const opacity = Math.random() * 0.5 + 0.1;
    
    particle.style.left = x + '%';
    particle.style.top = y + '%';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.setProperty('--duration', duration + 's');
    particle.style.setProperty('--distance-y', distanceY + 'px');
    particle.style.setProperty('--distance-x', distanceX + 'px');
    particle.style.setProperty('--opacity', opacity);
    
    container.appendChild(particle);
}

// ============================================
// 3. TYPING ANIMATION
// ============================================

function initializeTypingAnimation() {
    const typingText = document.getElementById('typingText');
    const phrases = [
        'Full-Stack Developer',
        'AI & ML Engineer',
        'Co-Founder & Director, SponExus',
        'Junior Developer, RYM Grenergy',
        'B.Tech CSE (AI & ML) Student'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayBetweenPhrases = 3000;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        const displayText = currentPhrase.substring(0, charIndex);
        
        typingText.textContent = displayText;
        
        if (!isDeleting) {
            // Typing
            if (charIndex < currentPhrase.length) {
                charIndex++;
                setTimeout(type, typingSpeed);
            } else {
                // Wait before deleting
                setTimeout(() => {
                    isDeleting = true;
                    type();
                }, delayBetweenPhrases);
            }
        } else {
            // Deleting
            if (charIndex > 0) {
                charIndex--;
                setTimeout(type, deletingSpeed);
            } else {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, 500);
            }
        }
    }
    
    type();
}

// ============================================
// 4. NAVIGATION
// ============================================

function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    const navOverlay = document.getElementById('navOverlay');

    function openMenu() {
        hamburger.classList.add('active');
        navMenu.classList.add('active');
        navOverlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when overlay is clicked
    navOverlay.addEventListener('click', closeMenu);
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

// ============================================
// 5. SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    // Add scroll-reveal class to elements
    const elementsToReveal = document.querySelectorAll(
        '.about-text, .about-features, .feature-box, ' +
        '.skill-category, .project-card, .cert-card, ' +
        '.timeline-item, .journey-item, .hobby-card, ' +
        '.info-card, .contact-form, .timeline-item'
    );
    
    elementsToReveal.forEach(el => {
        el.classList.add('scroll-reveal');
    });
    
    // Observe elements for reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elementsToReveal.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// 6. BACK TO TOP BUTTON
// ============================================

function initializeBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 7. CONTACT FORM
// ============================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    const form = e.target;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitBtn = form.querySelector('button[type="submit"]');

    // Client-side validation — let Formspree handle the actual send
    if (!name || !email || !subject || !message) {
        e.preventDefault();
        showNotification('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        e.preventDefault();
        showNotification('Please enter a valid email address.', 'error');
        return;
    }

    // Show sending state
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    // Formspree will POST and redirect back; intercept with fetch for a smooth UX
    e.preventDefault();
    const data = new FormData(form);

    fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
    })
    .then(res => {
        if (res.ok) {
            showNotification('Message sent! I\'ll get back to you soon. 🚀', 'success');
            form.reset();
        } else {
            return res.json().then(data => {
                const errorMsg = data.errors ? data.errors.map(e => e.message).join(', ') : 'Something went wrong. Try emailing directly.';
                showNotification(errorMsg, 'error');
            });
        }
    })
    .catch(() => {
        showNotification('Network error. Please email me directly at rahulkumarbishnoipb@gmail.com', 'error');
    })
    .finally(() => {
        submitBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
        submitBtn.disabled = false;
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const styles = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
        backdrop-filter: blur(10px);
        border: 1px solid;
        max-width: 400px;
    `;
    
    if (type === 'success') {
        notification.style.cssText = styles + `
            background: rgba(0, 255, 136, 0.1);
            color: #00ff88;
            border-color: #00ff88;
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
        `;
    } else {
        notification.style.cssText = styles + `
            background: rgba(255, 0, 0, 0.1);
            color: #ff6b6b;
            border-color: #ff6b6b;
            box-shadow: 0 0 20px rgba(255, 0, 0, 0.3);
        `;
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ============================================
// 8. HIDE LOADING SCREEN
// ============================================

function hideLoadingScreen() {
    // If you want to add a loading screen, uncomment below:
    // const loader = document.querySelector('.loader');
    // if (loader) {
    //     setTimeout(() => {
    //         loader.classList.add('hidden');
    //     }, 1500);
    // }
}

// ============================================
// 9. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 10. SKILL BARS ANIMATION
// ============================================

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const parent = bar.parentElement;
        const observerForBars = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.style.width;
                    entry.target.style.width = '0';
                    
                    setTimeout(() => {
                        entry.target.style.animation = 'growWidth 0.8s ease-out forwards';
                        entry.target.style.width = width;
                    }, 100);
                    
                    observerForBars.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observerForBars.observe(bar);
    });
}

animateSkillBars();

// ============================================
// 11. PROJECT CARD INTERACTIONS
// ============================================

function initializeProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = 10;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = 1;
        });
    });
}

initializeProjectCards();

// ============================================
// 12. DYNAMIC CONTENT UPDATES
// ============================================

// Function to update personal information
function updatePersonalInfo(info) {
    // Update name in navbar and hero
    document.querySelectorAll('[data-field="name"]').forEach(el => {
        el.textContent = info.name || el.textContent;
    });
    
    // Update email
    document.querySelectorAll('[href^="mailto"]').forEach(el => {
        if (info.email) {
            el.href = `mailto:${info.email}`;
            el.textContent = info.email;
        }
    });
    
    // Update social links
    if (info.github) {
        document.querySelectorAll('[href*="github"]').forEach(el => {
            el.href = `https://github.com/${info.github}`;
        });
    }
    
    if (info.linkedin) {
        document.querySelectorAll('[href*="linkedin"]').forEach(el => {
            el.href = `https://linkedin.com/in/${info.linkedin}`;
        });
    }
}

// Example: Can be called to update info dynamically
// updatePersonalInfo({
//     name: 'Rahul Kumar Bishnoi',
//     email: 'rahul@example.com',
//     github: 'rahulkumarbishnoi',
//     linkedin: 'rahul-kumar-bishnoi'
// });

// ============================================
// 13. CERTIFICATE FILTERING (if needed)
// ============================================

function createCertificateFilter() {
    const categories = ['All', 'AI', 'Cloud', 'Development', 'Research'];
    const filterContainer = document.querySelector('.certifications');
    
    // This can be extended to add filtering functionality
    // Uncomment and modify as needed for your use case
}

// ============================================
// 14. MOBILE OPTIMIZATIONS
// ============================================

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Reduce particle count on mobile
if (isMobileDevice()) {
    // Particles already optimized in initializeParticles
}

// ============================================
// 15. PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images (if added in future)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// 16. KEYBOARD ACCESSIBILITY
// ============================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const navOverlay = document.getElementById('navOverlay');
        
        if (hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            if (navOverlay) navOverlay.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    }
    
    // Scroll to top on Home key
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ============================================
// 17. THEME CUSTOMIZATION (OPTIONAL)
// ============================================

// Function to switch between themes (if needed in future)
function switchTheme(themeName) {
    const themes = {
        dark: {
            '--bg-dark': '#0a0e27',
            '--accent-cyan': '#00d9ff',
            '--accent-green': '#00ff88',
        },
        // Can add more themes here
    };
    
    if (themes[themeName]) {
        Object.entries(themes[themeName]).forEach(([key, value]) => {
            document.documentElement.style.setProperty(key, value);
        });
    }
}

// ============================================
// 18. WINDOW RESIZE HANDLER
// ============================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate on resize if needed
        updateActiveNavLink();

        // If resized back to desktop, close the mobile menu
        if (window.innerWidth > 768) {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            const navOverlay = document.getElementById('navOverlay');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            if (navOverlay) navOverlay.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    }, 250);
});

// ============================================
// 19. ANALYTICS & TRACKING (OPTIONAL)
// ============================================

// Simple page view tracking (can be integrated with Google Analytics)
function trackPageView() {
    console.log('Page viewed:', document.title);
    // In production, send to analytics service
    // gtag('event', 'page_view', {
    //     'page_title': document.title,
    //     'page_path': window.location.pathname
    // });
}

trackPageView();

// ============================================
// 20. UTILITY FUNCTIONS
// ============================================

// Function to copy email to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Function to download resume
function downloadResume() {
    const resumePath = '[Add Resume PDF Path]';
    if (resumePath !== '[Add Resume PDF Path]') {
        const link = document.createElement('a');
        link.href = resumePath;
        link.download = 'Rahul_Kumar_Bishnoi_Resume.pdf';
        link.click();
    } else {
        showNotification('Resume file not yet configured', 'error');
    }
}

// ============================================
// 21. CUSTOM CURSOR (OPTIONAL - PREMIUM FEATURE)
// ============================================

// Uncomment to enable custom cursor
/*
const cursor = document.createElement('div');
cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #00d9ff;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    display: none;
`;
document.body.appendChild(cursor);

const cursorDot = document.createElement('div');
cursorDot.style.cssText = `
    width: 4px;
    height: 4px;
    background: #00d9ff;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 10000;
    display: none;
`;
document.body.appendChild(cursorDot);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
    cursorDot.style.left = e.clientX - 2 + 'px';
    cursorDot.style.top = e.clientY - 2 + 'px';
});

document.addEventListener('mouseenter', () => {
    cursor.style.display = 'block';
    cursorDot.style.display = 'block';
});

document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
    cursorDot.style.display = 'none';
});
*/

// ============================================
// 22. CONSOLE MESSAGE
// ============================================

console.log('%c🚀 Welcome to Rahul Kumar Bishnoi\'s Portfolio!', 'color: #00d9ff; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with pure HTML, CSS & JavaScript | Made with ambition & innovation', 'color: #00ff88; font-size: 12px;');
console.log('%cOpen positions: Developer, AI Engineer, Startup Builder | Connect: [Your-Email]@gmail.com', 'color: #0080ff; font-size: 12px;');
