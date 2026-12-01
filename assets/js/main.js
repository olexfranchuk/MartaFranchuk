// Лайтбокс для відгуків
(function () {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  const lightboxImg = document.getElementById('lightbox-img');

  document.querySelectorAll('.review-item').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lightboxImg.src = btn.dataset.src;
      lightbox.showModal();
    });
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
      lightbox.close();
    }
  });
})();
