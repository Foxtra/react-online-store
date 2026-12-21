import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import cartReducer, { addItem, applyPriceChanges, clearCart, removeItem } from './cartSlice';
import catalogReducer from './catalogSlice';
import orderReducer from './orderSlice';
import productReducer from './productSlice';
import topSalesReducer from './topSalesSlice';
import { saveCart } from '../utils/storage';

const listenerMiddleware = createListenerMiddleware();

export const store = configureStore({
  reducer: {
    topSales: topSalesReducer,
    catalog: catalogReducer,
    product: productReducer,
    cart: cartReducer,
    order: orderReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

listenerMiddleware.startListening({
  matcher: isAnyOf(addItem, removeItem, clearCart, applyPriceChanges),
  effect: (_action, api) => {
    const state = api.getState() as { cart: { items: ReturnType<typeof cartReducer>['items'] } };
    saveCart(state.cart.items);
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
