export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;         // цена уже со скидкой
  originalPrice: number; // старая цена
  discount: number;      // процент скидки
  stock: number;         // сколько осталось
}

export interface CartItem extends Product {
  count: number;         // сколько в корзине
}
