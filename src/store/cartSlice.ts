import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, PriceChange } from '../types';
import { loadCart } from '../utils/storage';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: loadCart(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(
        (item) => item.id === action.payload.id && item.size === action.payload.size,
      );

      if (existing) {
        existing.count += action.payload.count;
        return;
      }

      state.items.push(action.payload);
    },
    removeItem(state, action: PayloadAction<{ id: number; size: string }>) {
      state.items = state.items.filter(
        (item) => !(item.id === action.payload.id && item.size === action.payload.size),
      );
    },
    clearCart(state) {
      state.items = [];
    },
    applyPriceChanges(state, action: PayloadAction<PriceChange[]>) {
      action.payload.forEach((change) => {
        state.items.forEach((item) => {
          if (item.id === change.id) {
            item.price = change.newPrice;
          }
        });
      });
    },
  },
});

export const { addItem, removeItem, clearCart, applyPriceChanges } = cartSlice.actions;
export default cartSlice.reducer;
