import type { ReactNode } from 'react';
import { useGetTopSalesQuery } from '../store/shopApi';
import { getErrorMessage } from '../utils/errors';
import { ErrorAlert } from './ErrorAlert';
import { Preloader } from './Preloader';
import { ProductCard } from './ProductCard';

function TopSalesLayout({ children }: { children: ReactNode }) {
  return (
    <section className="top-sales">
      <h2 className="text-center">Хиты продаж!</h2>
      {children}
    </section>
  );
}

export function TopSales() {
  const { data: items, isFetching, error, refetch } = useGetTopSalesQuery();

  if (isFetching) {
    return (
      <TopSalesLayout>
        <Preloader />
      </TopSalesLayout>
    );
  }

  if (error) {
    return (
      <TopSalesLayout>
        <ErrorAlert message={getErrorMessage(error)} onRetry={refetch} />
      </TopSalesLayout>
    );
  }

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <TopSalesLayout>
      <div className="row">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </TopSalesLayout>
  );
}
