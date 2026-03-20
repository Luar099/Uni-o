// ===== DATA =====
const defaultProducts = [
  {id:1, name:'Maçã Fuji', category:'hortifruti', emoji:'🍎', price:8.99, oldPrice:11.99, unit:'kg', badge:'Oferta', isOffer:true},
  {id:2, name:'Banana Prata', category:'hortifruti', emoji:'🍌', price:4.49, oldPrice:5.99, unit:'kg', badge:'Oferta', isOffer:true},
  {id:3, name:'Tomate Italiano', category:'hortifruti', emoji:'🍅', price:6.99, oldPrice:8.49, unit:'kg', badge:'', isOffer:false},
  {id:4, name:'Brócolis', category:'hortifruti', emoji:'🥦', price:3.99, oldPrice:null, unit:'un', badge:'Novo', isOffer:false},
  {id:5, name:'Picanha Bovina', category:'acougue', emoji:'🥩', price:49.90, oldPrice:62.00, unit:'kg', badge:'Oferta', isOffer:true},
  {id:6, name:'Frango Inteiro', category:'acougue', emoji:'🍗', price:14.99, oldPrice:18.99, unit:'kg', badge:'Oferta', isOffer:true},
  {id:7, name:'Costela Suína', category:'acougue', emoji:'🍖', price:22.90, oldPrice:28.00, unit:'kg', badge:'', isOffer:false},
  {id:8, name:'Linguiça Toscana', category:'acougue', emoji:'🌭', price:18.99, oldPrice:null, unit:'kg', badge:'Novo', isOffer:false},
  {id:9, name:'Pão Francês', category:'padaria', emoji:'🥖', price:0.75, oldPrice:null, unit:'un', badge:'', isOffer:false},
  {id:10, name:'Croissant', category:'padaria', emoji:'🥐', price:4.50, oldPrice:5.50, unit:'un', badge:'Oferta', isOffer:true},
  {id:11, name:'Bolo de Chocolate', category:'padaria', emoji:'🎂', price:32.00, oldPrice:38.00, unit:'un', badge:'Oferta', isOffer:true},
  {id:12, name:'Pão de Queijo', category:'padaria', emoji:'🧀', price:2.50, oldPrice:null, unit:'un', badge:'Destaque', isOffer:false},
  {id:13, name:'Coca-Cola 2L', category:'bebidas', emoji:'🥤', price:9.99, oldPrice:11.99, unit:'un', badge:'Oferta', isOffer:true},
  {id:14, name:'Suco de Laranja', category:'bebidas', emoji:'🍊', price:7.49, oldPrice:null, unit:'1L', badge:'', isOffer:false},
  {id:15, name:'Água Mineral 500ml', category:'bebidas', emoji:'💧', price:1.99, oldPrice:2.49, unit:'un', badge:'', isOffer:false},
  {id:16, name:'Cerveja Long Neck', category:'bebidas', emoji:'🍺', price:4.99, oldPrice:5.99, unit:'un', badge:'Oferta', isOffer:true},
  {id:17, name:'Arroz Branco 5kg', category:'mercearia', emoji:'🌾', price:22.90, oldPrice:27.90, unit:'sc', badge:'Oferta', isOffer:true},
  {id:18, name:'Feijão Carioca 1kg', category:'mercearia', emoji:'🫘', price:8.99, oldPrice:10.99, unit:'kg', badge:'', isOffer:false},
  {id:19, name:'Azeite Extra Virgem', category:'mercearia', emoji:'🫒', price:29.90, oldPrice:35.00, unit:'500ml', badge:'Oferta', isOffer:true},
  {id:20, name:'Macarrão Espaguete', category:'mercearia', emoji:'🍝', price:3.49, oldPrice:null, unit:'500g', badge:'', isOffer:false},
];

let products = JSON.parse(localStorage.getItem('union_products')) || defaultProducts;
let cart = JSON.parse(localStorage.getItem('union_cart')) || [];
let currentSlide = 0;
let totalSlides = 3;
let sliderInterval;
let visibleProducts = 8;
let activeFilter = 'todos';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  renderOffers();
  renderProducts();
  updateCart();
  initCountdown();
  initScrollAnimations();
  initStatsCounter();
  initNavHighlight();
  handleScroll();
  syncProducts();
});

