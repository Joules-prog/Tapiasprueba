document.addEventListener("DOMContentLoaded", async () => {
  try {
    const headerRes = await fetch('/header.html');
    const footerRes = await fetch('/footer.html');

    if (!headerRes.ok || !footerRes.ok) {
      throw new Error('No se pudo cargar header/footer');
    }

    document.getElementById('headerPrincipal').innerHTML = await headerRes.text();
    document.getElementById('footer').innerHTML = await footerRes.text();

    // Reinicializar menú
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    toggle?.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
    });

  } catch (err) {
    console.error('Error cargando partes comunes:', err);
  }

  
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('contactForm');
  const modal = document.getElementById('successModal');
  const FORM_ENDPOINT = 'https://formspree.io/f/mgoparbj';

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita redirección

    const data = new FormData(form);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        form.reset(); // Limpia formulario
        modal.classList.add('show'); // Muestra modal
        setTimeout(() => modal.classList.remove('show'), 3000); // Oculta después de 3s
      } else {
        alert('❌ Error al enviar el correo');
      }
    } catch (error) {
      alert('❌ Error de conexión');
    }
  });
});