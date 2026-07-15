import { store } from '../utils/store.js';

export function renderHome(container) {
  const campaigns = store.getCampaigns();
  const products = store.getProducts();
  const bestsellers = products.filter(p => !p.isNew).slice(0, 4);

  let sliderHtml = `
    <div class="hero-slider-container">
      <div class="hero-slider" id="home-slider">
        ${campaigns.map((camp, index) => `
          <div class="slide ${index === 0 ? 'active' : ''}" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${camp.image}')">
            <div class="slide-content container animate-fade-in">
              <h2>${camp.title}</h2>
              <p>${camp.subtitle}</p>
              <a href="#/kampanyalar" class="btn btn-primary" style="margin-top: 1.5rem;">Fırsatları İncele</a>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="slider-btn prev" id="slider-prev"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="slider-btn next" id="slider-next"><i class="fa-solid fa-chevron-right"></i></button>
    </div>
  `;

  let productCard = (p) => {
    const isFav = store.getFavorites().includes(p.id);
    return `
    <div class="card product-card">
      <div class="product-badges">
        ${p.discount > 0 ? `<span class="badge discount">-${p.discount}%</span>` : ''}
        ${p.isNew ? `<span class="badge new">Yeni</span>` : ''}
      </div>
      <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${p.id}">
        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
      </button>
      <img src="${p.image}" alt="${p.name}" class="product-img">
      <div class="product-info">
        <div class="rating"><i class="fa-solid fa-star"></i> ${p.rating}</div>
        <h4 class="product-title">${p.name}</h4>
        <p class="product-cat">${p.category}</p>
        <div class="price-wrap">
          ${p.oldPrice > p.price ? `<span class="old-price">${p.oldPrice} ₺</span>` : ''}
          <span class="price">${p.price} ₺</span>
        </div>
        <button class="btn btn-primary add-to-cart-btn" data-id="${p.id}" style="width:100%; margin-top:1rem;">
          Sepete Ekle
        </button>
      </div>
    </div>
  `};

  container.innerHTML = `
    <div class="home-page animate-fade-in">
      ${sliderHtml}
      
      <section class="container section-padding">
        <div class="flex justify-between items-center section-header">
          <h3>Çok Satanlar</h3>
          <a href="#/kategori" class="text-primary font-medium">Tümünü Gör <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="product-grid">
          ${bestsellers.map(p => productCard(p)).join('')}
        </div>
      </section>

      <section class="container section-padding" style="background-color: white; border-radius: var(--radius-lg); margin-bottom: 4rem;">
        <div class="section-header text-center flex-col items-center justify-center">
          <h3>Müşterilerimiz Neler Söylüyor?</h3>
          <p class="text-muted" style="margin-top:0.5rem;">PatiLux ailesine katılan mutlu patiler</p>
        </div>
        
        <div class="flex" style="gap: 2rem; overflow-x: auto; padding: 1rem 0;" class="hide-scrollbar">
          ${[
            { name: 'Ayşe K.', user: '@aysevepoyraz', text: 'Siparişim aynı gün kargoya verildi. Poyraz yeni mamasına bayıldı! 😻 Paketleme çok özenliydi teşekkürler PatiLux.', img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=100' },
            { name: 'Caner D.', user: '@canerdogan', text: 'Fiyatlar diğer sitelere göre çok uygun ve ürünler kesinlikle orijinal. Köpeğimin tasmaları harika. 🐶', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=100' },
            { name: 'Selin Y.', user: '@selin_kedisi', text: 'Kedi su pınarı sessiz çalışıyor. Müşteri hizmetleri de WhatsApp üzerinden çok hızlı yardımcı oldu. ❤️', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100' }
          ].map(r => `
            <div class="card" style="min-width: 300px; padding: 1.5rem; flex-shrink: 0; border: 1px solid var(--border-color); box-shadow:none;">
              <div class="flex items-center gap-4" style="margin-bottom: 1rem;">
                <img src="${r.img}" style="width:50px; height:50px; border-radius:50%; object-fit:cover; border: 2px solid var(--primary);">
                <div>
                  <h4 style="margin:0; font-size:1rem;">${r.name}</h4>
                  <span class="text-muted" style="font-size:0.85rem;">${r.user}</span>
                </div>
              </div>
              <p style="font-size: 0.95rem; line-height: 1.6;">"${r.text}"</p>
              <div style="margin-top: 1rem; color: #FBBF24; font-size: 0.85rem;">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  // Slider Logic
  let currentSlide = 0;
  const slides = container.querySelectorAll('.slide');
  const nextBtn = container.querySelector('#slider-next');
  const prevBtn = container.querySelector('#slider-prev');

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
  }

  if(nextBtn && prevBtn && slides.length > 0) {
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });
    
    // Auto slide
    const slideInterval = setInterval(() => {
      if(!document.getElementById('home-slider')) {
        clearInterval(slideInterval);
        return;
      }
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 5000);
  }

  // Event Listeners for Buttons
  container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      store.addToCart(id);
      e.currentTarget.innerHTML = '<i class="fa-solid fa-check"></i> Eklendi';
      setTimeout(() => e.currentTarget.innerHTML = 'Sepete Ekle', 2000);
    });
  });

  container.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      store.toggleFavorite(id);
      const isFav = store.getFavorites().includes(id);
      e.currentTarget.innerHTML = `<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
      e.currentTarget.classList.toggle('active', isFav);
    });
  });
}
