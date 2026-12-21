import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  fetchCatalogItemsThunk,
  fetchCategoriesThunk,
  fetchMoreCatalogItemsThunk,
  setCategory,
} from '../store/catalogSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { ErrorAlert } from './ErrorAlert';
import { Preloader } from './Preloader';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  showSearch?: boolean;
  initialQuery?: string;
}

export function CatalogSection({ showSearch = false, initialQuery = '' }: CatalogSectionProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    categories,
    categoriesLoading,
    categoriesError,
    selectedCategoryId,
    items,
    itemsLoading,
    itemsError,
    moreLoading,
    moreError,
    hasMore,
    query,
  } = useAppSelector((state) => state.catalog);
  const [searchValue, setSearchValue] = useState(initialQuery);

  const handleCategoryClick = (categoryId: number) => {
    if (categoryId === selectedCategoryId) {
      return;
    }

    dispatch(setCategory(categoryId));
    dispatch(fetchCatalogItemsThunk());
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextQuery = searchValue.trim();
    navigate(nextQuery ? `/catalog.html?q=${encodeURIComponent(nextQuery)}` : '/catalog.html');
  };

  const loading = categoriesLoading || itemsLoading;
  const showEmpty = !loading && !itemsError && items.length === 0;

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>
      {showSearch ? (
        <form className="catalog-search-form form-inline" onSubmit={handleSearchSubmit}>
          <input
            className="form-control"
            placeholder="Поиск"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </form>
      ) : null}
      {categoriesError ? (
        <ErrorAlert
          message={categoriesError}
          onRetry={() => dispatch(fetchCategoriesThunk())}
        />
      ) : (
        <ul className="catalog-categories nav justify-content-center">
          {categories.map((category) => (
            <li className="nav-item" key={category.id}>
              <a
                className={`nav-link${selectedCategoryId === category.id ? ' active' : ''}`}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  handleCategoryClick(category.id);
                }}
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      )}
      {loading ? <Preloader /> : null}
      {!loading && itemsError ? (
        <ErrorAlert
          message={itemsError}
          onRetry={() => dispatch(fetchCatalogItemsThunk())}
        />
      ) : null}
      {!loading && !itemsError ? (
        <>
          {showEmpty ? (
            <p className="empty-message">
              {query
                ? 'По вашему запросу ничего не найдено'
                : 'В этой категории пока нет товаров'}
            </p>
          ) : (
            <div className="row">
              {items.map((item) => (
                <ProductCard key={item.id} item={item} catalogCard />
              ))}
            </div>
          )}
          {moreLoading ? <Preloader /> : null}
          {moreError ? (
            <ErrorAlert
              message={moreError}
              onRetry={() => dispatch(fetchMoreCatalogItemsThunk())}
            />
          ) : null}
          {hasMore ? (
            <div className="text-center">
              <button
                type="button"
                className="btn btn-outline-primary"
                disabled={moreLoading}
                onClick={() => dispatch(fetchMoreCatalogItemsThunk())}
              >
                Загрузить ещё
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
