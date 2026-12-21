import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchCategories, fetchItems } from '../api';
import type { CatalogItem, Category } from '../types';
import { getErrorMessage } from '../utils/format';
import type { RootState } from './store';

const PAGE_SIZE = 6;
const ALL_CATEGORY: Category = { id: 0, title: 'Все' };

interface CatalogState {
  categories: Category[];
  categoriesLoading: boolean;
  categoriesError: string | null;
  selectedCategoryId: number;
  query: string;
  items: CatalogItem[];
  itemsLoading: boolean;
  itemsError: string | null;
  moreLoading: boolean;
  moreError: string | null;
  hasMore: boolean;
}

const initialState: CatalogState = {
  categories: [ALL_CATEGORY],
  categoriesLoading: false,
  categoriesError: null,
  selectedCategoryId: 0,
  query: '',
  items: [],
  itemsLoading: false,
  itemsError: null,
  moreLoading: false,
  moreError: null,
  hasMore: false,
};

export const fetchCategoriesThunk = createAsyncThunk<
  Category[],
  void,
  { rejectValue: string }
>('catalog/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const categories = await fetchCategories();
    return [ALL_CATEGORY, ...categories];
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchCatalogItemsThunk = createAsyncThunk<
  CatalogItem[],
  void,
  { rejectValue: string; state: RootState }
>('catalog/fetchItems', async (_, { getState, rejectWithValue }) => {
  try {
    const { selectedCategoryId, query } = getState().catalog;
    return await fetchItems({
      categoryId: selectedCategoryId,
      q: query,
      offset: 0,
    });
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchMoreCatalogItemsThunk = createAsyncThunk<
  CatalogItem[],
  void,
  { rejectValue: string; state: RootState }
>('catalog/fetchMoreItems', async (_, { getState, rejectWithValue }) => {
  try {
    const { selectedCategoryId, query, items } = getState().catalog;
    return await fetchItems({
      categoryId: selectedCategoryId,
      q: query,
      offset: items.length,
    });
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<number>) {
      state.selectedCategoryId = action.payload;
      state.items = [];
      state.hasMore = false;
      state.itemsError = null;
      state.moreError = null;
    },
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    resetCatalogFilters(state, action: PayloadAction<string | undefined>) {
      state.selectedCategoryId = 0;
      state.query = action.payload ?? '';
      state.items = [];
      state.hasMore = false;
      state.itemsError = null;
      state.moreError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoriesThunk.pending, (state) => {
        state.categoriesLoading = true;
        state.categoriesError = null;
      })
      .addCase(fetchCategoriesThunk.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategoriesThunk.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.categoriesError = action.payload || 'Не удалось загрузить категории.';
      })
      .addCase(fetchCatalogItemsThunk.pending, (state) => {
        state.itemsLoading = true;
        state.itemsError = null;
        state.moreError = null;
      })
      .addCase(fetchCatalogItemsThunk.fulfilled, (state, action) => {
        state.itemsLoading = false;
        state.items = action.payload;
        state.hasMore = action.payload.length === PAGE_SIZE;
      })
      .addCase(fetchCatalogItemsThunk.rejected, (state, action) => {
        state.itemsLoading = false;
        state.items = [];
        state.hasMore = false;
        state.itemsError = action.payload || 'Не удалось загрузить каталог.';
      })
      .addCase(fetchMoreCatalogItemsThunk.pending, (state) => {
        state.moreLoading = true;
        state.moreError = null;
      })
      .addCase(fetchMoreCatalogItemsThunk.fulfilled, (state, action) => {
        state.moreLoading = false;
        state.items = [...state.items, ...action.payload];
        state.hasMore = action.payload.length === PAGE_SIZE;
      })
      .addCase(fetchMoreCatalogItemsThunk.rejected, (state, action) => {
        state.moreLoading = false;
        state.moreError = action.payload || 'Не удалось загрузить ещё товары.';
      });
  },
});

export const { setCategory, setQuery, resetCatalogFilters } = catalogSlice.actions;
export default catalogSlice.reducer;
