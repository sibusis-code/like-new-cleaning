/* ==========================================================================
   LikeNew Cleaning Services - Gallery Page
   Handles: category filtering and lightbox viewer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------------------
     Category Filtering
     ---------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('#gallery-grid .gallery-item');
  const emptyMessage = document.getElementById('gallery-empty');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      let visibleCount = 0;

      galleryItems.forEach(function (item) {
        const matches = filter === 'all' || item.getAttribute('data-category') === filter;
        item.style.display = matches ? '' : 'none';
        if (matches) visibleCount++;
      });

      if (emptyMessage) {
        emptyMessage.classList.toggle('hidden', visibleCount > 0);
      }
    });
  });

  /* ----------------------------------------------------------------------
     Lightbox
     ---------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  if (!lightbox || !lightboxImg) return;

  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let currentIndex = 0;

  function getVisibleImages() {
    return Array.from(galleryItems)
      .filter(function (item) { return item.style.display !== 'none'; })
      .map(function (item) { return item.querySelector('img'); });
  }

  function openLightbox(index) {
    const images = getVisibleImages();
    if (!images.length) return;
    currentIndex = (index + images.length) % images.length;
    const img = images[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showNext(step) {
    const images = getVisibleImages();
    if (!images.length) return;
    currentIndex = (currentIndex + step + images.length) % images.length;
    const img = images[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () {
      // Recalculate index based on currently visible images
      const images = getVisibleImages();
      const img = item.querySelector('img');
      const visibleIndex = images.indexOf(img);
      openLightbox(visibleIndex === -1 ? 0 : visibleIndex);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { showNext(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showNext(1); });

  // Close on backdrop click (not on image/nav clicks)
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showNext(-1);
    if (e.key === 'ArrowRight') showNext(1);
  });

});
