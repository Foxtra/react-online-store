import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ApiError, fetchProduct } from '../api';
import type { Product } from '../types';
import { getErrorMessage } from '../utils/format';

interface ProductState {
  item: Product | null;
  loading: boolean;
  error: string | null;
  notFound: boolean;
}

const initialState: ProductState = {
  item: null,
  loading: false,
  error: null,
  notFound: false,
};

export const fetchProductThunk = createAsyncThunk<
  Product,
  number,
  { rejectValue: { message: string; notFound: boolean } }
>('product/fetch', async (id, { rejectWithValue }) => {
  try {
    return await fetchProduct(id);
  } catch (error) {
    const notFound = error instanceof ApiError && error.status === 404;
    return rejectWithValue({
      message: getErrorMessage(error),
      notFound,
    });
  }
});

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    clearProduct(state) {
      state.item = null;
      state.loading = false;
      state.error = null;
      state.notFound = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.notFound = false;
        state.item = null;
      })
      .addCase(fetchProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.item = null;
        state.notFound = Boolean(action.payload?.notFound);
        state.error = action.payload?.notFound
          ? null
          : action.payload?.message || 'Не удалось загрузить товар.';
      });
  },
});

export const { clearProduct } = productSlice.actions;
export default productSlice.reducer;
