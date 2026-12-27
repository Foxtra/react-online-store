import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import cartReducer, { addItem, applyPriceChanges, removeItem } from './cartSlice';
import orderReducer from './orderSlice';
import { shopApi } from './shopApi';
import { clearOrderDraft, saveCart } from '../utils/storage';

const listenerMiddleware = createListenerMiddleware();

export const store = configureStore({
  reducer: {
    [shopApi.reducerPath]: shopApi.reducer,
    cart: cartReducer,
    order: orderReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(shopApi.middleware),
});

const isOrderSubmitted = shopApi.endpoints.submitOrder.matchFulfilled;

listenerMiddleware.startListening({
  matcher: isAnyOf(addItem, removeItem, applyPriceChanges, isOrderSubmitted),
  effect: (_action, api) => {
    const state = api.getState() as { cart: ReturnType<typeof cartReducer> };
    saveCart(state.cart.items);
  },
});

listenerMiddleware.startListening({
  matcher: isOrderSubmitted,
  effect: () => clearOrderDraft(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
