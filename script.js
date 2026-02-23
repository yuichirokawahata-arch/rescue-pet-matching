document.addEventListener('DOMContentLoaded', () => {
    // === Filter Functionality ===
    const filterBtns = document.querySelectorAll('.filter-btn');
    const petCards = document.querySelectorAll('.pet-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            petCards.forEach(card => {
                // First animate out
                card.classList.remove('fade-in');
                card.classList.add('fade-out');

                setTimeout(() => {
                    const cardType = card.getAttribute('data-type');
                    
                    if (filterValue === 'all' || filterValue === cardType) {
                        card.classList.remove('hide');
                        // Force a reflow for animation to restart
                        void card.offsetWidth;
                        card.classList.remove('fade-out');
                        card.classList.add('fade-in');
                    } else {
                        card.classList.add('hide');
                    }
                }, 300); // Wait for fade-out animation
            });
        });
    });

    // === Smooth Scrolling for Ancher Links ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80; // Height of sticky header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // === Intersection Observer for Scroll Animations ===
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observer to sections
    document.querySelectorAll('.section-title, .flow-steps .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        // Add CSS rule dynamically for these elements
        el.classList.add('scroll-anim-element');
        
        observer.observe(el);
    });
});

// Add dynamic CSS for scroll animations
const style = document.createElement('style');
style.textContent = `
    .scroll-anim-element.fade-in {
        animation: slideUpFade 0.6s ease forwards;
    }
    @keyframes slideUpFade {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
