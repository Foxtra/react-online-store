import { useEffect } from 'react';
import { fetchTopSalesThunk } from '../store/topSalesSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { ErrorAlert } from './ErrorAlert';
import { Preloader } from './Preloader';
import { ProductCard } from './ProductCard';

export function TopSales() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.topSales);

  useEffect(() => {
    dispatch(fetchTopSalesThunk());
  }, [dispatch]);

  if (!loading && !error && items.length === 0) {
    return null;
  }

  return (
    <section className="top-sales">
      <h2 className="text-center">Хиты продаж!</h2>
      {loading ? <Preloader /> : null}
      {!loading && error ? (
        <ErrorAlert message={error} onRetry={() => dispatch(fetchTopSalesThunk())} />
      ) : null}
      {!loading && !error ? (
        <div className="row">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
