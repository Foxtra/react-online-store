import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, PriceChange } from '../types';
import { loadCart } from '../utils/storage';
import { shopApi } from './shopApi';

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
    applyPriceChanges(
      state,
      action: PayloadAction<ReadonlyArray<Pick<PriceChange, 'id' | 'newPrice'>>>,
    ) {
      const priceById = new Map<number, number>();

      for (const { id, newPrice } of action.payload) {
        if (Number.isFinite(newPrice) && newPrice >= 0) {
          priceById.set(id, newPrice);
        }
      }

      for (const item of state.items) {
        const newPrice = priceById.get(item.id);

        if (newPrice !== undefined) {
          item.price = newPrice;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(shopApi.endpoints.submitOrder.matchFulfilled, (state) => {
      state.items = [];
    });
  },
});

export const { addItem, removeItem, applyPriceChanges } = cartSlice.actions;
export default cartSlice.reducer;
