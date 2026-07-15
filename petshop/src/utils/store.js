const defaultProducts = [
  { id: 1, name: 'Royal Canin Kedi Maması', category: 'Kedi', oldPrice: 450, price: 380, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80', rating: 4.8, isNew: false, discount: 15 },
  { id: 2, name: 'Pro Plan Köpek Maması', category: 'Köpek', oldPrice: 600, price: 540, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=400&q=80', rating: 4.9, isNew: false, discount: 10 },
  { id: 3, name: 'Otomatik Su Pınarı', category: 'Kedi', oldPrice: 850, price: 699, image: 'https://images.unsplash.com/photo-1628147313364-77e8a9390230?auto=format&fit=crop&w=400&q=80', rating: 4.7, isNew: true, discount: 18 },
  { id: 4, name: 'Kedi Tırmalama Tahtası', category: 'Kedi', oldPrice: 300, price: 250, image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=400&q=80', rating: 4.5, isNew: false, discount: 17 },
  { id: 5, name: 'Köpek Tasması Deri', category: 'Köpek', oldPrice: 150, price: 150, image: 'https://images.unsplash.com/photo-1606516644026-663f769fb6de?auto=format&fit=crop&w=400&q=80', rating: 4.6, isNew: false, discount: 0 },
  { id: 6, name: 'Büyük Kuş Kafesi', category: 'Kuş', oldPrice: 1200, price: 950, image: 'https://images.unsplash.com/photo-1522858547137-f1dcec554f55?auto=format&fit=crop&w=400&q=80', rating: 4.4, isNew: true, discount: 21 },
  { id: 7, name: 'Akvaryum Filtresi', category: 'Akvaryum', oldPrice: 400, price: 340, image: 'https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?auto=format&fit=crop&w=400&q=80', rating: 4.2, isNew: false, discount: 15 },
];

const defaultSettings = {
  logo: 'PatiLux',
  phone: '0850 123 45 67',
  whatsapp: '0555 123 45 67'
};

const defaultCampaigns = [
  { id: 1, title: 'Tüm Mamalarda %25 İndirim', subtitle: 'Patili dostlarınız için en iyisi', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, title: 'Kedi Oyuncaklarında Fırsat', subtitle: 'Eğlence vakti', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, title: 'Aynı Gün Kargo', subtitle: 'Hızlı teslimat garantisi', image: 'https://images.unsplash.com/photo-1587559070757-f7e5b4b1a418?auto=format&fit=crop&w=1200&q=80' }
];

class Store {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem('patilux_products')) {
      localStorage.setItem('patilux_products', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('patilux_cart')) {
      localStorage.setItem('patilux_cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('patilux_favorites')) {
      localStorage.setItem('patilux_favorites', JSON.stringify([]));
    }
    if (!localStorage.getItem('patilux_settings')) {
      localStorage.setItem('patilux_settings', JSON.stringify(defaultSettings));
    }
    if (!localStorage.getItem('patilux_campaigns')) {
      localStorage.setItem('patilux_campaigns', JSON.stringify(defaultCampaigns));
    }
    if (!localStorage.getItem('patilux_orders')) {
      localStorage.setItem('patilux_orders', JSON.stringify([]));
    }
  }

  // Getters
  getProducts() { return JSON.parse(localStorage.getItem('patilux_products')); }
  getCart() { return JSON.parse(localStorage.getItem('patilux_cart')); }
  getFavorites() { return JSON.parse(localStorage.getItem('patilux_favorites')); }
  getSettings() { return JSON.parse(localStorage.getItem('patilux_settings')); }
  getCampaigns() { return JSON.parse(localStorage.getItem('patilux_campaigns')); }
  getOrders() { return JSON.parse(localStorage.getItem('patilux_orders')); }

  // Setters
  saveProducts(products) { localStorage.setItem('patilux_products', JSON.stringify(products)); }
  saveCart(cart) { localStorage.setItem('patilux_cart', JSON.stringify(cart)); }
  saveFavorites(favorites) { localStorage.setItem('patilux_favorites', JSON.stringify(favorites)); }
  saveSettings(settings) { localStorage.setItem('patilux_settings', JSON.stringify(settings)); }
  saveCampaigns(campaigns) { localStorage.setItem('patilux_campaigns', JSON.stringify(campaigns)); }
  saveOrders(orders) { localStorage.setItem('patilux_orders', JSON.stringify(orders)); }

  // Cart Actions
  addToCart(productId) {
    const cart = this.getCart();
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ productId, quantity: 1 });
    }
    this.saveCart(cart);
    window.dispatchEvent(new Event('cart-updated'));
  }

  removeFromCart(productId) {
    let cart = this.getCart();
    cart = cart.filter(item => item.productId !== productId);
    this.saveCart(cart);
    window.dispatchEvent(new Event('cart-updated'));
  }

  updateCartQuantity(productId, quantity) {
    const cart = this.getCart();
    const item = cart.find(i => i.productId === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
      this.saveCart(cart);
      window.dispatchEvent(new Event('cart-updated'));
    }
  }

  // Favorites Actions
  toggleFavorite(productId) {
    let favs = this.getFavorites();
    if (favs.includes(productId)) {
      favs = favs.filter(id => id !== productId);
    } else {
      favs.push(productId);
    }
    this.saveFavorites(favs);
    window.dispatchEvent(new Event('favorites-updated'));
  }
}

export const store = new Store();
