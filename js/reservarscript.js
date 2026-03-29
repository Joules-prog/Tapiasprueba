document.addEventListener('DOMContentLoaded', async () => {
  try {
    // --- Cargar header y footer ---
    const headerRes = await fetch('/header.html');
    const footerRes = await fetch('/footer.html');
    if (!headerRes.ok || !footerRes.ok) throw new Error('No se pudo cargar header/footer');

    document.getElementById('headerPrincipal').innerHTML = await headerRes.text();
    document.getElementById('footer').innerHTML = await footerRes.text();

    // --- Menú ---
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    toggle?.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
    });

    // --- Inputs ---
    const fechaInput = document.querySelector('input[name="Fecha"]');
    const horaInput = document.querySelector('input[name="Hora"]');

    // --- Flatpickr para fecha ---
    if(fechaInput){
      flatpickr(fechaInput, {
        minDate: "today",
        dateFormat: "Y-m-d",
        allowInput: true,
        disableMobile: false // permite que funcione en móviles
      });
    }

    // --- Flatpickr para hora ---
    if(horaInput){
      flatpickr(horaInput, {
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        minTime: "09:00",
        maxTime: "18:00",
        allowInput: true,
        disableMobile: false
      });
    }

    // --- Formulario ---
    const form = document.querySelector('.reserva-ui-form');
    if(form) {
      const params = new URLSearchParams(window.location.search);
      if(params.get("fecha") && fechaInput) fechaInput.value = params.get("fecha");
      if(params.get("hora") && horaInput) horaInput.value = params.get("hora");
      if(params.get("personas")) form.querySelector('select[name="personas"]').value = params.get("personas");

      form.addEventListener('submit', async function(e){
        e.preventDefault();
        if (!form.checkValidity()) return;

        const nombreVal = form.Nombre?.value || "";
        const correoVal = form.Correo?.value || "";
        const fechaVal = form.Fecha?.value || "";
        const horaVal = form.Hora?.value || "";
        const personasVal = form.Personas?.value || "";

        // Enviar a Google Sheets
        try {
          await fetch('https://script.google.com/macros/s/AKfycbz7faOwX-ZFALobUZ2JTgQ3FtvzvY3wpq_Ah0OdsbDKEJjIz3h413DnxqJ2cZ7N7INdIw/exec', {
            method: 'POST',
            body: new FormData(form)
          });
          console.log("Datos enviados a Google Sheet");
        } catch (error) {
          console.error("Error enviando a Google Sheet:", error);
        }

        // Enviar a WhatsApp
        const mensaje = `Hola, quiero hacer una reservación:
- Nombre: ${nombreVal}
- Fecha: ${fechaVal}
- Hora: ${horaVal}
- Personas: ${personasVal}
- Correo: ${correoVal}`;
        const telefono = "527223501551";
        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, "_blank");
      });
    }

  } catch(err) {
    console.error('Error cargando partes comunes:', err);
  }
});