// Portfolio Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    createParticles();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initNavHighlight();
    initContactForm();
    initGlitchEffect();
    initTypingAnimation();
    createScrollProgress();
    createCursorGlow();
    initEasterEgg();
    initKeyboardNav();
});

// ========== PARTICLE SYSTEM ==========
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.querySelector('.moving-bg').appendChild(particlesContainer);
    
    const particleCount = 60;
    const colors = ['#c41e3a', '#ff0033', '#9d00ff', '#b967ff', '#00ff9f', '#00ffaa'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.opacity = Math.random() * 0.6 + 0.3;
        
        // Random color from cyberpunk palette
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
        
        particlesContainer.appendChild(particle);
    }
}
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    document.addEventListener('click', function(event) {
        const isClickInside = hamburger.contains(event.target) || navMenu.contains(event.target);
        if (!isClickInside) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========== SMOOTH SCROLLING ==========
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== SCROLL ANIMATIONS (FADE IN) ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll(
        '.skill-category, .project-card, .about-content, .contact-content, .section-title'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    staggeredAnimation('.skills-grid', '.skill-category');
    staggeredAnimation('.projects-grid', '.project-card');
}

function staggeredAnimation(parentSelector, childSelector) {
    const parent = document.querySelector(parentSelector);
    if (!parent) return;
    
    const children = parent.querySelectorAll(childSelector);
    children.forEach((child, index) => {
        child.style.transitionDelay = (index * 0.1) + 's';
    });
}

// ========== NAVIGATION HIGHLIGHT ON SCROLL ==========
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('header');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    function highlightNav() {
        const scrollPos = window.scrollY + 100;
        
        // Add scrolled class to header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', throttle(highlightNav, 50));
    highlightNav(); // Initial call
}

// ========== CONTACT FORM ==========
// Note: Form now uses native mailto: - no JS handling needed
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Prepare email body
        const subject = encodeURIComponent(`Portfolio Contact: ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Phone: ${phone || 'Not provided'}\n\n` +
            `Message:\n${message}`
        );
        
        // Create mailto link
        const mailtoLink = `mailto:mikaillamalubay@smcbi.edu.ph?subject=${subject}&body=${body}`;
        
        // Show sending state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'OPENING EMAIL...';
        submitBtn.disabled = true;
        
        // Small delay for UX
        setTimeout(() => {
            showNotification('Opening your email client...', 'success');
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Reset form after a delay
            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        }, 800);
    });
}
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'SENDING...';
        submitBtn.disabled = true;
        
        setTimeout(function() {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(400px); opacity: 0; } }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => notification.remove(), 4000);
}

// ========== GLITCH EFFECT ON HERO TITLE ==========
function initGlitchEffect() {
    const heroTitle = document.querySelector('.hero-content h2');
    if (!heroTitle) return;
    
    heroTitle.classList.add('glitch');
    heroTitle.setAttribute('data-text', heroTitle.textContent);
    
    setInterval(() => {
        if (Math.random() > 0.7) triggerGlitch(heroTitle);
    }, 2000);
}

function triggerGlitch(element) {
    const originalText = element.textContent;
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let iterations = 0;
    
    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                return index < iterations ? originalText[index] : glitchChars[Math.floor(Math.random() * glitchChars.length)];
            })
            .join('');
        
        if (iterations >= originalText.length) {
            clearInterval(interval);
            element.textContent = originalText;
        }
        iterations += 1 / 3;
    }, 30);
}

// ========== SCROLL PROGRESS INDICATOR ==========
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height * 100).toFixed(2);
        progressBar.style.width = scrolled + '%';
    });
}

