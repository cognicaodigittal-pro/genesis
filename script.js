document.addEventListener('DOMContentLoaded', () => {
    // Lead Form Handling
    const leadForm = document.getElementById('lead-form');
    const formFeedback = document.getElementById('form-feedback');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect data (for demonstration)
            const formData = new FormData(leadForm);
            const data = Object.fromEntries(formData.entries());
            console.log('Lead Captured:', data);

            // Show success message
            formFeedback.textContent = 'Obrigado! Nossa equipe entrará em contato em breve.';
            formFeedback.style.color = '#25D366';
            
            // Reset form
            leadForm.reset();

            // Optional: Redirect to WhatsApp after 2 seconds with the message
            /*
            setTimeout(() => {
                const message = `Olá, meu nome é ${data.nome}. Gostaria de solicitar um orçamento para: ${data.descricao}`;
                const encodedMessage = encodeURIComponent(message);
                window.location.href = `https://wa.me/5562993067272?text=${encodedMessage}`;
            }, 2000);
            */
        });
    }

    // Simple Mobile Menu Toggle (Can be expanded if needed)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // This is a placeholder for a more complex mobile menu
            // For now, let's just alert or log
            console.log('Mobile menu clicked');
        });
    }

    // Intersection Observer for animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .about-text, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
});
