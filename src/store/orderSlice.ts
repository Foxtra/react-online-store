import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { formatPhone } from '../utils/phone';
import { loadOrderDraft, saveOrderDraft } from '../utils/storage';
import { shopApi } from './shopApi';

interface OrderState {
  phone: string;
  address: string;
  agreement: boolean;
  success: boolean;
}

const draft = loadOrderDraft();

const initialState: OrderState = {
  phone: formatPhone(draft.phone),
  address: draft.address,
  agreement: false,
  success: false,
};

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
    resetOrderStatus(state) {
      state.success = false;
      state.agreement = false;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(shopApi.endpoints.submitOrder.matchFulfilled, (state) => {
      state.phone = '';
      state.address = '';
      state.agreement = false;
      state.success = true;
    });
  },
});

export const { setPhone, setAddress, setAgreement, resetOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;