// ===== SYNC FROM ADMIN =====
function syncProducts() {
  const saved = localStorage.getItem('union_products');
  if (saved) {
    products = JSON.parse(saved);
    renderOffers();
    renderProducts();
  }
}

// ===== SLIDER =====
function initSlider() {
  const dots = document.getElementById('sliderDots');
  dots.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  }
  startSliderAuto();
}

function startSliderAuto() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => changeSlide(1), 5000);
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  startSliderAuto();
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  startSliderAuto();
}

// ===== OFFERS =====
function renderOffers() {
  const grid = document.getElementById('offersGrid');
  if (!grid) return;
  const offers = products.filter(p => p.isOffer).slice(0, 8);
  grid.innerHTML = offers.map(p => productCardHTML(p)).join('');
  addFadeIn(grid);
}

// ===== PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  let filtered = activeFilter === 'todos' ? products : products.filter(p => p.category === activeFilter);
  const visible = filtered.slice(0, visibleProducts);
  grid.innerHTML = visible.map(p => productCardHTML(p)).join('');
  addFadeIn(grid);
}

function filterProducts(cat, btn) {
  activeFilter = cat;
  visibleProducts = 8;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
}

function filterByCategory(cat) {
  activeFilter = cat;
  visibleProducts = 8;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.remove('active');
    if (b.textContent.toLowerCase().includes(cat.toLowerCase().substring(0,3))) b.classList.add('active');
  });
  renderProducts();
  document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
}

function loadMoreProducts() {
  visibleProducts += 8;
  renderProducts();
}

function productCardHTML(p) {
  const priceStr = p.price.toFixed(2).replace('.', ',');
  const oldStr = p.oldPrice ? `<span class="price-old">R$ ${p.oldPrice.toFixed(2).replace('.', ',')}</span>` : '';
  const badgeHTML = p.badge ? `<div class="product-badge ${p.badge === 'Novo' ? 'new' : ''}">${p.badge}</div>` : '';
  return `
    <div class="product-card fade-in">
      ${badgeHTML}
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <div class="product-cat">${getCatLabel(p.category)}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-unit">Por ${p.unit}</div>
        <div class="product-price">
          ${oldStr}
          <div class="price-now"><small>R$</small> ${priceStr}</div>
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Adicionar
        </button>
      </div>
    </div>`;
}

function getCatLabel(cat) {
  const map = { hortifruti:'Hortifruti', acougue:'Açougue', padaria:'Padaria', laticinios:'Laticínios', bebidas:'Bebidas', limpeza:'Limpeza', pet:'Pet Shop', mercearia:'Mercearia' };
  return map[cat] || cat;
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCart();
  showToast(`${product.emoji} ${product.name} adicionado ao carrinho!`, 'success');
  animateCartBtn();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCart();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCart();
  renderCartItems();
}

function saveCart() { localStorage.setItem('union_cart', JSON.stringify(cart)); }

function updateCart() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
  const footer = document.getElementById('cartFooter');
  if (footer) footer.style.display = cart.length > 0 ? 'block' : 'none';
  updateCartTotal();
}

function updateCartTotal() {
  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const el = document.getElementById('cartTotal');
  if (el) el.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Seu carrinho está vazio</p></div>`;
    document.getElementById('cartFooter').style.display = 'none';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <i class="fas fa-trash cart-item-remove" onclick="removeFromCart(${item.id})"></i>
    </div>`).join('');
  document.getElementById('cartFooter').style.display = 'block';
  updateCartTotal();
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const open = sidebar.classList.toggle('open');
  overlay.classList.toggle('open', open);
  if (open) renderCartItems();
}

function checkout() {
  if (cart.length === 0) return;
  const items = cart.map(i => `• ${i.qty}x ${i.name} — R$${(i.price*i.qty).toFixed(2)}`).join('%0A');
  const total = cart.reduce((s,i) => s+(i.price*i.qty), 0).toFixed(2);
  const msg = `Olá! Gostaria de fazer um pedido:%0A%0A${items}%0A%0A*Total: R$ ${total}*`;
  window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
}

