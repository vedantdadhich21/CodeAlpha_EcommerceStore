// Auth utilities
const auth = {
  getToken: () => localStorage.getItem('token'),
  getUser: () => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  },
  isLoggedIn: () => !!localStorage.getItem('token'),
  login: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
  },
  requireAuth: () => {
    if (!auth.isLoggedIn()) {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  },
  redirectIfLoggedIn: () => {
    if (auth.isLoggedIn()) window.location.href = '/';
  }
};

// Toast notifications
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Render navbar
function renderNavbar(activePage = '') {
  const user = auth.getUser();
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.innerHTML = `
    <a href="/" class="navbar-brand">Shop<span>Alpha</span></a>
    <ul class="nav-links">
      <li><a href="/" class="${activePage === 'home' ? 'active' : ''}">Products</a></li>
      ${user ? `<li><a href="/orders.html" class="${activePage === 'orders' ? 'active' : ''}">My Orders</a></li>` : ''}
    </ul>
    <div class="nav-user">
      ${user ? `
        <a href="/cart.html" class="nav-cart-btn">
          🛒 Cart <span class="cart-count" id="cart-count">0</span>
        </a>
        <div class="nav-user-avatar">${user.name[0].toUpperCase()}</div>
        <span style="font-size:0.85rem;font-weight:600;color:var(--text-muted)">${user.name}</span>
        <button class="btn-logout" onclick="auth.logout()">Logout</button>
      ` : `
        <a href="/login.html" class="btn btn-secondary btn-sm">Login</a>
        <a href="/register.html" class="btn btn-primary btn-sm">Register</a>
      `}
    </div>
  `;

  if (user) updateCartCount();
}

async function updateCartCount() {
  if (!auth.isLoggedIn()) return;
  try {
    const items = await api.getCart();
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = count;
  } catch {}
}

window.auth = auth;
window.showToast = showToast;
window.renderNavbar = renderNavbar;
window.updateCartCount = updateCartCount;
