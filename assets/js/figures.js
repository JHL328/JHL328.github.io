(() => {
  'use strict';
  const dialog = document.getElementById('figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('[data-figure-image]');
  const status = dialog.querySelector('[data-figure-status]');
  const stage = dialog.querySelector('.figure-stage');
  const zoom = dialog.querySelector('.figure-zoom');
  const buttons = [...zoom.querySelectorAll('[data-figure-zoom]')];
  const source = dialog.querySelector('[data-figure-source]');
  let opener;
  let mode = 'fit';

  function changeZoom(next) {
    if (!dialog.open || image.hidden || !image.naturalWidth) return;
    // Keep the point under the center of the viewport in view across zoom levels.
    const x = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
    const y = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
    const frame = stage.getBoundingClientRect();
    const chrome = dialog.getBoundingClientRect().height - frame.height;
    const height = Math.max(88, parseFloat(getComputedStyle(dialog).maxHeight) - chrome);
    const actual = image.naturalWidth;
    const fit = Math.floor(Math.min(actual, frame.width, height * actual / image.naturalHeight));
    const widths = { fit, '2x': 2 * fit, actual };

    // On wide displays the original can be smaller than twice the fitted size.
    const largest = buttons.find(button => button.dataset.figureZoom === (actual < 2 * fit ? '2x' : 'actual'));
    if (zoom.lastElementChild !== largest) zoom.append(largest);
    mode = next;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.figureZoom === mode));
    }
    image.style.width = widths[mode] + 'px';
    stage.classList.toggle('is-zoomed', mode !== 'fit');
    stage.scrollLeft = x * stage.scrollWidth - stage.clientWidth / 2;
    stage.scrollTop = y * stage.scrollHeight - stage.clientHeight / 2;
  }

  function showStatus(message) {
    status.hidden = !message;
    status.textContent = message;
    image.hidden = Boolean(message);
    for (const button of buttons) button.disabled = Boolean(message);
  }
  image.addEventListener('load', () => {
    if (!dialog.open) return;
    showStatus('');
    changeZoom('fit');
  });
  image.addEventListener('error', () => showStatus('Couldn’t load the figure. Open the source PDF below.'));
  document.querySelectorAll('[data-figure-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const thumbnail = link.querySelector('img');
      if (!thumbnail) return;
      event.preventDefault();
      opener = link;
      title.textContent = 'Figure 1 · ' + link.dataset.figureTitle;
      source.href = link.href;
      showStatus('Loading figure…');
      image.alt = thumbnail.alt;
      image.src = link.dataset.fullSrc || thumbnail.currentSrc || thumbnail.src;
      dialog.showModal();
      document.documentElement.classList.add('figure-open');
    });
  });
  for (const button of buttons) {
    button.addEventListener('click', () => changeZoom(button.dataset.figureZoom));
  }
  window.addEventListener('resize', () => changeZoom(mode));

  // Touch and trackpad gestures use native scrolling. A mouse can also pan by dragging.
  let drag;
  image.addEventListener('pointerdown', event => {
    if (mode === 'fit' || event.pointerType !== 'mouse' || event.button !== 0) return;
    image.setPointerCapture(event.pointerId);
    drag = { x: stage.scrollLeft + event.clientX, y: stage.scrollTop + event.clientY };
  });
  image.addEventListener('pointermove', event => {
    if (!drag) return;
    stage.scrollLeft = drag.x - event.clientX;
    stage.scrollTop = drag.y - event.clientY;
  });
  image.addEventListener('lostpointercapture', () => { drag = null; });
  dialog.addEventListener('keydown', event => {
    if (mode === 'fit' || event.altKey || event.ctrlKey || event.metaKey) return;
    const steps = { ArrowUp: [0, -48], ArrowDown: [0, 48], ArrowLeft: [-48, 0], ArrowRight: [48, 0] };
    if (steps[event.key]) {
      event.preventDefault();
      stage.scrollBy(...steps[event.key]);
    }
  });

  dialog.querySelector('[data-figure-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('figure-open');
    drag = null;
    if (opener) opener.focus({ preventScroll: true });
  });
})();
