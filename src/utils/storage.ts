import type { CartItem, OrderOwner } from '../types';

const CART_KEY = 'bosa-noga-cart';
const ORDER_DRAFT_KEY = 'bosa-noga-order-draft';

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function loadOrderDraft(): OrderOwner {
  try {
    const raw = sessionStorage.getItem(ORDER_DRAFT_KEY);
    if (!raw) {
      return { phone: '', address: '' };
    }

    const parsed = JSON.parse(raw) as OrderOwner;
    return {
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
    };
  } catch {
    return { phone: '', address: '' };
  }
}

export function saveOrderDraft(draft: OrderOwner): void {
  sessionStorage.setItem(ORDER_DRAFT_KEY, JSON.stringify(draft));
}

export function clearOrderDraft(): void {
  sessionStorage.removeItem(ORDER_DRAFT_KEY);
}
