import { useParams } from 'react-router-dom';
import { ErrorAlert } from '../../components/ErrorAlert';
import { Preloader } from '../../components/Preloader';
import { useGetProductQuery } from '../../store/shopApi';
import { getErrorMessage, isNotFoundError } from '../../utils/errors';
import { NotFoundPage } from '../NotFoundPage';
import { ProductProperties } from './ProductProperties';
import { ProductPurchase } from './ProductPurchase';

export function ProductPage() {
  const { id } = useParams();
  const productId = Number(id);
  const isInvalidId = !id || Number.isNaN(productId);

  const {
    currentData: item,
    error,
    isFetching,
    refetch,
  } = useGetProductQuery(productId, {
    skip: isInvalidId,
    // Цена и наличие размеров могли измениться с прошлого просмотра.
    refetchOnMountOrArgChange: true,
  });

  if (isInvalidId || isNotFoundError(error)) {
    return <NotFoundPage />;
  }

  if (isFetching) {
    return (
      <section className="catalog-item">
        <Preloader />
      </section>
    );
  }

  if (error) {
    return (
      <section className="catalog-item">
        <ErrorAlert message={getErrorMessage(error)} onRetry={refetch} />
      </section>
    );
  }

  if (!item) {
    return null;
  }

  return (
    <section className="catalog-item">
      <h2 className="text-center">{item.title}</h2>
      <div className="row">
        <div className="col-5">
          <img src={item.images[0] || ''} className="img-fluid" alt={item.title} />
        </div>
        <div className="col-7">
          <ProductProperties product={item} />
          <ProductPurchase key={item.id} product={item} />
        </div>
      </div>
    </section>
  );
}
