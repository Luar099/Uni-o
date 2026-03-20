// ===== CONFIG =====
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'uniao123';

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

let products = JSON.parse(localStorage.getItem('union_products')) || JSON.parse(JSON.stringify(defaultProducts));
let editingId = null;
let filterText = '';
let filterCat = '';
let salesChart, catChart;

const fakeOrders = [
  {id:'#001', customer:'Maria Silva', products:'Maçã Fuji, Banana', total:'R$ 42,50', status:'Entregue', date:'12/03/2024'},
  {id:'#002', customer:'João Santos', products:'Picanha, Frango', total:'R$ 98,70', status:'Em preparo', date:'12/03/2024'},
  {id:'#003', customer:'Ana Oliveira', products:'Pão Francês, Croissant', total:'R$ 18,25', status:'Entregue', date:'11/03/2024'},
  {id:'#004', customer:'Carlos Mendes', products:'Coca-Cola, Cerveja', total:'R$ 34,90', status:'Cancelado', date:'11/03/2024'},
  {id:'#005', customer:'Fernanda Lima', products:'Arroz, Feijão, Azeite', total:'R$ 62,80', status:'Entregue', date:'10/03/2024'},
];

const fakeCustomers = [
  {id:1, name:'Maria Silva', phone:'(11) 99999-1111', email:'maria@email.com', buys:23, last:'12/03/2024'},
  {id:2, name:'João Santos', phone:'(11) 99999-2222', email:'joao@email.com', buys:15, last:'12/03/2024'},
  {id:3, name:'Ana Oliveira', phone:'(11) 99999-3333', email:'ana@email.com', buys:41, last:'11/03/2024'},
  {id:4, name:'Carlos Mendes', phone:'(11) 99999-4444', email:'carlos@email.com', buys:7, last:'10/03/2024'},
  {id:5, name:'Fernanda Lima', phone:'(11) 99999-5555', email:'fernanda@email.com', buys:19, last:'10/03/2024'},
];

const activities = [
  {icon:'fa-box-open', type:'red', text:'Produto adicionado', sub:'Pão de Queijo — Padaria', time:'há 5 min'},
  {icon:'fa-tag', type:'green', text:'Oferta criada', sub:'Picanha Bovina — 20% off', time:'há 12 min'},
  {icon:'fa-shopping-bag', type:'blue', text:'Novo pedido', sub:'Maria Silva — R$ 42,50', time:'há 25 min'},
  {icon:'fa-users', type:'yellow', text:'Novo cliente', sub:'Carlos Mendes se cadastrou', time:'há 1h'},
  {icon:'fa-trash', type:'red', text:'Produto removido', sub:'Produto excluído do catálogo', time:'há 2h'},
];

// ===== LOGIN =====
function doLogin(e) {
  e.preventDefault();
  const user = document.getElementById('loginUser').value;
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    localStorage.setItem('admin_logged', '1');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
    initAdmin();
  } else {
    err.style.display = 'flex';
    err.style.gap = '8px';
    err.style.alignItems = 'center';
    setTimeout(() => { err.style.display = 'none'; }, 3000);
  }
}

function doLogout() {
  localStorage.removeItem('admin_logged');
  document.getElementById('adminPanel').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
}

function togglePass() {
  const input = document.getElementById('loginPass');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('admin_logged')) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
    initAdmin();
  }
});

function initAdmin() {
  renderKPI();
  renderProductsTable();
  renderOffersPage();
  renderCategoryCounts();
  renderOrders();
  renderCustomers();
  renderActivity();
  renderTopProducts();
  initCharts();
}

// ===== PAGES =====
function showPage(name, link) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  if (link) link.classList.add('active');
  else {
    document.querySelectorAll('.nav-item').forEach(n => {
      if (n.dataset.page === name) n.classList.add('active');
    });
  }
  document.getElementById('breadcrumb').textContent = {
    dashboard: 'Dashboard', products: 'Produtos', offers: 'Ofertas',
    categories: 'Categorias', banners: 'Banners', orders: 'Pedidos',
    customers: 'Clientes', settings: 'Configurações'
  }[name] || name;
  if (link) { event.preventDefault(); }
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('open');
  sidebar.classList.toggle('collapsed');
}

// ===== KPI =====
function renderKPI() {
  document.getElementById('kpiProducts').textContent = products.length;
  document.getElementById('kpiOffers').textContent = products.filter(p => p.isOffer).length;
}

