// Progressive enhancement. The poster links to the film when JavaScript is unavailable.
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduce.matches) {
    const visible = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrived');
        visible.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -18px' });
    document.querySelectorAll('.scene, .stage-copy, .journey li, .review-panel, .estimate-grid, .specialties li').forEach(el=>visible.observe(el));
  }


  const mapButton = document.querySelector('.load-map');
  if (mapButton) {
    mapButton.hidden = false;
    mapButton.addEventListener('click', () => {
      const frame = document.querySelector('.map-frame').content.firstElementChild.cloneNode(true);
      mapButton.replaceWith(frame);
      frame.focus({preventScroll:true});
    }, {once:true});
  }
  const film = document.querySelector('.cinema');
  if (film) {
    const poster = film.querySelector('.poster');
    const video = film.querySelector('video');
    const error = film.querySelector('.film-error');
    video.inert = true;
    poster.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      video.hidden = false;
      video.inert = false;
      if (!video.querySelector('source') && !video.getAttribute('src')) video.src = poster.href;
      video.focus({ preventScroll: true });
      film.classList.add('playing');
      poster.setAttribute('tabindex','-1');
      poster.setAttribute('aria-hidden','true');
      video.play().catch(() => { video.controls = true });
    });
    video.addEventListener('error', () => {
      error.hidden = false;
      video.hidden = true;
      error.focus({ preventScroll:true });
    });
  }

  // Compose only an enquiry. The visitor decides whether to send it in WhatsApp.
  const request = document.querySelector('.wa-request');
  if (request) {
    request.hidden = false;
    request.addEventListener('submit', event => {
      event.preventDefault();
      const service = request.querySelector('select').value;
      const language = request.querySelector('input').value.trim();
      if (!service || !language) return;
      const dest = new URL(request.action);
      let message = request.dataset.lang === 'ar'
        ? 'مرحبًا، أريد عرض سعر لخدمة ' + service + ' إلى اللغة ' + language + '. ما التكلفة وموعد التسليم؟'
        : 'Hello, could you quote for ' + service + ' into ' + language + ' and confirm the delivery date?';

      for(const field of request.querySelectorAll('[data-detail]')){
        if(field.value)message+='\n'+field.dataset.detail+' '+field.value;
      }
      document.dispatchEvent(new Event('enquiry:whatsapp'));
      dest.searchParams.set('text',message);
      window.location.assign(dest.href);
    });
  }
})();
