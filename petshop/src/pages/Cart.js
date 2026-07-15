import { store } from '../utils/store.js';

export function renderCart(container) {
  const render = () => {
    const cart = store.getCart();
    const allProducts = store.getProducts();
    
    let totalItems = 0;
    let totalPrice = 0;
    
    const cartItemsHtml = cart.map(item => {
      const product = allProducts.find(p => p.id === item.productId);
      if(!product) return '';
      
      totalItems += item.quantity;
      totalPrice += product.price * item.quantity;
      
      return `
        <div class="cart-item flex items-center justify-between card animate-fade-in" style="padding: 1rem; margin-bottom: 1rem;">
          <div class="flex items-center gap-4">
            <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-sm);">
            <div>
              <h4 style="margin-bottom: 0.25rem;">${product.name}</h4>
              <div class="price">${product.price} ₺</div>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="quantity-controls flex items-center gap-2">
              <button class="btn btn-outline dec-btn" data-id="${product.id}" style="padding: 0.25rem 0.75rem; border-radius: 4px;">-</button>
              <span style="font-weight: 600; width: 20px; text-align: center;">${item.quantity}</span>
              <button class="btn btn-outline inc-btn" data-id="${product.id}" style="padding: 0.25rem 0.75rem; border-radius: 4px;">+</button>
            </div>
            <button class="btn remove-btn text-danger" data-id="${product.id}" style="background: none; color: var(--danger); font-size: 1.25rem;">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="container section-padding">
        <h2 style="margin-bottom: 2rem;">Sepetim (${totalItems} Ürün)</h2>
        
        ${cart.length === 0 ? `
          <div class="card flex flex-col items-center justify-center" style="padding: 4rem 2rem; text-align: center;">
            <i class="fa-solid fa-cart-shopping" style="font-size: 4rem; color: var(--border-color); margin-bottom: 1rem;"></i>
            <h3>Sepetiniz şu an boş.</h3>
            <p class="text-muted" style="margin-bottom: 2rem;">Sepetinize ürün ekleyerek alışverişe başlayabilirsiniz.</p>
            <a href="#/kategori" class="btn btn-primary">Alışverişe Başla</a>
          </div>
        ` : `
          <div class="grid cart-layout" style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <div class="cart-items">
              ${cartItemsHtml}
            </div>
            <div class="cart-summary card" style="padding: 1.5rem; height: max-content;">
              <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">Sipariş Özeti</h3>
              <div class="flex justify-between" style="margin-bottom: 1rem;">
                <span class="text-muted">Ürünlerin Toplamı</span>
                <strong>${totalPrice} ₺</strong>
              </div>
              <div class="flex justify-between" style="margin-bottom: 1rem;">
                <span class="text-muted">Kargo</span>
                <strong>${totalPrice > 500 ? 'Ücretsiz' : '49 ₺'}</strong>
              </div>
              <div class="flex justify-between" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); font-size: 1.25rem;">
                <strong>Toplam</strong>
                <strong class="text-primary">${totalPrice > 500 ? totalPrice : totalPrice + 49} ₺</strong>
              </div>
              <button class="btn btn-primary" style="width: 100%; margin-top: 2rem; padding: 1rem;">
                Alışverişi Tamamla
              </button>
            </div>
          </div>
        `}
      </div>
    `;

    // Event Listeners
    container.querySelectorAll('.inc-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const item = store.getCart().find(i => i.productId === id);
        store.updateCartQuantity(id, item.quantity + 1);
        render(); // re-render cart
      });
    });

    container.querySelectorAll('.dec-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const item = store.getCart().find(i => i.productId === id);
        if (item.quantity > 1) {
          store.updateCartQuantity(id, item.quantity - 1);
        } else {
          store.removeFromCart(id);
        }
        render(); // re-render cart
      });
    });

    container.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        store.removeFromCart(id);
        render(); // re-render cart
      });
    });
  };

  render();
}
