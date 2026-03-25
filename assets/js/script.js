const cursorGlow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
menuBtn?.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 450) toTop.classList.add('show');
  else toTop.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const chips = document.querySelectorAll('.chip');
const projectCards = document.querySelectorAll('.project-card');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(btn => btn.classList.remove('active'));
    chip.classList.add('active');
    const filter = chip.dataset.filter;
    projectCards.forEach(card => {
      const cat = card.dataset.category || '';
      if (filter === 'all' || cat.includes(filter)) card.classList.remove('hide');
      else card.classList.add('hide');
    });
  });
});

const searchOverlay = document.getElementById('searchOverlay');
const openSearch = document.getElementById('openSearch');
const openSearchFloat = document.getElementById('openSearchFloat');
const closeSearch = document.getElementById('closeSearch');
const siteSearch = document.getElementById('siteSearch');
const searchResults = document.getElementById('searchResults');

const searchableContent = [
  {
    title: 'Hakkımızda',
    href: '#about',
    text: 'Engin Design kurumsal görünüm, Kocaeli merkezli hizmet, dış cephe, dekorasyon ve uygulama gücü.'
  },
  {
    title: 'Hizmetler',
    href: '#services',
    text: 'Dış cephe uygulamaları, taş kaplama, tuğla doku, bahçe giriş detayları, iç mekan dekoratif duvar çözümleri.'
  },
  {
    title: 'Projeler',
    href: '#projects',
    text: 'Villa, dış cephe, tuğla kaplama, kemerli bahçe kapısı, pergola, iç mekan aydınlatmalı çıtalı duvar projeleri.'
  },
  {
    title: 'Galeri',
    href: '#gallery',
    text: 'Gece aydınlatmalı girişler, teras, bahçe tarafı ve taş kaplama detay fotoğrafları.'
  },
  {
    title: 'İletişim',
    href: '#contact',
    text: 'Telefon, WhatsApp, Instagram ve Kocaeli lokasyon bilgisi ile hızlı iletişim.'
  }
];

function renderSearchResults(query = '') {
  const normalized = query.trim().toLowerCase();
  const results = searchableContent.filter(item =>
    item.title.toLowerCase().includes(normalized) || item.text.toLowerCase().includes(normalized)
  );

  if (!normalized) {
    searchResults.innerHTML = '<div class="search-item"><p>Aramak istediğiniz kelimeyi yazın.</p></div>';
    return;
  }

  if (!results.length) {
    searchResults.innerHTML = '<div class="search-item"><p>Sonuç bulunamadı.</p></div>';
    return;
  }

  searchResults.innerHTML = results.map(item => `
    <div class="search-item">
      <a href="${item.href}" onclick="document.getElementById('searchOverlay').classList.remove('open')">${item.title}</a>
      <p>${item.text}</p>
    </div>
  `).join('');
}

function openSearchModal() {
  searchOverlay.classList.add('open');
  siteSearch.focus();
  renderSearchResults('');
}

openSearch?.addEventListener('click', openSearchModal);
openSearchFloat?.addEventListener('click', openSearchModal);
closeSearch?.addEventListener('click', () => searchOverlay.classList.remove('open'));
searchOverlay?.addEventListener('click', (e) => {
  if (e.target === searchOverlay) searchOverlay.classList.remove('open');
});
siteSearch?.addEventListener('input', (e) => renderSearchResults(e.target.value));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') searchOverlay.classList.remove('open');
});
