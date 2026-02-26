

export default function productCard(product: { id: any; name: any; description: any; stock: any; price: any; discount: any; image?: any; originalPrice?: any; }) {
  let badge = '';
  if (product.discount > 0) {
    badge = `<span class="badge bg-danger position-absolute mt-2 ms-2">-${product.discount}%</span>`;
  }

  const img = product.image || 'cube-outline-svgrepo-com.svg';
  const disabled = product.stock <= 0 ? 'disabled' : '';

  
  const price = product.price.toFixed(2);
  const oldPrice = product.originalPrice ? product.originalPrice.toFixed(2) : '';

  return `
    <div class="col">
      <div class="card h-100 shadow-sm">
        ${badge}
        <img class="card-img" src="${img}" alt="${product.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text text-muted small">${product.description}</p>
          
          <div class="mt-auto">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="fs-5 fw-bold">${price} ₽</span>
              ${oldPrice ? `<span class="text-decoration-line-through text-muted small">${oldPrice} ₽</span>` : ''}
            </div>
            
            <div class="d-flex justify-content-between align-items-center">
              <button ${disabled} data-id="${product.id}" class="addToCart btn btn-primary btn-sm">В корзину</button>
              <span class="text-muted small">Осталось: ${product.stock} шт.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
