// Navigation mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

// Toggle mobile menu
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !message) {
            showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Votre message a été envoyé avec succès! Nous vous répondrons bientôt.', 'success');
        this.reset();
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">
                ${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}
            </span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                ×
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes slideInUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
    
    .install-prompt-content {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .install-prompt-icon {
        font-size: 24px;
    }
    
    .install-prompt-text h4 {
        margin: 0 0 5px 0;
        color: #333;
        font-size: 16px;
    }
    
    .install-prompt-text p {
        margin: 0;
        color: #666;
        font-size: 14px;
    }
    
    .install-prompt-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-left: auto;
    }
    
    .install-btn-install, .install-btn-dismiss {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
    }
    
    .install-btn-install {
        background: linear-gradient(135deg, #D4AF37, #B8941F);
        color: white;
    }
    
    .install-btn-install:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
    }
    
    .install-btn-dismiss {
        background: #f5f5f5;
        color: #666;
    }
    
    .install-btn-dismiss:hover {
        background: #e0e0e0;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-icon {
        font-weight: bold;
        font-size: 16px;
    }
    
    .notification-message {
        flex: 1;
        font-size: 14px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
        opacity: 0.8;
        transition: opacity 0.2s;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(notificationStyles);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVideoContainer = document.querySelector('.hero-video');
    
    if (heroVideoContainer) {
        const rate = scrolled * -0.5;
        heroVideoContainer.style.transform = `translateY(${rate}px)`;
    }
});

// Back to top button
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #D4AF37, #B8941F);
    color: white;
    border: none;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
