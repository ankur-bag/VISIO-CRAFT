// script.js - interactions: nav highlight, smooth scroll, gallery expand

document.addEventListener('DOMContentLoaded', () => {
  // NAV: add active class on click & highlight on scroll
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      // if it's an anchor to section (starts with #)
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
      links.forEach(x=>x.classList.remove('active'));
      a.classList.add('active');
    });
  });

  // Gallery expand (in-page expand that pushes content)
  document.querySelectorAll('.grid .card-lg').forEach(card => {
    card.addEventListener('click', () => {
      // collapse any other expanded
      document.querySelectorAll('.grid .card-lg.expanded').forEach(c => {
        if (c !== card) c.classList.remove('expanded');
      });
      card.classList.toggle('expanded');
      // scroll into view for better UX when expanded
      if (card.classList.contains('expanded')) {
        setTimeout(()=> card.scrollIntoView({behavior:'smooth', block:'center'}), 220);
      }
    });
  });

  // Simple reveal on scroll for sections
  const revealItems = document.querySelectorAll('.section, .card, .grid .card-lg');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting) en.target.style.opacity = 1, en.target.style.transform = 'translateY(0)';
    })
  }, {threshold:0.09});
  revealItems.forEach(i => {
    i.style.opacity = 0;
    i.style.transform = 'translateY(12px)';
    i.style.transition = 'all .6s cubic-bezier(.16,.84,.36,1)';
    obs.observe(i);
  });

  // Contact form simple submit behavior
  const contact = document.querySelector('.contact-form');
  if (contact) {
    contact.addEventListener('submit', e => {
      e.preventDefault();
      alert('Message sent — thank you! (This is a demo behaviour.)');
      contact.reset();
    })
  }
});
// script.js - interactions: nav highlight, smooth scroll, gallery expand

document.addEventListener('DOMContentLoaded', () => {
  // NAV: add active class on click & highlight on scroll
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      // if it's an anchor to section (starts with #)
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
      links.forEach(x=>x.classList.remove('active'));
      a.classList.add('active');
    });
  });

  // Gallery expand (in-page expand that pushes content)
  document.querySelectorAll('.grid .card-lg').forEach(card => {
    card.addEventListener('click', () => {
      // collapse any other expanded
      document.querySelectorAll('.grid .card-lg.expanded').forEach(c => {
        if (c !== card) c.classList.remove('expanded');
      });
      card.classList.toggle('expanded');
      // scroll into view for better UX when expanded
      if (card.classList.contains('expanded')) {
        setTimeout(()=> card.scrollIntoView({behavior:'smooth', block:'center'}), 220);
      }
    });
  });

  // Simple reveal on scroll for sections
  const revealItems = document.querySelectorAll('.section, .card, .grid .card-lg');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting) en.target.style.opacity = 1, en.target.style.transform = 'translateY(0)';
    })
  }, {threshold:0.09});
  revealItems.forEach(i => {
    i.style.opacity = 0;
    i.style.transform = 'translateY(12px)';
    i.style.transition = 'all .6s cubic-bezier(.16,.84,.36,1)';
    obs.observe(i);
  });

  // Contact form simple submit behavior
  const contact = document.querySelector('.contact-form');
  if (contact) {
    contact.addEventListener('submit', e => {
      e.preventDefault();
      alert('Message sent — thank you! (This is a demo behaviour.)');
      contact.reset();
    })
  }
});
