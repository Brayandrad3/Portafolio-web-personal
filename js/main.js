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