// ========== CURSOR GLOW EFFECT ==========
function createCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    
    const colors = [
        'radial-gradient(circle, rgba(196, 30, 58, 0.15) 0%, rgba(157, 0, 255, 0.1) 50%, rgba(0, 255, 159, 0.05) 100%)',
        'radial-gradient(circle, rgba(157, 0, 255, 0.15) 0%, rgba(0, 255, 159, 0.1) 50%, rgba(196, 30, 58, 0.05) 100%)',
        'radial-gradient(circle, rgba(0, 255, 159, 0.15) 0%, rgba(196, 30, 58, 0.1) 50%, rgba(157, 0, 255, 0.05) 100%)'
    ];
    let colorIndex = 0;
    
    document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
    
    // Cycle colors smoothly
    setInterval(() => {
        colorIndex = (colorIndex + 1) % colors.length;
        glow.style.background = colors[colorIndex];
    }, 3000);
    
    // Intensify on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-tag, .contact-item, .skill-category');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            glow.style.transform = 'translate(-50%, -50%) scale(1.3)';
            glow.style.opacity = '1';
        });
        el.addEventListener('mouseleave', () => {
            glow.style.transform = 'translate(-50%, -50%) scale(1)';
            glow.style.opacity = '0.8';
        });
    });
}

// ========== TYPING/DECODING ANIMATION ==========
function initTypingAnimation() {
    const subtitle = document.getElementById('heroSubtitle');
    if (!subtitle) return;
    
    const originalText = subtitle.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let iterations = 0;
    
    subtitle.setAttribute('data-text', originalText);
    subtitle.classList.add('decode-text');
    
    setTimeout(() => {
        const interval = setInterval(() => {
            subtitle.textContent = originalText
                .split('')
                .map((letter, index) => {
                    return index < iterations 
                        ? originalText[index] 
                        : chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            if (iterations >= originalText.length) {
                clearInterval(interval);
                subtitle.textContent = originalText;
            }
            iterations += 0.5; // Faster decoding
        }, 25); // Smoother, faster animation
    }, 800);
}

// ========== EASTER EGG: KONAMI CODE ==========
function initEasterEgg() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', e => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateEasterEgg() {
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) heroTitle.classList.add('rainbow-text');
    
    showNotification('CYBERPUNK MODE ACTIVATED!', 'success');
    
    setTimeout(() => {
        if (heroTitle) heroTitle.classList.remove('rainbow-text');
    }, 5000);
}

// ========== KEYBOARD NAVIGATION ==========
function initKeyboardNav() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
}

// ========== CONTACT FORM HANDLING ==========
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        if (!name || !email || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Build email body with proper formatting
        const body = `Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Message:
${message}`;
        
        // Encode for URL
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const encodedBody = encodeURIComponent(body);
        
        // Try Gmail web first (works in browser)
        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=mikaillamalubay@smcbi.edu.ph&su=${subject}&body=${encodedBody}`;
        
        // Fallback to default mailto
        const mailtoLink = `mailto:mikaillamalubay@smcbi.edu.ph?subject=${subject}&body=${encodedBody}`;
        
        // Show feedback
        showNotification('Opening email client...', 'success');
        
        // Try Gmail first, with fallback
        setTimeout(() => {
            // Open in new tab/window for better UX
            window.open(gmailLink, '_blank');
            
            // Also try mailto as backup (some browsers handle this better)
            setTimeout(() => {
                window.location.href = mailtoLink;
            }, 100);
        }, 300);
        
        // Reset form
        setTimeout(() => {
            form.reset();
        }, 500);
    });
}

// ========== PERFORMANCE UTILITY ==========
function throttle(func, wait) {
    let timeout = null;
    let previous = 0;
    
    return function() {
        const now = Date.now();
        const context = this;
        const args = arguments;
        
        if (now - previous > wait) {
            if (timeout) {
                clearTimeout(timeout);
                timeout = null;
            }
            previous = now;
            func.apply(context, args);
        } else if (!timeout) {
            timeout = setTimeout(() => {
                previous = Date.now();
                timeout = null;
                func.apply(context, args);
            }, wait - (now - previous));
        }
    };
}
