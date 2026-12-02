document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');
  const lightbox = document.getElementById('lightbox');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxWhatsapp = document.getElementById('lightboxWhatsapp');
  const lightboxClose = document.getElementById('lightboxClose');

  // Reemplaza este número por tu WhatsApp real con indicativo de país (ej: 573001234567)
  const whatsappNumber = '573332388835';

  // Control de botón Play / Pausa directamente en cada tarjeta de video
  document.querySelectorAll('.video-toggle-btn').forEach(btn => {
    const video = btn.parentElement.querySelector('video');

    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita que se abra el modal al tocar el botón de play/pausa

      if (video.paused) {
        // Pausa cualquier otro video que esté sonando en la galería
        document.querySelectorAll('.card video').forEach(v => {
          if (v !== video) {
            v.pause();
            const otherBtn = v.parentElement.querySelector('.video-toggle-btn');
            if (otherBtn) otherBtn.textContent = '▶';
          }
        });
        video.play();
        btn.textContent = '❚❚';
      } else {
        video.pause();
        btn.textContent = '▶';
      }
    });

    // Cuando el video termina, vuelve solo al ícono de Play sin repetirse
    video.addEventListener('ended', () => {
      btn.textContent = '▶';
    });
  });

  // 1. Filtrado por categoría
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 2. Abrir vista ampliada (Lightbox) al hacer clic en una tarjeta
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.type;
      const src = card.dataset.src;
      const title = card.dataset.title || '';
      const desc = card.dataset.desc || 'Diseño digital personalizado creado por brycompañy.';

      lightboxMedia.innerHTML = '';

      if (type === 'video') {
        const vid = document.createElement('video');
        vid.src = src;
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        lightboxMedia.appendChild(vid);
      } else {
        const img = document.createElement('img');
        img.src = src;
        img.alt = title;
        lightboxMedia.appendChild(img);
      }

      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;

      const mensaje = encodeURIComponent(`Hola brycompañy, me gustó el diseño "${title}" de tu portafolio y quiero cotizar uno parecido.`);
      lightboxWhatsapp.href = `https://wa.me/${whatsappNumber}?text=${mensaje}`;

      if (document.activeElement) {
      document.activeElement.blur();
    }
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  // 3. Cerrar Lightbox
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxMedia.innerHTML = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
});