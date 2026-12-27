import { Link } from 'react-router-dom';
import type { CatalogItem } from '../types';
import { formatPrice } from '../utils/format';

interface ProductCardProps {
  item: CatalogItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const image = item.images[0] || '';

  return (
    <div className="col-4 product-card-col">
      <div className="card product-card">
        <img src={image} className="card-img-top product-card-img" alt={item.title} />
        <div className="card-body product-card-body">
          <p className="card-text product-card-title">{item.title}</p>
          <p className="card-text product-card-price">{formatPrice(item.price)}</p>
          <Link to={`/catalog/${item.id}.html`} className="btn btn-outline-primary">
            Заказать
          </Link>
        </div>
      </div>
    </div>
  );
}
