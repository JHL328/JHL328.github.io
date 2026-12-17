(() => {
  'use strict';

  // All the text and links are available even when scripts are disabled.
  const more = document.querySelector('.more');
  const archive = document.querySelectorAll('.news [data-archive]');
  function showArchive(expanded) {
    archive.forEach(item => { item.hidden = !expanded; });
    more.setAttribute('aria-expanded', String(expanded));
    more.querySelector('span').textContent = expanded ? 'Show less' : 'All news';
  }
  showArchive(false);
  more.hidden = !archive.length;
  more.addEventListener('click', () => showArchive(more.getAttribute('aria-expanded') !== 'true'));

  const filters = document.querySelector('.filters');
  const papers = [...document.querySelectorAll('.publication')];
  function filter(category) {
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button.dataset.category === category));
    }
    for (const paper of papers) {
      paper.hidden = category !== 'All' && paper.dataset.kind !== category;
    }
  }
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) filter(button.dataset.category);
  });
  // Reveal filtered papers before the browser follows a link from News or Experience.
  function revealPaper(hash) {
    const paper = document.getElementById(hash.slice(1));
    if (!papers.includes(paper) || !paper.hidden) return false;
    filter('All');
    return true;
  }
  document.querySelector('main').addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) revealPaper(link.hash);
  });
  window.addEventListener('hashchange', () => {
    if (revealPaper(location.hash)) document.getElementById(location.hash.slice(1)).scrollIntoView();
  });

  const copy = document.querySelector('.copy');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    copy.hidden = false;
    const status = document.querySelector('#copy-status');
    let timer;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        status.textContent = 'Email copied';
      } catch {
        status.textContent = 'Select the address to copy';
      }
      copy.dataset.label = status.textContent;
      copy.classList.add('feedback');
      clearTimeout(timer);
      timer = setTimeout(() => {
        copy.classList.remove('feedback');
        copy.dataset.label = 'Copy email';
        status.textContent = '';
      }, 1900);
    });
  }

  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let scheduled = false;
  function updateLocation() {
    scheduled = false;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= 120) active = index;
    });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 3) {
      active = sections.length - 1;
    }
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) requestAnimationFrame(updateLocation);
    scheduled = true;
  }, { passive: true });
  window.addEventListener('resize', updateLocation);
  updateLocation();

  // Preserve the template's optional citation hooks without requesting a feed
  // when no citation counts are displayed, or failing on missing feed entries.
  const total = document.getElementById('total_cit');
  const citations = [...document.querySelectorAll('.show_paper_citations')];
  if (total || citations.length) {
    fetch(document.body.dataset.scholarSource)
      .then(response => { if (!response.ok) throw new Error('Citation feed unavailable'); return response.json(); })
      .then(data => {
        if (total && Number.isFinite(data.citedby)) total.textContent = data.citedby;
        citations.forEach(element => {
          const paper = data.publications && data.publications[element.getAttribute('data')];
          if (paper && Number.isFinite(paper.num_citations)) element.textContent = '| Citations: ' + paper.num_citations;
        });
      })
      .catch(() => { /* Optional live counts must not interrupt the page. */ });
  }
})();
