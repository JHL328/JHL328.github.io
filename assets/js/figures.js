(() => {
  'use strict';
  const dialog = document.getElementById('figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('[data-figure-image]');
  const stage = dialog.querySelector('.figure-stage');
  const zoom = dialog.querySelector('[data-figure-zoom]');
  const source = dialog.querySelector('[data-figure-source]');
  let opener = null;
  const resetZoom = () => {
    stage.classList.remove('is-zoomed');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.textContent = 'Actual size';
    stage.scrollTop = stage.scrollLeft = 0;
  };
  document.querySelectorAll('[data-figure-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const thumbnail = link.querySelector('img');
      if (!thumbnail) return;
      event.preventDefault();
      opener = link;
      title.textContent = 'Figure 1 · ' + link.dataset.figureTitle;
      image.src = thumbnail.currentSrc || thumbnail.src;
      image.alt = thumbnail.alt;
      source.href = link.href;
      resetZoom();
      dialog.showModal();
      document.documentElement.classList.add('figure-open');
    });
  });
  dialog.querySelector('[data-figure-close]').addEventListener('click', () => dialog.close());
  zoom.addEventListener('click', () => {
    const expanded = stage.classList.toggle('is-zoomed');
    zoom.setAttribute('aria-pressed', String(expanded));
    zoom.textContent = expanded ? 'Fit to window' : 'Actual size';
    stage.scrollTop = stage.scrollLeft = 0;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('figure-open');
    resetZoom();
    if (opener) opener.focus({ preventScroll: true });
  });
})();
