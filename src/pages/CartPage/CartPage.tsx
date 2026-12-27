import { useEffect } from 'react';
import { selectCartItems, selectCartTotal } from '../../store/cartSelectors';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectOrderSuccess } from '../../store/orderSelectors';
import { resetOrderStatus } from '../../store/orderSlice';
import { CartTable } from './CartTable';
import { OrderForm } from './OrderForm';

export function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const success = useAppSelector(selectOrderSuccess);

  useEffect(() => {
    dispatch(resetOrderStatus());
  }, [dispatch]);

  const hasItems = items.length > 0;

  return (
    <>
      <section className="cart">
        <h2 className="text-center">Корзина</h2>
        {!hasItems && !success ? <p className="empty-message">Корзина пуста</p> : null}
        {hasItems ? <CartTable items={items} total={total} /> : null}
      </section>
      {success ? (
        <p className="success-message" role="status">
          Заказ успешно оформлен!
        </p>
      ) : null}
      {hasItems ? <OrderForm /> : null}
    </>
  );
}
