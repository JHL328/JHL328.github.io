(() => {
  'use strict';

  // Anchor links work without JavaScript; this only adds location feedback.
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let scheduled = false;
  const updateLocation = () => {
    scheduled = false;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 130) active = section;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
      active = sections[sections.length - 1];
    }
    for (const link of links) {
      if (active && link.getAttribute('href') === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateLocation);
    }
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
