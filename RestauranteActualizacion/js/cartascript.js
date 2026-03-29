async function loadCommonParts() {
  try {
    const headerRes = await fetch('/header.html');
    const footerRes = await fetch('/footer.html');

    if (!headerRes.ok || !footerRes.ok) {
      throw new Error('No se pudo cargar header/footer');
    }

    document.getElementById('headerPrincipal').innerHTML = await headerRes.text();
    document.getElementById('footer').innerHTML = await footerRes.text();

    // Menú hamburguesa
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    toggle?.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
    });


    // ===============================
    // Galería con marca de agua y zoom
    // ===============================
 const isMobile = window.innerWidth <= 768; // detectar móvil
const images = document.querySelectorAll('.galeria img');
const overlay = document.getElementById('overlay');

if (!isMobile) {
  // Desktop: clic para ampliar
  images.forEach(img => {
    img.addEventListener('click', (e) => {
      if (!img.classList.contains('ampliada')) {
        img.classList.add('ampliada');
        overlay.style.display = 'block';
      } else {
        img.classList.remove('ampliada');
        overlay.style.display = 'none';
      }
      e.stopPropagation();
    });
  });

  overlay?.addEventListener('click', () => {
    const ampliadas = document.querySelectorAll('.ampliada');
    ampliadas.forEach(img => img.classList.remove('ampliada'));
    overlay.style.display = 'none';
  });
} else {
  // Móvil: quitar overlay y clic
  images.forEach(img => img.style.cursor = 'default');
  if (overlay) overlay.style.display = 'none';
}


    
  } catch (err) {
    console.error('Error cargando partes comunes:', err);
  }
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', loadCommonParts);