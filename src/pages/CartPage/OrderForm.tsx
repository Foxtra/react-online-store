import { useState } from 'react';
import type { FormEvent } from 'react';
import { ErrorAlert } from '../../components/ErrorAlert';
import { Preloader } from '../../components/Preloader';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  selectOrderAddress,
  selectOrderAgreement,
  selectOrderPhone,
} from '../../store/orderSelectors';
import { setAddress, setAgreement, setPhone } from '../../store/orderSlice';
import { getErrorMessage } from '../../utils/errors';
import { isValidAddress, isValidPhone, PHONE_FORMAT } from '../../utils/phone';
import { PhoneInput } from './PhoneInput';
import { PriceChangesNotice } from './PriceChangesNotice';
import { useOrderSubmission } from './useOrderSubmission';

export function OrderForm() {
  const dispatch = useAppDispatch();
  const phone = useAppSelector(selectOrderPhone);
  const address = useAppSelector(selectOrderAddress);
  const agreement = useAppSelector(selectOrderAgreement);
  const [validationError, setValidationError] = useState<string | null>(null);
  const {
    busy,
    error,
    priceChanges,
    placeOrder,
    acceptPrices,
    acceptPricesAndSubmit,
    dismissPriceChanges,
  } = useOrderSubmission();

  const getValidationError = () => {
    if (!isValidPhone(phone)) {
      return `Укажите телефон полностью в формате ${PHONE_FORMAT}.`;
    }

    if (!isValidAddress(address)) {
      return 'Укажите адрес доставки.';
    }

    if (!agreement) {
      return 'Необходимо согласие с правилами доставки.';
    }

    return null;
  };

  const validateAndRun = (action: () => Promise<void>) => {
    const nextError = getValidationError();
    setValidationError(nextError);

    if (!nextError) {
      void action();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    validateAndRun(placeOrder);
  };

  const showRequestError = !validationError && !busy && error !== undefined;

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>
      <div className="card order-card">
        <form className="card-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="phone">Телефон</label>
            <PhoneInput id="phone" value={phone} onChange={(value) => dispatch(setPhone(value))} />
          </div>
          <div className="form-group">
            <label htmlFor="address">Адрес доставки</label>
            <input
              className="form-control"
              id="address"
              placeholder="Адрес доставки"
              value={address}
              onChange={(event) => dispatch(setAddress(event.target.value))}
            />
          </div>
          <div className="form-group form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="agreement"
              checked={agreement}
              onChange={(event) => dispatch(setAgreement(event.target.checked))}
            />
            <label className="form-check-label" htmlFor="agreement">
              Согласен с правилами доставки
            </label>
          </div>
          {busy ? <Preloader /> : null}
          {validationError ? <ErrorAlert message={validationError} /> : null}
          {showRequestError ? (
            <ErrorAlert
              message={getErrorMessage(error)}
              onRetry={() => validateAndRun(placeOrder)}
            />
          ) : null}
          {priceChanges.length > 0 ? (
            <PriceChangesNotice
              changes={priceChanges}
              onAccept={acceptPrices}
              onAcceptAndSubmit={() => validateAndRun(acceptPricesAndSubmit)}
              onDismiss={dismissPriceChanges}
            />
          ) : null}
          <button
            type="submit"
            className="btn btn-outline-secondary"
            disabled={busy || priceChanges.length > 0}
          >
            Оформить
          </button>
        </form>
      </div>
    </section>
  );
}
