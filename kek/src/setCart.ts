import type { CartItem } from './types.js';

export async function addToCart(id: number) {
  await fetch('/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
}

export async function resetCart() {
  await fetch('/reset', { method: 'POST' });
}

export async function getCart(): Promise<CartItem[]> {
  const res = await fetch('/cart');
  return res.json();
}

export async function getTotalCount(): Promise<number> {
  const cart = await getCart();
  return cart.reduce((sum, item) => sum + item.count, 0);
}