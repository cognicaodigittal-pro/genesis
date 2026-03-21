document.addEventListener('DOMContentLoaded', () => {

    // Header scroll setup
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Form Handling
    const leadForm = document.getElementById('lead-form');
    const formFeedback = document.getElementById('form-feedback');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formFeedback.textContent = 'Solicitação recebida. Um especialista entrará em contato em breve.';
            formFeedback.style.color = 'var(--gold)';
            leadForm.reset();
        });
    }

    // Scroll Animation Observer (Fade in up)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once it's visible so it doesn't animate out
                animateObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        animateObserver.observe(el);
    });

    // Mobile menu toggle (placeholder logic)
    const toggle = document.querySelector('.menu-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            alert('Menu Mobile - Esta funcionalidade exige estrutura DOM extra para a cortina do menu.');
        });
    }
});
