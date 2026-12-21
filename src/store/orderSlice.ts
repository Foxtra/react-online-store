import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchProduct, submitOrder } from '../api';
import type { PriceChange } from '../types';
import { getErrorMessage } from '../utils/format';
import { normalizePhone } from '../utils/phone';
import { clearOrderDraft, loadOrderDraft, saveOrderDraft } from '../utils/storage';
import { applyPriceChanges, clearCart } from './cartSlice';
import type { RootState } from './store';

interface OrderState {
  phone: string;
  address: string;
  agreement: boolean;
  loading: boolean;
  checkingPrices: boolean;
  error: string | null;
  success: boolean;
  priceChanges: PriceChange[];
}

const draft = loadOrderDraft();

const initialState: OrderState = {
  phone: draft.phone,
  address: draft.address,
  agreement: false,
  loading: false,
  checkingPrices: false,
  error: null,
  success: false,
  priceChanges: [],
};

export const checkCartPricesThunk = createAsyncThunk<
  PriceChange[],
  void,
  { rejectValue: string; state: RootState }
>('order/checkPrices', async (_, { getState, rejectWithValue }) => {
  try {
    const { items } = getState().cart;
    const uniqueIds = [...new Set(items.map((item) => item.id))];
    const products = await Promise.all(uniqueIds.map((id) => fetchProduct(id)));
    const priceById = new Map(products.map((product) => [product.id, product.price]));
    const changes: PriceChange[] = [];

    items.forEach((item) => {
      const currentPrice = priceById.get(item.id);
      if (currentPrice !== undefined && currentPrice !== item.price) {
        const alreadyAdded = changes.some((change) => change.id === item.id);
        if (!alreadyAdded) {
          changes.push({
            id: item.id,
            title: item.title,
            oldPrice: item.price,
            newPrice: currentPrice,
          });
        }
      }
    });

    return changes;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const submitOrderThunk = createAsyncThunk<
  void,
  void,
  { rejectValue: string; state: RootState }
>('order/submit', async (_, { getState, dispatch, rejectWithValue }) => {
  try {
    const { cart, order } = getState();
    const phone = normalizePhone(order.phone);

    if (!phone) {
      return rejectWithValue('Укажите телефон в формате +7 и 10 цифр.');
    }

    await submitOrder({
      owner: {
        phone,
        address: order.address.trim(),
      },
      items: cart.items.map((item) => ({
        id: item.id,
        price: item.price,
        count: item.count,
      })),
    });

    dispatch(clearCart());
    clearOrderDraft();
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setPhone(state, action: PayloadAction<string>) {
      state.phone = action.payload;
      saveOrderDraft({ phone: state.phone, address: state.address });
    },
    setAddress(state, action: PayloadAction<string>) {
      state.address = action.payload;
      saveOrderDraft({ phone: state.phone, address: state.address });
    },
    setAgreement(state, action: PayloadAction<boolean>) {
      state.agreement = action.payload;
    },
    setOrderError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    dismissPriceChanges(state) {
      state.priceChanges = [];
    },
    resetOrderStatus(state) {
      state.loading = false;
      state.checkingPrices = false;
      state.error = null;
      state.success = false;
      state.priceChanges = [];
      state.agreement = false;
    },
    clearOrderForm(state) {
      state.phone = '';
      state.address = '';
      state.agreement = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkCartPricesThunk.pending, (state) => {
        state.checkingPrices = true;
        state.error = null;
        state.success = false;
      })
      .addCase(checkCartPricesThunk.fulfilled, (state, action) => {
        state.checkingPrices = false;
        state.priceChanges = action.payload;
      })
      .addCase(checkCartPricesThunk.rejected, (state, action) => {
        state.checkingPrices = false;
        state.error = action.payload || 'Не удалось проверить цены.';
      })
      .addCase(submitOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(submitOrderThunk.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.priceChanges = [];
        state.phone = '';
        state.address = '';
        state.agreement = false;
      })
      .addCase(submitOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Не удалось оформить заказ.';
      })
      .addCase(applyPriceChanges, (state) => {
        state.priceChanges = [];
      });
  },
});

export const {
  setPhone,
  setAddress,
  setAgreement,
  setOrderError,
  dismissPriceChanges,
  resetOrderStatus,
  clearOrderForm,
} = orderSlice.actions;
export default orderSlice.reducer;
