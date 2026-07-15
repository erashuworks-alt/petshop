import './styles/style.css'; // Reusing base styles (colors, buttons, typography)
import { store } from './utils/store.js';

// Admin specific extra styles
const adminStyles = document.createElement('style');
adminStyles.textContent = `
  .admin-layout {
    display: flex;
    min-height: 100vh;
  }
  .admin-sidebar {
    width: 250px;
    background-color: var(--secondary);
    color: white;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
  }
  .admin-sidebar-header {
    padding: 1.5rem;
    font-size: 1.5rem;
    font-weight: bold;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    color: var(--primary);
  }
  .admin-nav {
    display: flex;
    flex-direction: column;
    padding: 1rem 0;
    flex-grow: 1;
  }
  .admin-nav-item {
    padding: 1rem 1.5rem;
    color: #D1D5DB;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
    transition: var(--transition);
  }
  .admin-nav-item:hover, .admin-nav-item.active {
    background-color: rgba(255,255,255,0.1);
    color: white;
    border-left: 4px solid var(--primary);
  }
  .admin-main {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }
  .admin-topbar {
    height: 70px;
    background-color: white;
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2rem;
    flex-shrink: 0;
  }
  .admin-content {
    padding: 2rem;
    overflow-y: auto;
    flex-grow: 1;
  }
  .table-container {
    background: white;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }
  th, td {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
  }
  th {
    background-color: var(--bg-color);
    font-weight: 600;
  }
`;
document.head.appendChild(adminStyles);

let activeTab = 'products';

function renderAdmin() {
  const products = store.getProducts();
  const settings = store.getSettings();

  const appHtml = `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="admin-sidebar-header">
          <i class="fa-solid fa-paw"></i> PatiLux Admin
        </div>
        <nav class="admin-nav">
          <div class="admin-nav-item ${activeTab === 'products' ? 'active' : ''}" data-tab="products">
            <i class="fa-solid fa-box"></i> Ürün Yönetimi
          </div>
          <div class="admin-nav-item ${activeTab === 'campaigns' ? 'active' : ''}" data-tab="campaigns">
            <i class="fa-solid fa-images"></i> Slider & Kampanyalar
          </div>
          <div class="admin-nav-item ${activeTab === 'orders' ? 'active' : ''}" data-tab="orders">
            <i class="fa-solid fa-cart-shopping"></i> Siparişler
          </div>
          <div class="admin-nav-item ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">
            <i class="fa-solid fa-gear"></i> Site Ayarları
          </div>
        </nav>
        <div style="padding: 1.5rem; border-top: 1px solid rgba(255,255,255,0.1);">
          <a href="/" style="color: #9CA3AF; display:flex; align-items:center; gap:0.5rem;"><i class="fa-solid fa-arrow-left"></i> Siteye Dön</a>
        </div>
      </aside>

      <!-- Main Area -->
      <main class="admin-main">
        <header class="admin-topbar">
          <h2>${activeTab === 'products' ? 'Ürün Yönetimi' : activeTab === 'campaigns' ? 'Kampanyalar' : activeTab === 'orders' ? 'Siparişler' : 'Ayarlar'}</h2>
          ${activeTab === 'products' ? '<button class="btn btn-primary" id="add-product-btn">+ Yeni Ürün</button>' : ''}
        </header>

        <div class="admin-content animate-fade-in">
          ${activeTab === 'products' ? renderProductsTable(products) : ''}
          ${activeTab === 'settings' ? renderSettingsForm(settings) : ''}
          ${activeTab === 'orders' ? '<div class="card" style="padding:2rem;"><p class="text-muted">Henüz sipariş bulunmamaktadır.</p></div>' : ''}
          ${activeTab === 'campaigns' ? '<div class="card" style="padding:2rem;"><p class="text-muted">Slider yönetimi yakında eklenecektir.</p></div>' : ''}
        </div>
      </main>
    </div>
  `;

  document.getElementById('admin-app').innerHTML = appHtml;
  attachEvents();
}

function renderProductsTable(products) {
  return `
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Görsel</th>
            <th>Ürün Adı</th>
            <th>Kategori</th>
            <th>Fiyat</th>
            <th>İndirim</th>
            <th style="text-align:right;">İşlem</th>
          </tr>
        </thead>
        <tbody>
          ${products.map(p => `
            <tr>
              <td><img src="${p.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius:4px;"></td>
              <td style="font-weight: 500;">${p.name}</td>
              <td><span class="badge" style="position:static; background:var(--bg-color); color:var(--text-dark); border:1px solid var(--border-color); padding:0.25rem 0.5rem;">${p.category}</span></td>
              <td>${p.price} ₺</td>
              <td>${p.discount > 0 ? `%${p.discount}` : '-'}</td>
              <td style="text-align:right;">
                <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;">Düzenle</button>
                <button class="btn btn-outline text-danger delete-product-btn" data-id="${p.id}" style="padding: 0.25rem 0.5rem; font-size: 0.8rem; border-color:var(--danger); color:var(--danger);"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderSettingsForm(settings) {
  return `
    <div class="card" style="padding:2rem; max-width:600px;">
      <form id="settings-form" class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label class="font-medium">Site Logosu (Metin)</label>
          <input type="text" value="${settings.logo}" style="padding: 0.75rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); width:100%;">
        </div>
        <div class="flex flex-col gap-2">
          <label class="font-medium">Müşteri Hizmetleri Telefon</label>
          <input type="text" value="${settings.phone}" style="padding: 0.75rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); width:100%;">
        </div>
        <div class="flex flex-col gap-2">
          <label class="font-medium">WhatsApp Sipariş Hattı</label>
          <input type="text" value="${settings.whatsapp}" style="padding: 0.75rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); width:100%;">
        </div>
        <div style="margin-top: 1rem;">
          <button type="button" class="btn btn-primary">Ayarları Kaydet</button>
        </div>
      </form>
    </div>
  `;
}

function attachEvents() {
  document.querySelectorAll('.admin-nav-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      activeTab = e.currentTarget.dataset.tab;
      renderAdmin();
    });
  });

  if (activeTab === 'products') {
    document.querySelectorAll('.delete-product-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (confirm('Silmek istediğinize emin misiniz?')) {
          const id = parseInt(e.currentTarget.dataset.id);
          store.saveProducts(store.getProducts().filter(p => p.id !== id));
          renderAdmin();
        }
      });
    });
  }
}

// Initial render
renderAdmin();
