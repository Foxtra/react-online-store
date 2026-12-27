import { useGetItemsInfiniteQuery } from '../../store/shopApi';
import { getErrorMessage } from '../../utils/errors';
import { ErrorAlert } from '../ErrorAlert';
import { Preloader } from '../Preloader';
import { ProductCard } from '../ProductCard';

interface CatalogItemsProps {
  categoryId: number;
  query: string;
}

export function CatalogItems({ categoryId, query }: CatalogItemsProps) {
  const {
    currentData,
    error,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetItemsInfiniteQuery({ categoryId, q: query });

  if (!currentData && isFetching) {
    return <Preloader />;
  }

  if (!currentData && error) {
    return <ErrorAlert message={getErrorMessage(error)} onRetry={refetch} />;
  }

  const items = currentData?.pages.flat() ?? [];

  if (items.length === 0) {
    return (
      <p className="empty-message">
        {query ? 'По вашему запросу ничего не найдено' : 'В этой категории пока нет товаров'}
      </p>
    );
  }

  return (
    <>
      <div className="row">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
      {isFetchingNextPage ? <Preloader /> : null}
      {error && !isFetching ? (
        <ErrorAlert message={getErrorMessage(error)} onRetry={fetchNextPage} />
      ) : null}
      {hasNextPage ? (
        <div className="text-center">
          <button
            type="button"
            className="btn btn-outline-primary"
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}
          >
            Загрузить ещё
          </button>
        </div>
      ) : null}
    </>
  );
}
