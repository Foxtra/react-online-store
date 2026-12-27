import type { RootState } from './store';

export const selectOrderPhone = (state: RootState) => state.order.phone;

export const selectOrderAddress = (state: RootState) => state.order.address;

export const selectOrderAgreement = (state: RootState) => state.order.agreement;

export const selectOrderSuccess = (state: RootState) => state.order.success;
