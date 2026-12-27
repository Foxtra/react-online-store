import type { CartItem, PriceChange, Product } from '../types';

export function findPriceChanges(items: CartItem[], products: Product[]): PriceChange[] {
  const priceById = new Map(products.map((product) => [product.id, product.price]));
  const changeById = new Map<number, PriceChange>();

  for (const { id, title, price } of items) {
    const newPrice = priceById.get(id);

    if (newPrice !== undefined && newPrice !== price && !changeById.has(id)) {
      changeById.set(id, { id, title, oldPrice: price, newPrice });
    }
  }

  return [...changeById.values()];
}
