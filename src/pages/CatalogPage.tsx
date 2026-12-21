import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CatalogSection } from '../components/CatalogSection';
import { fetchCatalogItemsThunk, fetchCategoriesThunk, resetCatalogFilters } from '../store/catalogSlice';
import { useAppDispatch } from '../store/hooks';

export function CatalogPage() {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  useEffect(() => {
    dispatch(resetCatalogFilters(query));
    dispatch(fetchCategoriesThunk());
    dispatch(fetchCatalogItemsThunk());
  }, [dispatch, query]);

  return <CatalogSection key={query} showSearch initialQuery={query} />;
}
