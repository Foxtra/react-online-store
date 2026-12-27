import { Link } from 'react-router-dom';
import { removeItem } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils/format';

interface CartTableProps {
  items: CartItem[];
  total: number;
}

export function CartTable({ items, total }: CartTableProps) {
  const dispatch = useAppDispatch();

  return (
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
  );
}
