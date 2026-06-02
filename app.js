// ============================================================
//  StyleHub SPA — Vanilla JS
// ============================================================

// --- DATA ---
const products = [
  { id: 1, name: 'Blazer Minimalista', brand: 'Zara', category: 'women', price: 289000, oldPrice: 380000, rating: 4.8, reviews: 124, emoji: '🧥', badge: 'Nuevo', sizes: ['XS','S','M','L','XL'], colors: ['Negro','Beige','Blanco'], desc: 'Blazer de corte recto con solapas notch. Perfecto para look casual chic.' },
  { id: 2, name: 'Vestido Floral Midi', brand: 'Massimo Dutti', category: 'women', price: 345000, rating: 4.6, reviews: 89, emoji: '👗', badge: 'Trending', sizes: ['XS','S','M','L'], colors: ['Floral','Azul','Rosa'], desc: 'Vestido midi con estampado floral. Corte fluido ideal para temporada primavera.' },
  { id: 3, name: 'Jean Skinny Premium', brand: 'Levi\'s', category: 'women', price: 198000, oldPrice: 240000, rating: 4.9, reviews: 256, emoji: '👖', sizes: ['24','26','28','30','32'], colors: ['Azul oscuro','Negro','Gris'], desc: 'Jean de tiro alto con denim elástico premium. Comodidad y estilo todo el día.' },
  { id: 4, name: 'Blusa Seda Italiana', brand: 'Hugo Boss', category: 'women', price: 420000, rating: 4.7, reviews: 67, emoji: '👚', badge: 'Lujo', sizes: ['XS','S','M','L','XL'], colors: ['Crema','Negro','Rojo'], desc: 'Blusa de seda italiana con escote en V. Elegancia sofisticada para cada ocasión.' },
  { id: 5, name: 'Chaqueta Cuero', brand: 'Calvin Klein', category: 'women', price: 650000, oldPrice: 820000, rating: 4.8, reviews: 43, emoji: '🧣', badge: 'Sale', sizes: ['XS','S','M','L'], colors: ['Negro','Café'], desc: 'Chaqueta de cuero genuino con detalles metálicos. Estilo rock y elegante.' },
  { id: 6, name: 'Abrigo Lana Camel', brand: 'Tommy Hilfiger', category: 'women', price: 780000, rating: 4.9, reviews: 31, emoji: '🥼', sizes: ['S','M','L','XL'], colors: ['Camel','Gris','Negro'], desc: 'Abrigo largo de lana virgen en tono camel. La pieza icónica de esta temporada.' },
  { id: 7, name: 'Camisa Oxford Slim', brand: 'Ralph Lauren', category: 'men', price: 245000, oldPrice: 310000, rating: 4.7, reviews: 198, emoji: '👔', sizes: ['S','M','L','XL','XXL'], colors: ['Blanco','Azul claro','Celeste'], desc: 'Camisa oxford de algodón 100% con corte slim fit. El clásico que nunca falla.' },
  { id: 8, name: 'Traje Ejecutivo', brand: 'Hugo Boss', category: 'men', price: 1250000, rating: 4.9, reviews: 56, emoji: '🤵', badge: 'Premium', sizes: ['38','40','42','44','46'], colors: ['Gris antracita','Azul marino','Negro'], desc: 'Traje de dos piezas en lana italiana. Corte moderno con detalles impecables.' },
  { id: 9, name: 'Chino Slim Fit', brand: 'Dockers', category: 'men', price: 189000, rating: 4.6, reviews: 143, emoji: '👖', sizes: ['28','30','32','34','36'], colors: ['Beige','Kaki','Navy'], desc: 'Pantalón chino de corte slim en mezcla de algodón. Versatil para cualquier look.' },
  { id: 10, name: 'Bolso Piel Tote', brand: 'Michael Kors', category: 'accessories', price: 520000, oldPrice: 680000, rating: 4.8, reviews: 77, emoji: '👜', badge: 'Sale', colors: ['Camel','Negro','Blanco'], desc: 'Bolso tote en piel genuina con asa de mano y bandolera. Capacidad máxima.' },
  { id: 11, name: 'Zapatillas Cuero Blanco', brand: 'Common Projects', category: 'shoes', price: 480000, rating: 4.9, reviews: 134, emoji: '👟', badge: 'Top', sizes: ['36','37','38','39','40','41','42'], colors: ['Blanco'], desc: 'Sneakers minimalistas en cuero italiano. El básico definitivo del armario moderno.' },
  { id: 12, name: 'Cinturón Reversible', brand: 'Gucci', category: 'accessories', price: 890000, rating: 4.7, reviews: 29, emoji: '👔', badge: 'Lujo', sizes: ['85','90','95','100'], colors: ['Negro/Marrón'], desc: 'Cinturón reversible con hebilla GG dorada. El accesorio que eleva cualquier look.' },
];

