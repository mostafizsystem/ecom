// Using a relative path - nginx proxies /api/* to the backend container.
// This means it works correctly no matter what IP/domain you access the
// frontend from, with no hardcoded backend URL needed.
const API_URL = '/api';

const statusEl = document.getElementById('status');
const productsEl = document.getElementById('products');
const formEl = document.getElementById('add-product-form');

async function loadProducts() {
  try {
    const res = await fetch(`${API_URL}/products`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();
    statusEl.textContent = `Connected — ${products.length} product(s) loaded`;
    renderProducts(products);
  } catch (err) {
    statusEl.textContent = `Could not reach backend: ${err.message}`;
    console.error(err);
  }
}

function renderProducts(products) {
  productsEl.innerHTML = '';
  products.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <button class="delete-btn" data-id="${p.id}">✕ remove</button>
      <h3>${p.name}</h3>
      <p>${p.description || ''}</p>
      <div class="price">$${parseFloat(p.price).toFixed(2)}</div>
      <div class="stock">Stock: ${p.stock}</div>
    `;
    productsEl.appendChild(card);
  });

  document.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-id');
      await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
      loadProducts();
    });
  });
}

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const description = document.getElementById('description').value;
  const price = parseFloat(document.getElementById('price').value);
  const stock = parseInt(document.getElementById('stock').value || '0', 10);

  await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description, price, stock }),
  });

  formEl.reset();
  loadProducts();
});

loadProducts();
// Refresh every 10 seconds so multiple browser tabs stay roughly in sync
setInterval(loadProducts, 10000);