function animateCartBtn() {
  const btn = document.querySelector('.cart-btn');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => { btn.style.transform = ''; }, 300);
}

// ===== SEARCH =====
function searchProducts(e) {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) return;
  const results = products.filter(p => p.name.toLowerCase().includes(q) || getCatLabel(p.category).toLowerCase().includes(q));
  showSearchResults(q, results);
}

function showSearchResults(q, results) {
  const existing = document.getElementById('searchResultsOverlay');
  if (existing) existing.remove();
  const overlay = document.createElement('div');
  overlay.id = 'searchResultsOverlay';
  overlay.className = 'search-results-overlay';
  const body = results.length > 0 ? results.map(p => productCardHTML(p)).join('') : '<p style="text-align:center;color:#999;grid-column:1/-1;padding:30px">Nenhum produto encontrado.</p>';
  overlay.innerHTML = `
    <div class="search-results-box">
      <div class="search-results-header">
        <h3><i class="fas fa-search" style="color:var(--red);margin-right:8px"></i> Resultados para "${q}" (${results.length})</h3>
        <button onclick="document.getElementById('searchResultsOverlay').remove()" style="background:none;border:none;font-size:22px;cursor:pointer;color:#999"><i class="fas fa-times"></i></button>
      </div>
      <div class="search-results-body">${body}</div>
    </div>`;
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  document.body.appendChild(overlay);
  addFadeIn(overlay.querySelector('.search-results-body'));
}

// ===== COUNTDOWN =====
function initCountdown() {
  const end = new Date();
  end.setDate(end.getDate() + (7 - end.getDay()));
  end.setHours(23, 59, 59, 0);
  function update() {
    const diff = end - new Date();
    if (diff <= 0) return;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2,'0');
    document.getElementById('cdDays').textContent = pad(d);
    document.getElementById('cdHours').textContent = pad(h);
    document.getElementById('cdMins').textContent = pad(m);
    document.getElementById('cdSecs').textContent = pad(s);
  }
  update();
  setInterval(update, 1000);
}

// ===== STATS COUNTER =====
function initStatsCounter() {
  const stats = [
    { id: 'stat1', end: 5000 },
    { id: 'stat2', end: 20 },
    { id: 'stat3', end: 50000 },
    { id: 'stat4', end: 10 },
  ];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        stats.forEach(s => animateCount(s.id, s.end));
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  const section = document.querySelector('.stats-section');
  if (section) observer.observe(section);
}

function animateCount(id, end) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const duration = 2000;
  const step = Math.ceil(end / (duration / 16));
  const timer = setInterval(() => {
    start = Math.min(start + step, end);
    el.textContent = start.toLocaleString('pt-BR') + (end === 50000 ? '+' : end === 10 ? '' : end === 20 ? '' : '+');
    if (start >= end) clearInterval(timer);
  }, 16);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in, .scale-in').forEach(el => observer.observe(el));
}

function addFadeIn(container) {
  container.querySelectorAll('.product-card, .dept-card').forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${i * 0.05}s`;
    setTimeout(() => el.classList.add('visible'), 100 + i * 50);
  });
}

// ===== NAV ACTIVE ON SCROLL =====
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id'); });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  }, { passive: true });
}

// ===== SCROLL HANDLER =====
function handleScroll() {
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (btn) btn.classList.toggle('visible', window.scrollY > 400);
    const header = document.getElementById('header');
    if (header) header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(0,0,0,0.15)' : '0 4px 20px rgba(0,0,0,0.1)';
  }, { passive: true });
}

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('open');
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.className = 'toast'; }, 3000);
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  showToast('Mensagem enviada com sucesso! Em breve entraremos em contato.', 'success');
  e.target.reset();
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('E-mail cadastrado com sucesso! Você receberá nossas ofertas.', 'success');
  e.target.reset();
}

// ===== NAV SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      const nav = document.getElementById('mainNav');
      nav.classList.remove('open');
    }
  });
});
