// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Demo Tabs
const demoTabs = document.querySelectorAll('.demo-tab');
const demoScreens = document.querySelectorAll('.demo-screen');

demoTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetScreen = tab.getAttribute('data-tab');
        
        // Remove active class from all tabs and screens
        demoTabs.forEach(t => t.classList.remove('active'));
        demoScreens.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding screen
        tab.classList.add('active');
        document.querySelector(`[data-screen="${targetScreen}"]`).classList.add('active');
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(i => i.classList.remove('active'));
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for #signup and #login (they might be handled elsewhere)
        if (href === '#signup' || href === '#login') {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .faq-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add click handlers for CTA buttons
document.querySelectorAll('a[href="#signup"]').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        // Here you would redirect to your signup page
        // For now, we'll just show an alert
        alert('Redirecionando para página de cadastro...');
        // window.location.href = '/signup';
    });
});

document.querySelectorAll('a[href="#login"]').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        // Here you would redirect to your login page
        alert('Redirecionando para página de login...');
        // window.location.href = '/login';
    });
});

