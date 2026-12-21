import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ErrorAlert } from '../components/ErrorAlert';
import { Preloader } from '../components/Preloader';
import { addItem } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { clearProduct, fetchProductThunk } from '../store/productSlice';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { item, loading, error, notFound } = useAppSelector((state) => state.product);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [count, setCount] = useState(1);
  const [activeProductId, setActiveProductId] = useState(id);

  const productId = Number(id);
  const isInvalidId = !id || Number.isNaN(productId);

  if (activeProductId !== id) {
    setActiveProductId(id);
    setSelectedSize(null);
    setCount(1);
  }

  useEffect(() => {
    if (isInvalidId) {
      return undefined;
    }

    dispatch(fetchProductThunk(productId));

    return () => {
      dispatch(clearProduct());
    };
  }, [dispatch, isInvalidId, productId]);

  if (isInvalidId || notFound) {
    return <NotFoundPage />;
  }

  const availableSizes = item?.sizes.filter((size) => size.available) ?? [];
  const canBuy = availableSizes.length > 0 && selectedSize !== null;

  const handleAddToCart = () => {
    if (!item || !selectedSize) {
      return;
    }

    dispatch(
      addItem({
        id: item.id,
        title: item.title,
        size: selectedSize,
        count,
        price: item.price,
      }),
    );
    navigate('/cart.html');
  };

  return (
    <section className="catalog-item">
      {loading ? <Preloader /> : null}
      {!loading && error ? (
        <ErrorAlert
          message={error}
          onRetry={() => dispatch(fetchProductThunk(productId))}
        />
      ) : null}
      {!loading && item ? (
        <>
          <h2 className="text-center">{item.title}</h2>
          <div className="row">
            <div className="col-5">
              <img src={item.images[0] || ''} className="img-fluid" alt={item.title} />
            </div>
            <div className="col-7">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <td>Артикул</td>
                    <td>{item.sku || ''}</td>
                  </tr>
                  <tr>
                    <td>Производитель</td>
                    <td>{item.manufacturer || ''}</td>
                  </tr>
                  <tr>
                    <td>Цвет</td>
                    <td>{item.color || ''}</td>
                  </tr>
                  <tr>
                    <td>Материалы</td>
                    <td>{item.material || ''}</td>
                  </tr>
                  <tr>
                    <td>Сезон</td>
                    <td>{item.season || ''}</td>
                  </tr>
                  <tr>
                    <td>Повод</td>
                    <td>{item.reason || ''}</td>
                  </tr>
                </tbody>
              </table>
              <div className="text-center">
                <p>
                  Размеры в наличии:{' '}
                  {availableSizes.map((size) => (
                    <button
                      type="button"
                      key={size.size}
                      className={`catalog-item-size${selectedSize === size.size ? ' selected' : ''}`}
                      onClick={() => setSelectedSize(size.size)}
                    >
                      {size.size}
                    </button>
                  ))}
                </p>
                {availableSizes.length > 0 && !selectedSize ? (
                  <p className="size-hint">Выберите размер</p>
                ) : null}
                {availableSizes.length > 0 ? (
                  <p>
                    Количество:{' '}
                    <span className="btn-group btn-group-sm pl-2">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setCount((value) => Math.max(1, value - 1))}
                      >
                        -
                      </button>
                      <span className="btn btn-outline-primary">{count}</span>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setCount((value) => Math.min(10, value + 1))}
                      >
                        +
                      </button>
                    </span>
                  </p>
                ) : null}
              </div>
              {availableSizes.length > 0 ? (
                <button
                  type="button"
                  className="btn btn-danger btn-block btn-lg"
                  disabled={!canBuy}
                  onClick={handleAddToCart}
                >
                  В корзину
                </button>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
