import './styles/style.css';
import { router } from './router.js';
import { store } from './utils/store.js';

// Layout HTML
const appHtml = `
  <header id="main-header" class="header">
    <div class="container flex justify-between items-center header-inner">
      <a href="#/" class="logo">
        <i class="fa-solid fa-paw"></i>
        <span>PatiLux</span>
      </a>
      
      <div class="search-bar">
        <input type="text" placeholder="Ürün ara..." id="searchInput">
        <button id="searchBtn"><i class="fa-solid fa-magnifying-glass"></i></button>
      </div>

      <nav class="desktop-nav">
        <ul>
          <li><a href="#/kategori?id=kedi">Kedi</a></li>
          <li><a href="#/kategori?id=kopek">Köpek</a></li>
          <li><a href="#/kategori?id=kus">Kuş</a></li>
          <li><a href="#/kategori?id=akvaryum">Akvaryum</a></li>
          <li><a href="#/kampanyalar" class="text-primary">Kampanyalar</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="#/favoriler" class="action-btn">
          <i class="fa-regular fa-heart"></i>
          <span class="badge" id="fav-count">0</span>
        </a>
        <a href="#/sepet" class="action-btn">
          <i class="fa-solid fa-cart-shopping"></i>
          <span class="badge" id="cart-count">0</span>
        </a>
        <a href="/admin.html" class="action-btn text-muted" title="Admin Paneli">
          <i class="fa-solid fa-user-shield"></i>
        </a>
      </div>
    </div>
  </header>

  <main id="app-content"></main>

  <footer class="footer">
    <div class="container grid footer-grid">
      <div class="footer-col">
        <h3>PatiLux</h3>
        <p>Premium evcil hayvan ürünleri. Patili dostlarınız için en iyisi.</p>
        <div class="social-icons">
          <a href="#"><i class="fa-brands fa-instagram"></i></a>
          <a href="#"><i class="fa-brands fa-facebook"></i></a>
          <a href="#"><i class="fa-brands fa-twitter"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Alışveriş</h4>
        <ul>
          <li><a href="#/kategori?id=kedi">Kedi</a></li>
          <li><a href="#/kategori?id=kopek">Köpek</a></li>
          <li><a href="#/kategori?id=kus">Kuş</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Müşteri Hizmetleri</h4>
        <ul>
          <li><a href="#">Kargo ve Teslimat</a></li>
          <li><a href="#">İade Şartları</a></li>
          <li><a href="#">Güvenli Ödeme</a></li>
          <li><a href="#">İletişim</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Güvenli Alışveriş</h4>
        <div class="payment-icons">
          <i class="fa-brands fa-cc-visa"></i>
          <i class="fa-brands fa-cc-mastercard"></i>
        </div>
      </div>
    </div>
    <div class="footer-bottom container">
      <p>&copy; 2026 PatiLux. Tüm hakları saklıdır.</p>
    </div>
  </footer>
`;

document.querySelector('#app').innerHTML = appHtml;

// Update badges
function updateBadges() {
  const cart = store.getCart();
  const favs = store.getFavorites();
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').textContent = cartCount;
  document.getElementById('fav-count').textContent = favs.length;
}

window.addEventListener('cart-updated', updateBadges);
window.addEventListener('favorites-updated', updateBadges);
updateBadges();

// Routes
import { renderHome } from './pages/Home.js';
import { renderCategory } from './pages/Category.js';
import { renderCart } from './pages/Cart.js';

router.addRoute('/', renderHome);
router.addRoute('/kategori', renderCategory);
router.addRoute('/sepet', renderCart);
// TODO: add more routes like /favoriler, /urun

router.init();
