// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // optionally unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -20px 0px' });
    
    animatedElements.forEach(el => observer.observe(el));
    
    // tiny hover animation for stat cards & service items (already in css)
    // Newsletter form simple alert simulation (non-intrusive)
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value.trim() !== '') {
                alert(`Thanks for subscribing, ${emailInput.value}! Stay tuned for updates.`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
    // optional: smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== "#" && href !== "#!" && href !== "") {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Add nice counters? Not needed but optional - but we preserve stats as numbers
    // just to meet dynamic vibe: ensure empty images don't break layout
    const allEmptyImgs = document.querySelectorAll('.empty-img-placeholder img');
    allEmptyImgs.forEach(img => {
        img.removeAttribute('src'); // keep empty src as required, but style handles background
        img.alt = "visual element";
    });
});