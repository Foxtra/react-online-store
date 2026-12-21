import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchTopSales } from '../api';
import type { CatalogItem } from '../types';
import { getErrorMessage } from '../utils/format';

interface TopSalesState {
  items: CatalogItem[];
  loading: boolean;
  error: string | null;
}

const initialState: TopSalesState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchTopSalesThunk = createAsyncThunk<
  CatalogItem[],
  void,
  { rejectValue: string }
>('topSales/fetch', async (_, { rejectWithValue }) => {
  try {
    return await fetchTopSales();
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const topSalesSlice = createSlice({
  name: 'topSales',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopSalesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopSalesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTopSalesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Не удалось загрузить хиты продаж.';
      });
  },
});

export default topSalesSlice.reducer;