// ===== PRODUCTS TABLE =====
function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;
  let data = products;
  if (filterText) data = data.filter(p => p.name.toLowerCase().includes(filterText.toLowerCase()));
  if (filterCat) data = data.filter(p => p.category === filterCat);
  tbody.innerHTML = data.map(p => `
    <tr>
      <td class="table-emoji">${p.emoji}</td>
      <td><strong>${p.name}</strong></td>
      <td>${getCatLabel(p.category)}</td>
      <td><strong style="color:var(--red)">R$ ${p.price.toFixed(2).replace('.',',')}</strong></td>
      <td>${p.oldPrice ? `R$ ${p.oldPrice.toFixed(2).replace('.',',')}` : '—'}</td>
      <td>${p.unit}</td>
      <td>${p.badge ? `<span class="badge badge-${p.badge.toLowerCase() === 'novo' ? 'new' : 'offer'}">${p.badge}</span>` : '<span class="badge badge-none">—</span>'}</td>
      <td>${p.isOffer ? '<span class="switch-yes">✓ Sim</span>' : '<span class="switch-no">Não</span>'}</td>
      <td>
        <button class="btn-icon edit" onclick="openProductModal(${p.id})" title="Editar"><i class="fas fa-edit"></i></button>
        <button class="btn-icon del" onclick="confirmDelete(${p.id})" title="Excluir"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`).join('');
}

function filterTable(val) { filterText = val; renderProductsTable(); }
function filterTableCat(val) { filterCat = val; renderProductsTable(); }

// ===== PRODUCT MODAL =====
function openProductModal(id) {
  editingId = id || null;
  const modal = document.getElementById('productModal');
  const overlay = document.getElementById('productModalOverlay');
  const title = document.getElementById('modalTitle');
  if (id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    title.innerHTML = '<i class="fas fa-edit"></i> Editar Produto';
    document.getElementById('pId').value = p.id;
    document.getElementById('pEmoji').value = p.emoji;
    document.getElementById('pName').value = p.name;
    document.getElementById('pCat').value = p.category;
    document.getElementById('pUnit').value = p.unit;
    document.getElementById('pPrice').value = p.price;
    document.getElementById('pOldPrice').value = p.oldPrice || '';
    document.getElementById('pBadge').value = p.badge || '';
    document.getElementById('pIsOffer').checked = p.isOffer;
  } else {
    title.innerHTML = '<i class="fas fa-box-open"></i> Novo Produto';
    document.getElementById('productForm').reset();
    document.getElementById('pId').value = '';
  }
  overlay.classList.add('open');
  modal.classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('productModalOverlay').classList.remove('open');
}

function saveProduct(e) {
  e.preventDefault();
  const p = {
    id: editingId || (Math.max(...products.map(x => x.id), 0) + 1),
    emoji: document.getElementById('pEmoji').value || '📦',
    name: document.getElementById('pName').value,
    category: document.getElementById('pCat').value,
    unit: document.getElementById('pUnit').value,
    price: parseFloat(document.getElementById('pPrice').value),
    oldPrice: parseFloat(document.getElementById('pOldPrice').value) || null,
    badge: document.getElementById('pBadge').value,
    isOffer: document.getElementById('pIsOffer').checked,
  };
  if (editingId) {
    const idx = products.findIndex(x => x.id === editingId);
    products[idx] = p;
    adminToast('Produto atualizado com sucesso!', 'success');
  } else {
    products.push(p);
    adminToast('Produto cadastrado com sucesso!', 'success');
  }
  saveProducts();
  closeProductModal();
  renderProductsTable();
  renderOffersPage();
  renderCategoryCounts();
  renderKPI();
}

// ===== DELETE =====
function confirmDelete(id) {
  const overlay = document.getElementById('confirmOverlay');
  const modal = document.getElementById('confirmModal');
  const p = products.find(x => x.id === id);
  document.getElementById('confirmMsg').textContent = `Tem certeza que deseja excluir "${p?.name}"?`;
  document.getElementById('confirmBtn').onclick = () => { deleteProduct(id); closeConfirm(); };
  overlay.classList.add('open');
  modal.classList.add('open');
}

function closeConfirm() {
  document.getElementById('confirmOverlay').classList.remove('open');
  document.getElementById('confirmModal').classList.remove('open');
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderProductsTable();
  renderOffersPage();
  renderCategoryCounts();
  renderKPI();
  adminToast('Produto excluído!', 'success');
}

// ===== SAVE =====
function saveProducts() { localStorage.setItem('union_products', JSON.stringify(products)); }

// ===== OFFERS PAGE =====
function renderOffersPage() {
  const grid = document.getElementById('offersDashGrid');
  if (!grid) return;
  const offers = products.filter(p => p.isOffer);
  grid.innerHTML = offers.map(p => `
    <div style="background:#fff;border-radius:12px;padding:20px;box-shadow:0 1px 8px rgba(0,0,0,0.08);text-align:center;">
      <div style="font-size:48px">${p.emoji}</div>
      <div style="font-weight:700;font-size:14px;margin:8px 0 4px">${p.name}</div>
      <div style="font-size:13px;color:#9ca3af">${getCatLabel(p.category)}</div>
      <div style="font-size:20px;font-weight:900;color:#E31E24;margin:8px 0">R$ ${p.price.toFixed(2).replace('.',',')}</div>
      ${p.oldPrice ? `<div style="font-size:12px;color:#bbb;text-decoration:line-through">R$ ${p.oldPrice.toFixed(2).replace('.',',')}</div>` : ''}
    </div>`).join('');
}

