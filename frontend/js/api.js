const API_BASE = '/api';

async function apiRequest(method, endpoint, body = null, requireAuth = true) {
  const headers = { 'Content-Type': 'application/json' };
  if (requireAuth) {
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${API_BASE}${endpoint}`, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

const api = {
  // Auth
  register: (name, email, password) => apiRequest('POST', '/auth/register', { name, email, password }, false),
  login: (email, password) => apiRequest('POST', '/auth/login', { email, password }, false),
  // Products
  getProducts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiRequest('GET', `/products${q ? '?' + q : ''}`, null, false);
  },
  getProduct: (id) => apiRequest('GET', `/products/${id}`, null, false),
  getCategories: () => apiRequest('GET', '/products/categories', null, false),
  // Cart
  getCart: () => apiRequest('GET', '/cart'),
  addToCart: (product_id, quantity) => apiRequest('POST', '/cart', { product_id, quantity }),
  updateCart: (id, quantity) => apiRequest('PUT', `/cart/${id}`, { quantity }),
  removeFromCart: (id) => apiRequest('DELETE', `/cart/${id}`),
  clearCart: () => apiRequest('DELETE', '/cart'),
  // Orders
  placeOrder: (shipping_address) => apiRequest('POST', '/orders', { shipping_address }),
  getOrders: () => apiRequest('GET', '/orders'),
  getOrder: (id) => apiRequest('GET', `/orders/${id}`),
};

window.api = api;
