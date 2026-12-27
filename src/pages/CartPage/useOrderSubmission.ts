import { applyPriceChanges } from '../../store/cartSlice';
import { selectCartItems } from '../../store/cartSelectors';
import { useAppDispatch, useAppStore } from '../../store/hooks';
import { selectOrderAddress, selectOrderPhone } from '../../store/orderSelectors';
import { useCheckCartPricesMutation, useSubmitOrderMutation } from '../../store/shopApi';
import type { PriceChange } from '../../types';
import { normalizePhone } from '../../utils/phone';

const NO_CHANGES: PriceChange[] = [];

/** Оформление заказа: сверка цен с сервером, подтверждение новых цен, отправка. */
export function useOrderSubmission() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const [checkPrices, priceCheck] = useCheckCartPricesMutation();
  const [submitOrder, submission] = useSubmitOrderMutation();

  const priceChanges = priceCheck.data ?? NO_CHANGES;

  const submit = async () => {
    // Состояние читается в момент отправки: цены могли обновиться после рендера.
    const state = store.getState();
    const phone = normalizePhone(selectOrderPhone(state));

    if (!phone) {
      return;
    }

    await submitOrder({
      owner: { phone, address: selectOrderAddress(state).trim() },
      items: selectCartItems(state).map(({ id, price, count }) => ({ id, price, count })),
    });
  };

  const placeOrder = async () => {
    submission.reset();
    const { data: changes } = await checkPrices(selectCartItems(store.getState()));

    if (changes?.length === 0) {
      await submit();
    }
  };

  const acceptPrices = () => {
    dispatch(applyPriceChanges(priceChanges));
    priceCheck.reset();
  };

  const acceptPricesAndSubmit = async () => {
    acceptPrices();
    await submit();
  };

  return {
    busy: priceCheck.isLoading || submission.isLoading,
    error: priceCheck.error ?? submission.error,
    priceChanges,
    placeOrder,
    acceptPrices,
    acceptPricesAndSubmit,
    dismissPriceChanges: priceCheck.reset,
  };
}
