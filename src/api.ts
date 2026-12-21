import type { CatalogItem, Category, OrderPayload, Product } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new ApiError(
      'Не удалось связаться с сервером. Проверьте интернет-соединение.',
      0,
    );
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('Данные не найдены.', 404);
    }

    throw new ApiError('Сервер вернул ошибку. Попробуйте ещё раз.', response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function fetchTopSales(): Promise<CatalogItem[]> {
  return request<CatalogItem[]>('/api/top-sales');
}

export function fetchCategories(): Promise<Category[]> {
  return request<Category[]>('/api/categories');
}

export interface ItemsQuery {
  categoryId?: number | null;
  offset?: number;
  q?: string;
}

export function fetchItems(query: ItemsQuery = {}): Promise<CatalogItem[]> {
  const params = new URLSearchParams();

  if (query.categoryId) {
    params.set('categoryId', String(query.categoryId));
  }

  if (query.offset) {
    params.set('offset', String(query.offset));
  }

  if (query.q) {
    params.set('q', query.q);
  }

  const suffix = params.toString() ? `?${params.toString()}` : '';
  return request<CatalogItem[]>(`/api/items${suffix}`);
}

export function fetchProduct(id: number): Promise<Product> {
  return request<Product>(`/api/items/${id}`);
}

export function submitOrder(payload: OrderPayload): Promise<void> {
  return request<void>('/api/order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}
