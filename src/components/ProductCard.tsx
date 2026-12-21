import { Link } from 'react-router-dom';
import type { CatalogItem } from '../types';
import { formatPrice } from '../utils/format';

interface ProductCardProps {
  item: CatalogItem;
  catalogCard?: boolean;
}

export function ProductCard({ item, catalogCard = false }: ProductCardProps) {
  const image = item.images[0] || '';

  return (
    <div className="col-4">
      <div className={catalogCard ? 'card catalog-item-card' : 'card'}>
        <img src={image} className="card-img-top img-fluid" alt={item.title} />
        <div className="card-body">
          <p className="card-text">{item.title}</p>
          <p className="card-text">{formatPrice(item.price)}</p>
          <Link to={`/catalog/${item.id}.html`} className="btn btn-outline-primary">
            Заказать
          </Link>
        </div>
      </div>
    </div>
  );
}
