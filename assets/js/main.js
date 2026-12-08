// Спільний футер для всіх сторінок (єдине джерело)
const FOOTER_HTML = `
  <ul class="contacts">
    <li><a href="mailto:natt66@gmail.com" aria-label="Email">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a></li>
    <li><a href="https://www.facebook.com/Marta.and.her.Dragons" target="_blank" rel="noopener" aria-label="Facebook">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.4v3h2.6V21z" fill="currentColor"/></svg></a></li>
    <li><a href="https://t.me/Marta_Franchuk" target="_blank" rel="noopener" aria-label="Telegram">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 3.8L18.4 19c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.6 13.6l-4.9-1.5c-1-.3-1-1 .2-1.5L20.2 3c.8-.3 1.5.2 1.4.8z" fill="currentColor"/></svg></a></li>
    <li><a href="https://www.threads.net/@marta_franchuk" target="_blank" rel="noopener" aria-label="Threads">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.8 11.2c-.1-.1-.2-.1-.3-.2-.2-2.6-1.6-4.1-4-4.1-1.4 0-2.6.6-3.3 1.7l1.3.9c.6-.8 1.4-1.1 2-1.1 1.5 0 2.4.9 2.5 2.6-.7-.1-1.4-.2-2.2-.1-2.3.1-3.7 1.5-3.6 3.3.1 1.6 1.4 2.8 3.6 2.6 1.1-.1 2-.5 2.5-1.5.4-.6.6-1.4.7-2.4 1 .6 1.7 1.4 2 2.4.6 1.9 0 4.6-3.8 5-3.1.3-5-1.4-5-4.2 0-3.1 2.6-5.2 6.2-5.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></a></li>
    <li><a href="https://substack.com/@martafranchuk" target="_blank" rel="noopener" aria-label="Substack">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="3" fill="currentColor"/><rect x="4" y="8" width="16" height="3" fill="currentColor"/><path d="M4 13h16v8l-8-4.5L4 21z" fill="currentColor"/></svg></a></li>
  </ul>
  <p><a href="policy.html">Політика конфіденційності</a></p>
  <p class="copy">© 2026 Марта Франчук</p>
`;

document.querySelectorAll('footer[data-footer]').forEach(function (el) {
  el.innerHTML = FOOTER_HTML;
});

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