`;

document.body.appendChild(backToTopButton);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

// Back to top functionality
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to back to top button
backToTopButton.addEventListener('mouseenter', () => {
    backToTopButton.style.transform = 'translateY(-2px)';
    backToTopButton.style.boxShadow = '0 6px 16px rgba(212, 175, 55, 0.4)';
});

backToTopButton.addEventListener('mouseleave', () => {
    backToTopButton.style.transform = 'translateY(0)';
    backToTopButton.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.3)';
});

// DOM Content Loaded - Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    // Initialize PWA
    initPWA();
    // Video management
    const heroVideo = document.querySelector('.hero-video video');
    if (heroVideo) {
        // Ensure video plays
        heroVideo.play().catch(error => {
            console.log('Video autoplay prevented:', error);
        });
        
        // Handle video loading errors
        heroVideo.addEventListener('error', () => {
            console.log('Video failed to load');
            const videoContainer = document.querySelector('.hero-video');
            if (videoContainer) {
                videoContainer.style.display = 'none';
            }
        });
    }
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.section-header, .timeline-item, .value-card, .collection-card, .service-card, .contact-item'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Initialize counters
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                    counterObserver.unobserve(counter);
                }
            });
        });
        
        counterObserver.observe(counter);
    });
    
    // Initialize stats counter animations
    initStatsCounters();
    
    // Initialize FAQ accordion
    initFAQ();
    
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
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
    
    images.forEach(img => imageObserver.observe(img));
});

// Window load event
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease 0.5s both';
    }
});

// Counter animation function
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Initialize stats counter animations
function initStatsCounters() {
    const statsCounters = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateStatsCounter(counter, target);
                statsObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statsCounters.forEach(counter => {
        statsObserver.observe(counter);
    });
}

// Initialize FAQ accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-icon');
                        if (otherAnswer) otherAnswer.style.maxHeight = null;
                        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                    answer.style.maxHeight = null;
                    if (icon) icon.style.transform = 'rotate(0deg)';
                } else {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    if (icon) icon.style.transform = 'rotate(45deg)';
                }
            });
        }
    });
}

// Animate stats counter
function animateStatsCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 40);
}

// PWA Service Worker Registration
 function initPWA() {
     if ('serviceWorker' in navigator) {
         window.addEventListener('load', () => {
             navigator.serviceWorker.register('/sw.js')
                 .then((registration) => {
                     console.log('SW registered: ', registration);
                     
                     // Check for updates
                     registration.addEventListener('updatefound', () => {
                         const newWorker = registration.installing;
                         newWorker.addEventListener('statechange', () => {
                             if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                 showNotification('Une nouvelle version est disponible! Rechargez la page pour la mettre à jour.', 'info');
                             }
                         });
                     });
                 })
                 .catch((registrationError) => {
                     console.log('SW registration failed: ', registrationError);
                 });
         });
     }
     
     // Install prompt
     let deferredPrompt;
     const installButton = document.getElementById('install-app-btn');
     
     window.addEventListener('beforeinstallprompt', (e) => {
         e.preventDefault();
         deferredPrompt = e;
         
         // Show install button
         if (installButton) {
             installButton.style.display = 'inline-block';
         }
         
         // Show install notification after 5 seconds
         setTimeout(() => {
             showInstallPrompt();
         }, 5000);
     });
     
     // Install button click handler
     if (installButton) {
         installButton.addEventListener('click', () => {
             if (deferredPrompt) {
                 deferredPrompt.prompt();
                 deferredPrompt.userChoice.then((choiceResult) => {
                     if (choiceResult.outcome === 'accepted') {
                         console.log('User accepted the install prompt');
                         showNotification('Application installée avec succès! 🎉', 'success');
                         installButton.style.display = 'none';
                     }
                     deferredPrompt = null;
                 });
             }
         });
     }
     
     // Check if app is already installed
     window.addEventListener('appinstalled', () => {
         console.log('PWA was installed');
         showNotification('Application installée! Vous pouvez maintenant l\'utiliser depuis votre écran d\'accueil.', 'success');
         if (installButton) {
             installButton.style.display = 'none';
         }
     });
     
     function showInstallPrompt() {
         if (deferredPrompt && !localStorage.getItem('installPromptDismissed')) {
             const installNotification = document.createElement('div');
             installNotification.className = 'install-prompt';
             installNotification.innerHTML = `
                 <div class="install-prompt-content">
                     <div class="install-prompt-icon">📱</div>
                     <div class="install-prompt-text">
                         <h4>Installer l'application</h4>
                         <p>Ajoutez Dar El Fassya à votre écran d'accueil pour un accès rapide et une meilleure expérience</p>
                     </div>
                     <div class="install-prompt-actions">
                         <button class="install-btn-install">Installer</button>
                         <button class="install-btn-dismiss">Plus tard</button>
                     </div>
                 </div>
             `;
             
             installNotification.style.cssText = `
                 position: fixed;
                 bottom: 20px;
                 left: 20px;
                 right: 20px;
                 background: white;
                 border-radius: 15px;
                 box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                 z-index: 10001;
                 padding: 20px;
                 animation: slideInUp 0.3s ease;
                 max-width: 400px;
                 margin: 0 auto;
             `;
             
             document.body.appendChild(installNotification);
             
             // Install button
             installNotification.querySelector('.install-btn-install').addEventListener('click', () => {
                 deferredPrompt.prompt();
                 deferredPrompt.userChoice.then((choiceResult) => {
                     if (choiceResult.outcome === 'accepted') {
                         console.log('User accepted the install prompt');
                         showNotification('Application installée avec succès! 🎉', 'success');
                         if (installButton) installButton.style.display = 'none';
                     }
                     deferredPrompt = null;
                     installNotification.remove();
                 });
             });
             
             // Dismiss button
             installNotification.querySelector('.install-btn-dismiss').addEventListener('click', () => {
                 localStorage.setItem('installPromptDismissed', 'true');
                 installNotification.style.animation = 'slideOutDown 0.3s ease';
                 setTimeout(() => installNotification.remove(), 300);
             });
         }
     }
 }

// Console welcome message
console.log('%c🌟 Bienvenue sur Dar El Fassya! 🌟', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
console.log('%cSite développé avec ❤️ pour une expérience utilisateur exceptionnelle', 'color: #6c757d; font-size: 12px;');