import productCard from './cardWrapper.js';
import type { Product } from './types.js';
import { addToCart, resetCart, getCart, getTotalCount } from './setCart.js';

const container = document.querySelector('.product-container') as HTMLDivElement;
const counter = document.getElementById('cartCounter') as HTMLSpanElement;
const openBtn = document.getElementById('cartButton') as HTMLButtonElement;
const closeBtn = document.getElementById('cartButtonClose') as HTMLButtonElement;
const tableBody = document.getElementById('CartItemsList') as HTMLTableSectionElement;
const clearBtn = document.getElementById('clearCartBtn') as HTMLButtonElement;

let modal: any = null;

async function loadProducts() {
  const res = await fetch('/products');
  const products: Product[] = await res.json();
  container.innerHTML = products.map(p => productCard(p)).join('');
}

document.addEventListener('click', async (e) => {
  const btn = (e.target as HTMLElement).closest('.addToCart');
  if (btn) {
    const id = Number(btn.getAttribute('data-id'));
    if (id) {
      await addToCart(id);
      await updateCounter();
    }
  }
});

async function updateCounter() {
  const count = await getTotalCount();
  counter.textContent = String(count);
  counter.style.display = count > 0 ? 'inline-block' : 'none';
}

async function renderCart() {
  const items = await getCart();
  let html = '';
  if (items.length === 0) {
    html = '<tr><td colspan="3" class="text-center py-4">Корзина пустая</td></tr>';
  } else {
    items.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.price.toFixed(2)}</td>
        <td>${item.count}</td>
      </tr>`;
    });
  }
  tableBody.innerHTML = html;
}

function initModal() {
  // @ts-ignore
  modal = new bootstrap.Modal(document.getElementById('cartModal'));

  openBtn.addEventListener('click', async () => {
    await renderCart();
    modal.show();
  });

  closeBtn.addEventListener('click', () => modal.hide());

  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      await resetCart();
      await updateCounter();
      await renderCart();
    });
  }
}

// Запуск приложения
async function start() {
  await loadProducts();
  await updateCounter();
  initModal();
}

document.addEventListener('DOMContentLoaded', start);