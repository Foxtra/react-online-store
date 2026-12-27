import type { PriceChange } from '../../types';
import { formatPrice } from '../../utils/format';

interface PriceChangesNoticeProps {
  changes: PriceChange[];
  onAccept: () => void;
  onAcceptAndSubmit: () => void;
  onDismiss: () => void;
}

export function PriceChangesNotice({
  changes,
  onAccept,
  onAcceptAndSubmit,
  onDismiss,
}: PriceChangesNoticeProps) {
  return (
    <div className="price-warning">
      <p>Цены на некоторые товары изменились:</p>
      <ul>
        {changes.map((change) => (
          <li key={change.id}>
            {change.title}: {formatPrice(change.oldPrice)} → {formatPrice(change.newPrice)}
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-outline-primary mr-2" onClick={onAccept}>
        Обновить цены
      </button>
      <button type="button" className="btn btn-outline-secondary mr-2" onClick={onAcceptAndSubmit}>
        Оформить по новым ценам
      </button>
      <button type="button" className="btn btn-link" onClick={onDismiss}>
        Отмена
      </button>
    </div>
  );
}
