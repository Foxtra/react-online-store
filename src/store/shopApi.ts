import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type {
  CartItem,
  CatalogItem,
  Category,
  OrderPayload,
  PriceChange,
  Product,
} from '../types';
import { findPriceChanges } from '../utils/prices';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';
const PAGE_SIZE = 6;

export interface ItemsFilter {
  categoryId: number;
  q: string;
}

export const shopApi = createApi({
  reducerPath: 'shopApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  endpoints: (build) => ({
    getTopSales: build.query<CatalogItem[], void>({
      query: () => '/api/top-sales',
    }),
    getCategories: build.query<Category[], void>({
      query: () => '/api/categories',
    }),
    getItems: build.infiniteQuery<CatalogItem[], ItemsFilter, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage, _allPages, lastOffset) =>
          lastPage.length === PAGE_SIZE ? lastOffset + PAGE_SIZE : undefined,
      },
      query: ({ queryArg: { categoryId, q }, pageParam: offset }) => ({
        url: '/api/items',
        params: {
          categoryId: categoryId || undefined,
          offset: offset || undefined,
          q: q || undefined,
        },
      }),
      // По ТЗ смена категории удаляет загруженные товары и делает новый запрос.
      keepUnusedDataFor: 0,
    }),
    getProduct: build.query<Product, number>({
      query: (id) => `/api/items/${id}`,
    }),
    // Mutation, а не query: проверка запускается по действию пользователя,
    // и ей всегда нужны свежие цены, а не данные из кеша.
    checkCartPrices: build.mutation<PriceChange[], CartItem[]>({
      queryFn: async (items, _api, _extraOptions, baseQuery) => {
        const uniqueIds = [...new Set(items.map((item) => item.id))];
        const results = await Promise.all(uniqueIds.map((id) => baseQuery(`/api/items/${id}`)));
        const products: Product[] = [];

        for (const { data, error } of results) {
          if (error) {
            return { error: error as FetchBaseQueryError };
          }

          products.push(data as Product);
        }

        return { data: findPriceChanges(items, products) };
      },
    }),
    submitOrder: build.mutation<void, OrderPayload>({
      query: (body) => ({
        url: '/api/order',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetTopSalesQuery,
  useGetCategoriesQuery,
  useGetItemsInfiniteQuery,
  useGetProductQuery,
  useCheckCartPricesMutation,
  useSubmitOrderMutation,
} = shopApi;
