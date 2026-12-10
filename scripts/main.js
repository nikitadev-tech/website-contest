document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  const path = window.location.pathname;
  const map = [
    { re: /\/history\.html$/,     page: 'history' },
    { re: /\/professions\.html$/, page: 'professions' },
    { re: /\/region\.html$/,      page: 'region' },
    { re: /\/college\.html$/,     page: 'college' },
    { re: /\/(index\.html)?$/,    page: 'index' }
  ];
  let active = 'index';
  for (const m of map) { if (m.re.test(path)) { active = m.page; break; } }
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === active) a.classList.add('active');
  });
});
