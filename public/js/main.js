// Split panel hover effect
const panelPharma = document.getElementById('panelPharma');
const panelNature = document.getElementById('panelNature');
const divider = document.getElementById('splitDivider');
const panelsWrap = document.getElementById('panelsWrap');

if (panelPharma && panelNature && divider) {
  panelPharma.addEventListener('mouseenter', () => { divider.style.left = '60%'; });
  panelNature.addEventListener('mouseenter', () => { divider.style.left = '40%'; });
  panelsWrap.addEventListener('mouseleave', () => { divider.style.left = '50%'; });
}

// Cart stored in localStorage
let cart = JSON.parse(localStorage.getItem('hc_cart') || '[]');

function addToCart(id, name, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name, price, qty: 1 });
  localStorage.setItem('hc_cart', JSON.stringify(cart));
  showToast(`Đã thêm "${name}" vào giỏ hàng`);
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:white;padding:12px 24px;border-radius:8px;font-size:13px;z-index:9999;animation:fadeIn 0.3s ease;';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

updateCartBadge();
