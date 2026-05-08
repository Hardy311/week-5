const products = [
  { id: 1, name: 'Gaming Mouse', price: 50, discountPrice: 35 },
  { id: 2, name: 'Mechanical Keyboard', price: 100, discountPrice: 75 },
  { id: 3, name: 'Ultra-Wide Monitor', price: 300, discountPrice: 220 },
];

export const getProduct = (id) => products.find((product) => product.id === id);

