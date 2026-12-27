import { useGetCategoriesQuery } from '../../store/shopApi';
import { getErrorMessage } from '../../utils/errors';
import { ErrorAlert } from '../ErrorAlert';
import { Preloader } from '../Preloader';
import { ALL_CATEGORY } from './constants';

interface CatalogCategoriesProps {
  selectedId: number;
  onSelect: (categoryId: number) => void;
}

export function CatalogCategories({ selectedId, onSelect }: CatalogCategoriesProps) {
  const { data: categories = [], isFetching, error, refetch } = useGetCategoriesQuery();

  if (isFetching) {
    return <Preloader />;
  }

  if (error) {
    return <ErrorAlert message={getErrorMessage(error)} onRetry={refetch} />;
  }

  return (
    <ul className="catalog-categories nav justify-content-center">
      {[ALL_CATEGORY, ...categories].map((category) => (
        <li className="nav-item" key={category.id}>
          <a
            className={`nav-link${selectedId === category.id ? ' active' : ''}`}
            href="#"
            onClick={(event) => {
              event.preventDefault();
              onSelect(category.id);
            }}
          >
            {category.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