// ===== CATEGORIES =====
function renderCategoryCounts() {
  const cats = ['hortifruti','acougue','padaria','laticinios','bebidas','limpeza','pet','mercearia'];
  cats.forEach(cat => {
    const el = document.getElementById('catCount_' + cat);
    if (el) { const count = products.filter(p => p.category === cat).length; el.textContent = count + ' produto' + (count !== 1 ? 's' : ''); }
  });
}

// ===== ORDERS =====
function renderOrders() {
  const tbody = document.getElementById('ordersTable');
  if (!tbody) return;
  tbody.innerHTML = fakeOrders.map(o => {
    const sc = {'Entregue':'background:rgba(34,197,94,0.12);color:#22c55e','Em preparo':'background:rgba(59,130,246,0.12);color:#3b82f6','Cancelado':'background:rgba(227,30,36,0.12);color:#E31E24'}[o.status] || '';
    return `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.products}</td><td><strong>${o.total}</strong></td><td><span style="padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;${sc}">${o.status}</span></td><td>${o.date}</td></tr>`;
  }).join('');
}

// ===== CUSTOMERS =====
function renderCustomers() {
  const tbody = document.getElementById('customersTable');
  if (!tbody) return;
  tbody.innerHTML = fakeCustomers.map(c => `<tr><td>${c.id}</td><td><strong>${c.name}</strong></td><td>${c.phone}</td><td>${c.email}</td><td><strong>${c.buys}</strong></td><td>${c.last}</td></tr>`).join('');
}

// ===== ACTIVITY =====
function renderActivity() {
  const list = document.getElementById('activityList');
  if (!list) return;
  list.innerHTML = activities.map(a => `
    <div class="activity-item">
      <div class="activity-icon ${a.type}"><i class="fas ${a.icon}"></i></div>
      <div class="activity-text"><strong>${a.text}</strong><span>${a.sub} · ${a.time}</span></div>
    </div>`).join('');
}

// ===== TOP PRODUCTS =====
function renderTopProducts() {
  const tbody = document.getElementById('topProducts');
  if (!tbody) return;
  const top = [...products].slice(0,5).map((p,i) => ({ ...p, sales: Math.floor(Math.random() * 200) + 50 })).sort((a,b) => b.sales - a.sales);
  tbody.innerHTML = top.map((p,i) => `
    <tr><td>${i+1}</td><td><span style="margin-right:8px">${p.emoji}</span>${p.name}</td><td>${getCatLabel(p.category)}</td><td><strong>${p.sales}</strong></td></tr>`).join('');
}

// ===== CHARTS =====
function initCharts() {
  const sc = document.getElementById('salesChart');
  const cc = document.getElementById('catChart');
  if (!sc || !cc) return;

  salesChart = new Chart(sc, {
    type: 'bar',
    data: {
      labels: ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],
      datasets: [{
        label: 'Vendas (R$)',
        data: [1200, 1900, 1500, 2200, 1800, 2600, 1400],
        backgroundColor: 'rgba(227,30,36,0.8)',
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, grid: { color: '#f3f4f6' } }, x: { grid: { display: false } } }
    }
  });

  catChart = new Chart(cc, {
    type: 'doughnut',
    data: {
      labels: ['Hortifruti','Açougue','Padaria','Bebidas','Mercearia','Outros'],
      datasets: [{
        data: [25, 20, 15, 18, 14, 8],
        backgroundColor: ['#E31E24','#FFD100','#22c55e','#3b82f6','#f97316','#8b5cf6'],
        borderWidth: 2, borderColor: '#fff',
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 12, font: { size: 12 } } } }
    }
  });
}

// ===== SETTINGS =====
function saveSettings(e) {
  e.preventDefault();
  adminToast('Configurações salvas com sucesso!', 'success');
}

// ===== TOAST =====
function adminToast(msg, type = '') {
  const toast = document.getElementById('adminToast');
  toast.textContent = msg;
  toast.className = 'admin-toast show ' + type;
  clearTimeout(window._adminToast);
  window._adminToast = setTimeout(() => { toast.className = 'admin-toast'; }, 3000);
}

// ===== HELPERS =====
function getCatLabel(cat) {
  const map = { hortifruti:'Hortifruti', acougue:'Açougue', padaria:'Padaria', laticinios:'Laticínios', bebidas:'Bebidas', limpeza:'Limpeza', pet:'Pet Shop', mercearia:'Mercearia' };
  return map[cat] || cat;
}
