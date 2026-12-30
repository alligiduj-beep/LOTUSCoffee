const STORAGE = { menu: 'lotus-menu-v1', cart: 'lotus-cart-v1', slides: 'lotus-slides-v1' };
const starterMenu = [
  { id: 'lotus-latte', name: 'Lotus Latte', category: 'coffee', price: 28000, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85', description: 'Espresso, susu, sentuhan floral', recommended: true },
  { id: 'aren-cloud', name: 'Aren Cloud', category: 'coffee', price: 30000, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85', description: 'Kopi susu gula aren lembut', recommended: true },
  { id: 'filter-kenya', name: 'Kenya Filter', category: 'coffee', price: 32000, image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=900&q=85', description: 'Seduh manual, notes buah merah', recommended: true },
  { id: 'citrus-espresso', name: 'Citrus Espresso', category: 'coffee', price: 29000, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85', description: 'Espresso segar dengan citrus', recommended: false },
  { id: 'matcha-milk', name: 'Matcha Milk', category: 'non-coffee', price: 30000, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85', description: 'Matcha premium, susu segar', recommended: true },
  { id: 'chocolate-sea-salt', name: 'Sea Salt Chocolate', category: 'non-coffee', price: 31000, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85', description: 'Cokelat pekat, foam sea salt', recommended: false },
  { id: 'strawberry-tea', name: 'Strawberry Tea', category: 'non-coffee', price: 26000, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85', description: 'Teh dingin, stroberi segar', recommended: false },
  { id: 'croissant-butter', name: 'Butter Croissant', category: 'food', price: 24000, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85', description: 'Pastry renyah, dipanggang pagi', recommended: true },
  { id: 'toast-ricotta', name: 'Ricotta Toast', category: 'food', price: 36000, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85', description: 'Roti sourdough dan ricotta', recommended: false },
  { id: 'banana-bread', name: 'Banana Bread', category: 'food', price: 22000, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85', description: 'Lembut, pisang matang, rumahan', recommended: false }
];
const starterSlides = [
  { id: 'slide-1', type: 'image', title: 'A warm cup, a slower day', url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=2000&q=90' },
  { id: 'slide-2', type: 'image', title: 'A little corner of calm', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2000&q=90' },
  { id: 'slide-3', type: 'video', title: 'Made slowly, enjoyed fully', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2000&q=90' }
];
const categoryNames = { food: 'Makanan', coffee: 'Coffee', 'non-coffee': 'Non-Coffee' };
const currency = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function readStore(key, fallback) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; }
}
function saveStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { showToast('Penyimpanan penuh. Coba gunakan gambar yang lebih kecil.'); return false; }
}
function getMenu() { return readStore(STORAGE.menu, starterMenu); }
function getSlides() { return readStore(STORAGE.slides, starterSlides); }
function getCart() { return readStore(STORAGE.cart, []); }
function categoryLabel(category) { return categoryNames[category] || categoryNames.coffee; }
function showToast(message) {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2400);
}
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(node => { node.textContent = count; });
}
function readImageFile(file, maxSize = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    if (!file) { resolve(''); return; }
    if (file.size > maxSize) { reject(new Error('Ukuran file maksimal 5 MB.')); return; }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('File tidak dapat dibaca.'));
    reader.readAsDataURL(file);
  });
}
function initMobileNav() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
}
function initHome() {
  const track = document.querySelector('#hero-track');
  const dots = document.querySelector('.hero-dots');
  const marquee = document.querySelector('#featured-marquee');
  if (!track || !dots || !marquee) return;
  let slides = getSlides();
  let current = 0;
  let timer;
  const renderSlides = () => {
    slides = getSlides();
    if (!slides.length) slides = starterSlides;
    current = Math.min(current, slides.length - 1);
    track.innerHTML = slides.map((slide, index) => `<div class="hero-slide${index === current ? ' is-active' : ''}" data-index="${index}">${slide.type === 'video' ? `<video ${index === current ? 'autoplay' : ''} muted playsinline preload="metadata" poster="${escapeHtml(slide.poster || '')}"><source src="${escapeHtml(slide.url)}"></video>` : `<img src="${escapeHtml(slide.url)}" alt="${escapeHtml(slide.title)}" ${index ? 'loading="lazy"' : ''}>`}</div>`).join('');
    dots.innerHTML = slides.map((slide, index) => `<button class="hero-dot${index === current ? ' active' : ''}" type="button" aria-label="Tampilkan slide ${index + 1}" data-index="${index}"></button>`).join('');
    const activeVideo = track.querySelector('.hero-slide.is-active video');
    if (activeVideo) activeVideo.addEventListener('ended', nextSlide, { once: true });
    document.querySelector('.hero-index').innerHTML = `${String(current + 1).padStart(2, '0')} <span>/</span> <b>${String(slides.length).padStart(2, '0')}</b>`;
    clearTimeout(timer);
    timer = setTimeout(nextSlide, activeVideo ? 1000 * 60 * 60 : 5000);
  };
  const nextSlide = () => { current = (current + 1) % Math.max(slides.length, 1); renderSlides(); };
  const goTo = index => { current = index; renderSlides(); };
  document.querySelector('.hero-prev').addEventListener('click', () => goTo((current - 1 + slides.length) % slides.length));
  document.querySelector('.hero-next').addEventListener('click', nextSlide);
  dots.addEventListener('click', event => { const button = event.target.closest('[data-index]'); if (button) goTo(Number(button.dataset.index)); });
  renderSlides();
  const renderFeatured = () => {
    const items = getMenu().filter(item => item.recommended);
    if (!items.length) { marquee.innerHTML = '<p class="empty-recommendation">Pilihan menu sedang disiapkan.</p>'; return; }
    const cards = [...items, ...items].map(item => `<article class="feature-card"><div class="feature-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"><span class="feature-tag">${escapeHtml(categoryLabel(item.category))}</span></div><div class="feature-meta"><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description || categoryLabel(item.category))}</p></div><span class="feature-price">${currency(item.price)}</span></div></article>`).join('');
    marquee.innerHTML = cards;
  };
  renderFeatured();
  window.addEventListener('storage', renderFeatured);
}
function initMenu() {
  const grid = document.querySelector('#menu-grid');
  const count = document.querySelector('#menu-result-count');
  if (!grid) return;
  let filter = 'all';
  const render = () => {
    const items = getMenu().filter(item => filter === 'all' || item.category === filter);
    count.textContent = `${items.length} pilihan`;
    grid.innerHTML = items.map(item => `<article class="menu-card"><div class="menu-card-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"><span class="menu-category-tag">${escapeHtml(categoryLabel(item.category))}</span></div><div class="menu-card-body"><div><h2>${escapeHtml(item.name)}</h2><p class="menu-card-description">${escapeHtml(item.description || 'Diracik segar di LOTUS')}</p></div><span class="menu-card-price">${currency(item.price)}</span><button class="add-to-cart" type="button" data-add="${escapeHtml(item.id)}">+ Tambah ke keranjang</button></div></article>`).join('') || '<p>Belum ada menu di kategori ini.</p>';
  };
  document.querySelector('.filter-tabs').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach(tab => tab.classList.toggle('active', tab === button));
    render();
  });
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-add]');
    if (!button) return;
    const cart = getCart();
    const found = cart.find(item => item.id === button.dataset.add);
    if (found) found.quantity += 1;
    else cart.push({ id: button.dataset.add, quantity: 1 });
    saveStore(STORAGE.cart, cart);
    updateCartCount();
    showToast(`${getMenu().find(item => item.id === button.dataset.add)?.name || 'Menu'} ditambahkan`);
  });
  render();
  window.addEventListener('storage', render);
}
function initCart() {
  const itemsNode = document.querySelector('#cart-items');
  const summaryNode = document.querySelector('#order-summary');
  if (!itemsNode || !summaryNode) return;
  const render = () => {
    const menu = getMenu();
    const cart = getCart().filter(entry => menu.some(item => item.id === entry.id));
    const items = cart.map(entry => ({ ...menu.find(item => item.id === entry.id), quantity: entry.quantity }));
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (!items.length) {
      itemsNode.innerHTML = '<div class="empty-cart"><span>✳</span><h2>Keranjangmu masih kosong.</h2><p>Menu favoritmu mungkin sedang menunggu untuk ditemukan.</p><a class="button button-dark" href="Menu.html">Jelajahi menu <span>↗</span></a></div>';
      summaryNode.innerHTML = '';
      return;
    }
    itemsNode.innerHTML = items.map(item => `<article class="cart-item"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}"><div><h2>${escapeHtml(item.name)}</h2><p>${escapeHtml(categoryLabel(item.category))} · ${currency(item.price)}</p><div class="quantity-control"><button type="button" aria-label="Kurangi ${escapeHtml(item.name)}" data-change="-1" data-id="${escapeHtml(item.id)}">−</button><span>${item.quantity}</span><button type="button" aria-label="Tambah ${escapeHtml(item.name)}" data-change="1" data-id="${escapeHtml(item.id)}">+</button></div></div><div class="cart-item-end"><span class="cart-item-price">${currency(item.price * item.quantity)}</span><button type="button" class="remove-item" data-remove="${escapeHtml(item.id)}">Hapus</button></div></article>`).join('');
    summaryNode.innerHTML = `<h2>Ringkasan</h2><div class="summary-line"><span>${items.reduce((sum, item) => sum + item.quantity, 0)} item</span><span>${currency(subtotal)}</span></div><div class="summary-line"><span>Biaya layanan</span><span>Gratis</span></div><div class="summary-line summary-total"><span>Total</span><span>${currency(subtotal)}</span></div><button class="button button-dark" id="checkout-button" type="button">Pesan via WhatsApp <span>↗</span></button><p class="summary-note">Pesanan dikonfirmasi langsung oleh tim LOTUS.</p>`;
    summaryNode.querySelector('#checkout-button').addEventListener('click', () => {
      const orderLines = items.map(item => `- ${item.name} x${item.quantity}: ${currency(item.price * item.quantity)}`).join('\n');
      const message = `Halo LOTUS COFFEE, saya ingin memesan:\n${orderLines}\n\nTotal: ${currency(subtotal)}`;
      window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  };
  itemsNode.addEventListener('click', event => {
    const change = event.target.closest('[data-change]');
    const remove = event.target.closest('[data-remove]');
    let cart = getCart();
    if (change) {
      const item = cart.find(entry => entry.id === change.dataset.id);
      if (item) item.quantity += Number(change.dataset.change);
      cart = cart.filter(entry => entry.quantity > 0);
    }
    if (remove) cart = cart.filter(entry => entry.id !== remove.dataset.remove);
    saveStore(STORAGE.cart, cart);
    updateCartCount();
    render();
  });
  render();
  window.addEventListener('storage', render);
}
function initAdmin() {
  if (document.body.dataset.page !== 'admin') return;
  const heroForm = document.querySelector('#hero-form');
  const menuForm = document.querySelector('#menu-form');
  const editId = menuForm.elements.id;
  const menuSubmit = document.querySelector('#menu-submit');
  const cancelEdit = document.querySelector('#cancel-edit');
  const makeId = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const renderHero = () => {
    const slides = getSlides();
    document.querySelector('#hero-list').innerHTML = slides.map(slide => `<div class="admin-list-row"><img src="${escapeHtml(slide.type === 'image' ? slide.url : slide.poster || '')}" alt=""><span><strong>${escapeHtml(slide.title)}</strong><small>${slide.type === 'video' ? 'Video' : 'Gambar'} · ${escapeHtml(slide.url.startsWith('data:') ? 'File lokal' : slide.url)}</small></span><button type="button" class="admin-delete" data-delete-slide="${escapeHtml(slide.id)}">Hapus</button></div>`).join('') || '<p class="admin-help">Belum ada media hero.</p>';
  };
  const renderRecommendations = () => {
    document.querySelector('#recommendation-list').innerHTML = getMenu().map(item => `<label class="recommendation-option"><img src="${escapeHtml(item.image)}" alt=""><span>${escapeHtml(item.name)}<small>${escapeHtml(categoryLabel(item.category))}</small></span><input type="checkbox" data-recommend="${escapeHtml(item.id)}" ${item.recommended ? 'checked' : ''} aria-label="Jadikan ${escapeHtml(item.name)} rekomendasi"></label>`).join('') || '<p class="admin-help">Tambahkan menu terlebih dahulu.</p>';
  };
  const renderMenuAdmin = () => {
    document.querySelector('#admin-menu-list').innerHTML = getMenu().map(item => `<tr><td><span class="admin-menu-name"><img src="${escapeHtml(item.image)}" alt="">${escapeHtml(item.name)}</span></td><td><select data-category="${escapeHtml(item.id)}" aria-label="Kategori ${escapeHtml(item.name)}"><option value="food" ${item.category === 'food' ? 'selected' : ''}>Makanan</option><option value="coffee" ${item.category === 'coffee' ? 'selected' : ''}>Coffee</option><option value="non-coffee" ${item.category === 'non-coffee' ? 'selected' : ''}>Non-Coffee</option></select></td><td>${currency(item.price)}</td><td><input class="admin-reco" type="checkbox" data-table-recommend="${escapeHtml(item.id)}" ${item.recommended ? 'checked' : ''} aria-label="Rekomendasikan ${escapeHtml(item.name)}"></td><td><span class="admin-actions"><button type="button" data-edit-menu="${escapeHtml(item.id)}">Edit</button><button type="button" data-delete-menu="${escapeHtml(item.id)}">Hapus</button></span></td></tr>`).join('');
  };
  const refresh = () => { renderHero(); renderRecommendations(); renderMenuAdmin(); };
  heroForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(heroForm);
    const type = data.get('type');
    const file = data.get('file');
    let url = String(data.get('url') || '').trim();
    try {
      if (file?.size) url = await readImageFile(file);
      if (!url) { showToast('Masukkan URL atau pilih file media.'); return; }
      const slides = getSlides();
      slides.push({ id: makeId('slide'), type, title: String(data.get('title')).trim(), url, poster: type === 'video' ? starterSlides[2].poster : '' });
      if (saveStore(STORAGE.slides, slides)) { heroForm.reset(); refresh(); showToast('Slide hero berhasil ditambahkan.'); }
    } catch (error) { showToast(error.message); }
  });
  document.querySelector('#hero-list').addEventListener('click', event => {
    const button = event.target.closest('[data-delete-slide]');
    if (!button) return;
    const slides = getSlides().filter(slide => slide.id !== button.dataset.deleteSlide);
    if (!slides.length) { showToast('Sisakan minimal satu media hero.'); return; }
    saveStore(STORAGE.slides, slides); refresh(); showToast('Slide dihapus.');
  });
  document.querySelector('#recommendation-list').addEventListener('change', event => {
    const input = event.target.closest('[data-recommend]');
    if (!input) return;
    const menu = getMenu().map(item => item.id === input.dataset.recommend ? { ...item, recommended: input.checked } : item);
    saveStore(STORAGE.menu, menu); renderMenuAdmin(); showToast('Rekomendasi diperbarui.');
  });
  menuForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(menuForm);
    const existing = getMenu();
    const id = editId.value;
    const old = existing.find(item => item.id === id);
    let image = String(data.get('image') || '').trim() || old?.image || '';
    try {
      const file = data.get('file');
      if (file?.size) image = await readImageFile(file);
      if (!image) { showToast('Masukkan URL gambar atau unggah gambar.'); return; }
      const item = { id: id || makeId('menu'), name: String(data.get('name')).trim(), category: String(data.get('category')), price: Number(data.get('price')), image, description: old?.description || 'Diracik segar di LOTUS', recommended: old?.recommended || false };
      const next = id ? existing.map(entry => entry.id === id ? item : entry) : [...existing, item];
      if (saveStore(STORAGE.menu, next)) { menuForm.reset(); editId.value = ''; menuSubmit.innerHTML = 'Tambah menu <span>+</span>'; cancelEdit.classList.add('hidden'); refresh(); showToast(id ? 'Menu diperbarui.' : 'Menu ditambahkan.'); }
    } catch (error) { showToast(error.message); }
  });
  cancelEdit.addEventListener('click', () => { menuForm.reset(); editId.value = ''; menuSubmit.innerHTML = 'Tambah menu <span>+</span>'; cancelEdit.classList.add('hidden'); });
  document.querySelector('#admin-menu-list').addEventListener('change', event => {
    const category = event.target.closest('[data-category]');
    const recommended = event.target.closest('[data-table-recommend]');
    if (category) saveStore(STORAGE.menu, getMenu().map(item => item.id === category.dataset.category ? { ...item, category: category.value } : item));
    if (recommended) saveStore(STORAGE.menu, getMenu().map(item => item.id === recommended.dataset.tableRecommend ? { ...item, recommended: recommended.checked } : item));
    if (category || recommended) { renderRecommendations(); showToast('Menu diperbarui.'); }
  });
  document.querySelector('#admin-menu-list').addEventListener('click', event => {
    const edit = event.target.closest('[data-edit-menu]');
    const remove = event.target.closest('[data-delete-menu]');
    if (edit) {
      const item = getMenu().find(entry => entry.id === edit.dataset.editMenu);
      if (!item) return;
      menuForm.elements.name.value = item.name;
      menuForm.elements.category.value = item.category;
      menuForm.elements.price.value = item.price;
      menuForm.elements.image.value = item.image.startsWith('data:') ? '' : item.image;
      editId.value = item.id;
      menuSubmit.innerHTML = 'Simpan perubahan <span>↗</span>';
      cancelEdit.classList.remove('hidden');
      menuForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      menuForm.elements.name.focus({ preventScroll: true });
    }
    if (remove) {
      const remaining = getMenu().filter(item => item.id !== remove.dataset.deleteMenu);
      if (!remaining.length) { showToast('Minimal harus ada satu menu.'); return; }
      saveStore(STORAGE.menu, remaining);
      saveStore(STORAGE.cart, getCart().filter(item => item.id !== remove.dataset.deleteMenu));
      updateCartCount(); refresh(); showToast('Menu dihapus.');
    }
  });
  refresh();
}
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  updateCartCount();
  initHome();
  initMenu();
  initCart();
  initAdmin();
});