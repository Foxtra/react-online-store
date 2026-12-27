import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import type { Product } from '../../types';
import { QuantityPicker } from './QuantityPicker';

interface ProductPurchaseProps {
  product: Product;
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [count, setCount] = useState(1);

  const availableSizes = product.sizes.filter((size) => size.available);

  if (availableSizes.length === 0) {
    return <p className="text-center">Размеры в наличии:</p>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      return;
    }

    dispatch(
      addItem({
        id: product.id,
        title: product.title,
        size: selectedSize,
        count,
        price: product.price,
      }),
    );
    navigate('/cart.html');
  };

  return (
    <>
      <div className="text-center">
        <p>
          Размеры в наличии:{' '}
          {availableSizes.map(({ size }) => (
            <button
              type="button"
              key={size}
              className={`catalog-item-size${selectedSize === size ? ' selected' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </p>
        {!selectedSize ? <p className="size-hint">Выберите размер</p> : null}
        <QuantityPicker value={count} onChange={setCount} />
      </div>
      <button
        type="button"
        className="btn btn-danger btn-block btn-lg"
        disabled={!selectedSize}
        onClick={handleAddToCart}
      >
        В корзину
      </button>
    </>
  );
}
