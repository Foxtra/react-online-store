import { useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ErrorAlert } from '../components/ErrorAlert';
import { Preloader } from '../components/Preloader';
import { applyPriceChanges, removeItem } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  checkCartPricesThunk,
  dismissPriceChanges,
  resetOrderStatus,
  setAddress,
  setAgreement,
  setOrderError,
  setPhone,
  submitOrderThunk,
} from '../store/orderSlice';
import { formatPrice } from '../utils/format';
import { isValidAddress, isValidPhone } from '../utils/phone';

export function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const order = useAppSelector((state) => state.order);
  const total = items.reduce((sum, item) => sum + item.price * item.count, 0);
  const busy = order.loading || order.checkingPrices;

  useEffect(() => {
    dispatch(resetOrderStatus());
  }, [dispatch]);

  const validateForm = () => {
    if (!isValidPhone(order.phone)) {
      dispatch(setOrderError('Укажите телефон в формате +7 и 10 цифр.'));
      return false;
    }

    if (!isValidAddress(order.address)) {
      dispatch(setOrderError('Укажите адрес доставки.'));
      return false;
    }

    if (!order.agreement) {
      dispatch(setOrderError('Необходимо согласие с правилами доставки.'));
      return false;
    }

    if (items.length === 0) {
      dispatch(setOrderError('Корзина пуста.'));
      return false;
    }

    return true;
  };

  const placeOrder = async () => {
    const result = await dispatch(checkCartPricesThunk());

    if (!checkCartPricesThunk.fulfilled.match(result) || result.payload.length > 0) {
      return;
    }

    dispatch(submitOrderThunk());
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    void placeOrder();
  };

  const handleRetry = () => {
    if (!validateForm()) {
      return;
    }

    void placeOrder();
  };

  const handleApplyNewPrices = () => {
    dispatch(applyPriceChanges(order.priceChanges));
  };

  const handleConfirmNewPrices = () => {
    dispatch(applyPriceChanges(order.priceChanges));
    dispatch(submitOrderThunk());
  };

  return (
    <>
      <section className="cart">
        <h2 className="text-center">Корзина</h2>
        {items.length === 0 && !order.success ? (
          <p className="empty-message">Корзина пуста</p>
        ) : null}
        {items.length > 0 ? (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Название</th>
                <th scope="col">Размер</th>
                <th scope="col">Кол-во</th>
                <th scope="col">Стоимость</th>
                <th scope="col">Итого</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={`${item.id}-${item.size}`}>
                  <td>{index + 1}</td>
                  <td>
                    <Link to={`/catalog/${item.id}.html`}>{item.title}</Link>
                  </td>
                  <td>{item.size}</td>
                  <td>{item.count}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>{formatPrice(item.price * item.count)}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => dispatch(removeItem({ id: item.id, size: item.size }))}
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan={5} className="text-right">
                  Общая стоимость
                </td>
                <td>{formatPrice(total)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        ) : null}
      </section>
      {order.success ? (
        <p className="success-message">Заказ успешно оформлен!</p>
      ) : null}
      {items.length > 0 ? (
        <section className="order">
          <h2 className="text-center">Оформить заказ</h2>
          <div className="card" style={{ maxWidth: '30rem', margin: '0 auto' }}>
            <form className="card-body" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input
                  className="form-control"
                  id="phone"
                  placeholder="Ваш телефон"
                  value={order.phone}
                  onChange={(event) => dispatch(setPhone(event.target.value))}
                />
              </div>
              <div className="form-group">
                <label htmlFor="address">Адрес доставки</label>
                <input
                  className="form-control"
                  id="address"
                  placeholder="Адрес доставки"
                  value={order.address}
                  onChange={(event) => dispatch(setAddress(event.target.value))}
                />
              </div>
              <div className="form-group form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="agreement"
                  checked={order.agreement}
                  onChange={(event) => dispatch(setAgreement(event.target.checked))}
                />
                <label className="form-check-label" htmlFor="agreement">
                  Согласен с правилами доставки
                </label>
              </div>
              {busy ? <Preloader /> : null}
              {order.error ? <ErrorAlert message={order.error} onRetry={handleRetry} /> : null}
              {order.priceChanges.length > 0 ? (
                <div className="price-warning">
                  <p>Цены на некоторые товары изменились:</p>
                  <ul>
                    {order.priceChanges.map((change) => (
                      <li key={change.id}>
                        {change.title}: {formatPrice(change.oldPrice)} → {formatPrice(change.newPrice)}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-outline-primary mr-2"
                    onClick={handleApplyNewPrices}
                  >
                    Обновить цены
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary mr-2"
                    onClick={handleConfirmNewPrices}
                  >
                    Оформить по новым ценам
                  </button>
                  <button
                    type="button"
                    className="btn btn-link"
                    onClick={() => dispatch(dismissPriceChanges())}
                  >
                    Отмена
                  </button>
                </div>
              ) : null}
              <button
                type="submit"
                className="btn btn-outline-secondary"
                disabled={busy || order.priceChanges.length > 0}
              >
                Оформить
              </button>
            </form>
          </div>
        </section>
      ) : null}
    </>
  );
}
