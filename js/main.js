const revealTargets = document.querySelectorAll('[data-reveal]');

if (revealTargets.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach((el) => revealObserver.observe(el));
} else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
}

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const status = document.getElementById('form-status');
    const submitBtn = contactForm.querySelector('.send-btn');

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        status.textContent = 'Enviando...';
        status.className = 'form-status';
        submitBtn.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                status.textContent = '¡Mensaje enviado! Te responderé pronto.';
                status.classList.add('success');
                contactForm.reset();
            } else {
                status.textContent = 'No se pudo enviar. Intenta de nuevo.';
                status.classList.add('error');
            }
        } catch (error) {
            status.textContent = 'Error de conexión. Intenta de nuevo.';
            status.classList.add('error');
        } finally {
            submitBtn.disabled = false;
        }
    });
}
