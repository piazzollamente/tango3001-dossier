(() => {
  const dialog = document.querySelector('.universo-reader');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('img');
  const title = dialog.querySelector('.universo-reader-title');
  const viewport = dialog.querySelector('.universo-reader-viewport');
  const zoom = dialog.querySelector('[data-reader-zoom]');
  let opener;
  let previousOverflow;
  document.querySelectorAll('.universo-image').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      title.textContent = link.querySelector('h3').textContent;
      viewport.classList.remove('is-original');
      zoom.setAttribute('aria-pressed', 'false');
      zoom.textContent = 'Tamaño original';
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      viewport.scrollTo(0, 0);
    });
  });
  zoom.addEventListener('click', () => {
    const original = viewport.classList.toggle('is-original');
    zoom.setAttribute('aria-pressed', String(original));
    zoom.textContent = original ? 'Ajustar a pantalla' : 'Tamaño original';
  });
  dialog.querySelector('[data-reader-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({ preventScroll: true });
  });
})();
