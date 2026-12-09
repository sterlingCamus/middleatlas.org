  // Mobile menu toggle
  const btn = document.querySelector('.menu-toggle'), nav = document.getElementById('menu');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); btn.setAttribute('aria-expanded', false);
  }));

// Photo gallery lightbox (photos page only)
const lb = document.getElementById('lightbox');
if (lb) {
  const lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p');
  document.querySelectorAll('.shot').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    lbImg.src = a.getAttribute('href'); lbImg.alt = a.dataset.caption || ''; lbCap.textContent = a.dataset.caption || '';
    lb.showModal();
  }));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.close')) lb.close(); });
}
