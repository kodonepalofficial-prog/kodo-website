// Mobile menu
const menu = document.querySelector('.menu-toggle');
const mobile = document.querySelector('.mobile-nav');
if (menu && mobile) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobile.classList.toggle('open', open);
  });
  mobile.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
      mobile.classList.remove('open');
    }
  });
}

// Scroll reveal (content stays visible if IntersectionObserver is unavailable)
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
}

// Kodo Store: category filter
const filters = document.querySelectorAll('.filter');
if (filters.length) {
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    const cat = btn.dataset.cat;
    document.querySelectorAll('.store-card').forEach(card => {
      card.hidden = !(cat === 'all' || card.dataset.cat === cat);
    });
  }));
}

// Contact form: opens the visitor's email app, addressed to the right inbox.
const ROUTES = {
  'Brand partnership': 'corp@kodonepal.com',
  'Millet or food partnership': 'corp@kodonepal.com',
  'Product enquiry (Kodo Store)': 'hello@kodonepal.com',
  'General enquiry': 'hello@kodonepal.com'
};
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const select = contactForm.querySelector('[name=type]');
  const hint = contactForm.querySelector('.form-to b');
  const syncHint = () => { if (hint) hint.textContent = ROUTES[select.value] || 'hello@kodonepal.com'; };
  // Pre-fill from a store enquiry link, e.g. contact.html?product=Millet%20Noodles
  const product = new URLSearchParams(location.search).get('product');
  if (product) {
    select.value = 'Product enquiry (Kodo Store)';
    contactForm.querySelector('[name=message]').value = 'I would like to enquire about: ' + product + '\n\n';
  }
  syncHint();
  select.addEventListener('change', syncHint);
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const to = ROUTES[data.get('type')] || 'hello@kodonepal.com';
    const subject = encodeURIComponent('Kodo Nepal enquiry: ' + data.get('type'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nOrganisation: ' + data.get('org') + '\n\n' + data.get('message'));
    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
  });
}
