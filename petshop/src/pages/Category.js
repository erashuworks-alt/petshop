import { store } from '../utils/store.js';

export function renderCategory(container) {
  const hashParts = window.location.hash.split('?');
  let categoryFilter = null;
  if (hashParts.length > 1) {
    const params = new URLSearchParams(hashParts[1]);
    categoryFilter = params.get('id'); // e.g. kedi, kopek, kus
  }

  const allProducts = store.getProducts();
  
  let products = allProducts;
  if (categoryFilter) {
    products = allProducts.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
  }

  let productCard = (p) => {
    const isFav = store.getFavorites().includes(p.id);
    return `
    <div class="card product-card animate-fade-in">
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

  const catTitle = categoryFilter ? categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1) : 'Tüm Ürünler';

  container.innerHTML = `
    <div class="container section-padding">
      <div class="flex justify-between items-center section-header">
        <h2>${catTitle} Kategorisi</h2>
        <span class="text-muted">${products.length} ürün bulundu</span>
      </div>
      
      <div class="flex" style="gap: 2rem;">
        <aside style="width: 250px; flex-shrink: 0;" class="desktop-nav">
          <div class="card" style="padding: 1.5rem;">
            <h4 style="margin-bottom: 1rem;">Kategoriler</h4>
            <ul style="display:flex; flex-direction:column; gap:0.5rem;">
              <li><a href="#/kategori" class="${!categoryFilter ? 'text-primary font-medium' : ''}">Tüm Ürünler</a></li>
              <li><a href="#/kategori?id=kedi" class="${categoryFilter==='kedi' ? 'text-primary font-medium' : ''}">Kedi</a></li>
              <li><a href="#/kategori?id=kopek" class="${categoryFilter==='kopek' ? 'text-primary font-medium' : ''}">Köpek</a></li>
              <li><a href="#/kategori?id=kus" class="${categoryFilter==='kus' ? 'text-primary font-medium' : ''}">Kuş</a></li>
              <li><a href="#/kategori?id=akvaryum" class="${categoryFilter==='akvaryum' ? 'text-primary font-medium' : ''}">Akvaryum</a></li>
            </ul>
          </div>
        </aside>

        <div style="flex-grow: 1;">
          <div class="product-grid">
            ${products.length > 0 ? products.map(p => productCard(p)).join('') : '<p>Bu kategoride ürün bulunamadı.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach event listeners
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