const formatPrice = p => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(p);

// --- CART STATE ---
let cart = JSON.parse(localStorage.getItem('sh-cart') || '[]');

function saveCart() { localStorage.setItem('sh-cart', JSON.stringify(cart)); }

function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function updateCartUI() {
  document.getElementById('cartCount').textContent = cartCount();
  renderCartDrawer();
}

function addToCart(product, size, color) {
  const key = `${product.id}-${size}-${color}`;
  const existing = cart.find(i => i.key === key);
  if (existing) { existing.qty++; }
  else { cart.push({ key, id: product.id, name: product.name, price: product.price, emoji: product.emoji, size, color, qty: 1 }); }
  saveCart();
  updateCartUI();
  showToast(`"${product.name}" agregado al carrito`);
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartUI();
}

function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// --- CART DRAWER ---
function renderCartDrawer() {
  const items = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    items.innerHTML = '<div class="cart-empty">🛒<br><br>Tu carrito está vacío</div>';
    footer.innerHTML = '';
    return;
  }
  items.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item-emoji">${i.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-detail">${i.size ? 'Talla: ' + i.size : ''} ${i.color ? '· ' + i.color : ''} · Cant: ${i.qty}</div>
        <div class="cart-item-row">
          <span class="cart-item-price">${formatPrice(i.price * i.qty)}</span>
          <button class="cart-item-remove" onclick="removeFromCart('${i.key}')">Eliminar</button>
        </div>
      </div>
    </div>`).join('');
  footer.innerHTML = `
    <div class="cart-total"><span>Total</span><span>${formatPrice(cartTotal())}</span></div>
    <button class="cart-checkout" onclick="showToast('¡Gracias por tu compra!')">Finalizar Compra</button>`;
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// --- ROUTER ---
function getRoute() {
  const hash = location.hash || '#/';
  const [path, qs] = hash.slice(1).split('?');
  const params = {};
  if (qs) qs.split('&').forEach(p => { const [k,v] = p.split('='); params[k] = v; });
  return { path, params };
}

function navigate(path) { location.hash = path; }

function render() {
  const { path, params } = getRoute();
  const app = document.getElementById('app');

  if (path === '/' || path === '') {
    renderHome(app);
  } else if (path === '/catalog') {
    renderCatalog(app, params);
  } else if (path.startsWith('/product/')) {
    const id = parseInt(path.split('/')[2]);
    renderDetail(app, id);
  } else {
    app.innerHTML = '<div style="text-align:center;padding:80px">Página no encontrada</div>';
  }
}

// --- PAGES ---
function renderHome(app) {
  const featured = products.filter(p => p.badge).slice(0, 4);
  app.innerHTML = `
    <section class="hero">
      <h1>Nueva Colección 2026</h1>
      <p>Descubre las últimas tendencias en moda contemporánea</p>
      <div class="hero-btns">
        <a href="#/catalog" class="btn btn-primary">Ver Catálogo Completo</a>
        <a href="#/catalog?category=women" class="btn btn-outline">Colección Mujer</a>
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <h2>Tendencias 2026</h2>
        <a href="#/catalog">Ver todo →</a>
      </div>
      <div class="products-grid">
        ${featured.map(productCard).join('')}
      </div>
    </section>`;
}

function renderCatalog(app, params) {
  const cat = params.category || 'all';
  const sort = params.sort || 'default';
  let list = cat === 'all' ? [...products] : products.filter(p => p.category === cat);
  if (sort === 'price-asc') list.sort((a,b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a,b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a,b) => b.rating - a.rating);

  const cats = [
    { label: 'Todo', value: 'all' },
    { label: 'Mujer', value: 'women' },
    { label: 'Hombre', value: 'men' },
    { label: 'Accesorios', value: 'accessories' },
    { label: 'Zapatos', value: 'shoes' },
  ];

  app.innerHTML = `
    <div class="catalog-container">
      <div class="catalog-header">
        <h1>Catálogo</h1>
        <p>${list.length} productos</p>
      </div>
      <div class="catalog-filters">
        <div class="filter-cats">
          ${cats.map(c => `<button class="filter-btn ${cat===c.value?'active':''}" onclick="navigate('#/catalog?category=${c.value}')">${c.label}</button>`).join('')}
        </div>
        <select class="sort-select" onchange="navigate('#/catalog?category=${cat}&sort='+this.value)">
          <option value="default" ${sort==='default'?'selected':''}>Relevancia</option>
          <option value="price-asc" ${sort==='price-asc'?'selected':''}>Precio: Menor a Mayor</option>
          <option value="price-desc" ${sort==='price-desc'?'selected':''}>Precio: Mayor a Menor</option>
          <option value="rating" ${sort==='rating'?'selected':''}>Mejor Valorados</option>
        </select>
      </div>
      <div class="products-grid">${list.map(productCard).join('')}</div>
    </div>`;
}

function renderDetail(app, id) {
  const p = products.find(x => x.id === id);
  if (!p) { app.innerHTML = '<p>Producto no encontrado</p>'; return; }

  app.innerHTML = `
    <span class="back-link" onclick="history.back()">← Volver</span>
    <div class="detail-container">
      <div class="detail-img-wrap">${p.emoji}</div>
      <div class="detail-info">
        <p class="detail-brand">${p.brand}</p>
        <h1 class="detail-name">${p.name}</h1>
        <div class="detail-rating">
          <span class="stars">${'✅'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
          ${p.rating} (${p.reviews} reseñas)
        </div>
        <div class="detail-price">${formatPrice(p.price)}</div>
        ${p.oldPrice ? `<div class="detail-old-price">${formatPrice(p.oldPrice)}</div>` : ''}
        <p class="detail-desc">${p.desc}</p>
        ${p.sizes ? `
          <p class="options-label">Talla</p>
          <div class="options-row" id="sizes">
            ${p.sizes.map((s,i) => `<button class="option-btn ${i===0?'selected':''}" onclick="selectOption('sizes',this)">${s}</button>`).join('')}
          </div>` : ''}
        <p class="options-label">Color</p>
        <div class="options-row" id="colors">
          ${p.colors.map((c,i) => `<button class="option-btn ${i===0?'selected':''}" onclick="selectOption('colors',this)">${c}</button>`).join('')}
        </div>
        <button class="add-to-cart-btn" onclick="addToCartFromDetail(${p.id})">Agregar al Carrito</button>
      </div>
    </div>`;
}

function selectOption(groupId, btn) {
  document.querySelectorAll(`#${groupId} .option-btn`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToCartFromDetail(id) {
  const p = products.find(x => x.id === id);
  const size = document.querySelector('#sizes .selected')?.textContent || '';
  const color = document.querySelector('#colors .selected')?.textContent || '';
  addToCart(p, size, color);
}

function productCard(p) {
  return `
    <div class="product-card" onclick="navigate('#/product/${p.id}')">
      <div class="product-img-wrap">
        <div class="product-img">${p.emoji}</div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <p class="product-brand">${p.brand}</p>
      <p class="product-name">${p.name}</p>
      <p class="product-price">
        ${formatPrice(p.price)}
        ${p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : ''}
      </p>
    </div>`;
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  window.addEventListener('hashchange', render);
  updateCartUI();
  render();
});
