export interface Category {
  id: number;
  title: string;
}

export interface CatalogItem {
  id: number;
  category: number;
  title: string;
  price: number;
  images: string[];
}

export interface ProductSize {
  size: string;
  available: boolean;
}

export interface Product extends CatalogItem {
  sku?: string;
  manufacturer?: string;
  color?: string;
  material?: string;
  reason?: string;
  season?: string;
  heelSize?: string;
  oldPrice?: number;
  sizes: ProductSize[];
}

export interface CartItem {
  id: number;
  title: string;
  size: string;
  count: number;
  price: number;
}

export interface OrderOwner {
  phone: string;
  address: string;
}

export interface OrderPayload {
  owner: OrderOwner;
  items: Array<{
    id: number;
    price: number;
    count: number;
  }>;
}

export interface PriceChange {
  id: number;
  title: string;
  oldPrice: number;
  newPrice: number;
}

export interface RequestState {
  loading: boolean;
  error: string | null;
}
