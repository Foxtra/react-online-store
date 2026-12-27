import type { RootState } from './store';

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartCount = (state: RootState) => state.cart.items.length;

export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.count, 0);
