document.addEventListener('DOMContentLoaded', () => {
// =========================
// Theme toggle
// =========================
const toggleButton = document.getElementById('theme-toggle');
const lightLabel = '₊˚⊹Light Mode⊹˚₊';
const darkLabel = '₊˚⊹Dark Mode⊹˚₊';
const logo = document.getElementById("logo");

// Load theme for this session only
if (sessionStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  toggleButton.textContent = darkLabel;
  if (logo) logo.src = "images/logo_for_darkmode.png";
} else {
  document.body.classList.remove('dark-mode');
  toggleButton.textContent = lightLabel;
  if (logo) logo.src = "images/logo_for_lightmode.png";
}

// Toggle theme
toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggleButton.textContent = darkLabel;
    sessionStorage.setItem('theme', 'dark');
  if (logo) logo.src = "images/logo_for_darkmode.png";  
} else {
    toggleButton.textContent = lightLabel;
    sessionStorage.setItem('theme', 'light');
  if (logo) logo.src = "images/logo_for_lightmode.png";
  }
});



// =========================
// Modal & Carousel
// =========================
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const buttons = document.querySelectorAll('.more-btn');
const galleries = document.querySelectorAll('.gallery');




const mainImg = document.getElementById('carousel-main');
const thumbContainer = document.getElementById('carousel-thumbnails');
const leftArrow = document.getElementById('prev');
const rightArrow = document.getElementById('next');




let images = [];
let currentIndex = 0;




// Hide all galleries initially (HTML galleries are hidden with display:none)
galleries.forEach(g => g.style.display = 'none');


if (modal && modalClose && mainImg && mainImg.tagName === 'IMG' && thumbContainer && leftArrow && rightArrow) {

// Function to update main image

function updateMain() {
  mainImg.src = images[currentIndex];

  const thumbs = thumbContainer.querySelectorAll('img');
  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle('active', idx === currentIndex);
  });
}



// Arrow navigation
leftArrow.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateMain();
});




rightArrow.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateMain();
});




// Open modal on "+" button click
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const galleryId = btn.getAttribute('data-gallery');
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;




    // Load images from the selected gallery
    images = Array.from(gallery.children).map(img => img.src);
    currentIndex = 0;
    updateMain();




    // Clear and populate thumbnails
    thumbContainer.innerHTML = '';
    images.forEach((src, idx) => {
      const thumb = document.createElement('img');
      thumb.src = src;
      thumb.style.width = '60px';
      thumb.style.height = '60px';
      thumb.style.objectFit = 'cover';
      thumb.style.cursor = 'pointer';
      thumb.style.borderRadius = '4px';




      thumb.addEventListener('click', () => {
        currentIndex = idx;
        updateMain();
      });




      thumbContainer.appendChild(thumb);
    });




    modal.style.display = 'block';
  });
});




// Close modal
modalClose.addEventListener('click', () => {
  modal.style.display = 'none';
});

}


// Close modal if clicked outside content
if (modal) {
  window.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = 'none';
  });
}
// SIMPLE CLICK-TO-ENLARGE LIGHTBOX
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');

if (lightbox && lightboxClose && lightboxImg) {

  function closeLightbox() {
    lightbox.style.display = 'none';
    lightboxImg.style.visibility = 'hidden';
    lightboxImg.removeAttribute('src');
  }

  document.querySelectorAll('.entry-image').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.style.visibility = 'hidden';
      lightboxImg.removeAttribute('src');
      lightbox.style.display = 'flex';

      lightboxImg.onload = () => {
        lightboxImg.style.visibility = 'visible';
      };
      lightboxImg.src = img.src;

      if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
        lightboxImg.style.visibility = 'visible';
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
      closeLightbox();
    }
  });
}
});

