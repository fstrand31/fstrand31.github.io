document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme toggle
  const toggleButton = document.getElementById('theme-toggle');
  const lightLabel = '₊˚⊹Light Mode⊹˚₊';
  const darkLabel = '₊˚⊹Dark Mode⊹˚₊';
  const logo = document.getElementById('logo');

  function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    if (toggleButton) {
      toggleButton.textContent = isDark ? darkLabel : lightLabel;
    }
    if (logo) {
      logo.src = isDark
        ? 'images/logo_for_darkmode.png'
        : 'images/logo_for_lightmode.png';
    }
  }

  applyTheme(sessionStorage.getItem('theme') === 'dark');

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      const isDark = !document.body.classList.contains('dark-mode');
      sessionStorage.setItem('theme', isDark ? 'dark' : 'light');
      applyTheme(isDark);
    });
  }

  // 2. Multi-image Gallery Modal (skips flipbook elements)
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  const buttons = document.querySelectorAll('.more-btn:not([data-flipbook])');
  const galleries = document.querySelectorAll('.gallery:not([data-flipbook])');
  const mainImg = document.getElementById('carousel-main');
  const thumbContainer = document.getElementById('carousel-thumbnails');
  const leftArrow = document.getElementById('prev');
  const rightArrow = document.getElementById('next');

  let galleryImages = [];
  let galleryIndex = 0;

  galleries.forEach((g) => {
    g.style.display = 'none';
  });

  function updateGalleryMain() {
    if (!mainImg || !galleryImages.length) return;
    mainImg.src = galleryImages[galleryIndex];

    if (thumbContainer) {
      const thumbs = thumbContainer.querySelectorAll('img');
      thumbs.forEach((thumb, idx) => {
        thumb.classList.toggle('active', idx === galleryIndex);
      });
    }
  }

  function closeGalleryModal() {
    if (modal) modal.style.display = 'none';
  }

  if (leftArrow) {
    leftArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!galleryImages.length) return;
      galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
      updateGalleryMain();
    });
  }

  if (rightArrow) {
    rightArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!galleryImages.length) return;
      galleryIndex = (galleryIndex + 1) % galleryImages.length;
      updateGalleryMain();
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const galleryId = btn.getAttribute('data-gallery');
      const gallery = galleryId ? document.getElementById(galleryId) : null;
      if (!gallery || !modal) return;

      const lightboxEl = document.getElementById('lightbox');
      if (lightboxEl) lightboxEl.style.display = 'none';

      galleryImages = Array.from(gallery.querySelectorAll('img')).map(
        (img) => img.currentSrc || img.src
      );
      galleryIndex = 0;
      updateGalleryMain();

      if (thumbContainer) {
        thumbContainer.innerHTML = '';
        galleryImages.forEach((src, idx) => {
          const thumb = document.createElement('img');
          thumb.src = src;
          thumb.alt = `Thumbnail ${idx + 1}`;
          thumb.style.width = '60px';
          thumb.style.height = '60px';
          thumb.style.objectFit = 'cover';
          thumb.style.cursor = 'pointer';
          thumb.style.borderRadius = '4px';

          thumb.addEventListener('click', (thumbEvent) => {
            thumbEvent.stopPropagation();
            galleryIndex = idx;
            updateGalleryMain();
          });

          thumbContainer.appendChild(thumb);
        });
      }

      modal.style.display = 'block';
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeGalleryModal);
  }

  // 3. Single-image Fullscreen Lightbox (.entry-image outside flipbooks)
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');

  function closeSingleLightbox() {
    if (lightbox) lightbox.style.display = 'none';
  }

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.entry-image').forEach((img) => {
      if (img.closest('[data-flipbook], .flipbook')) return;

      img.addEventListener('click', (e) => {
        e.stopPropagation();
        closeGalleryModal();

        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || '';
        lightbox.style.display = 'flex';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeSingleLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeSingleLightbox();
      }
    });
  }

  window.addEventListener('click', (e) => {
    if (modal && e.target === modal) {
      closeGalleryModal();
    }
  });
});
