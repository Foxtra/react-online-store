import { useEffect } from 'react';
import { CatalogSection } from '../components/CatalogSection';
import { TopSales } from '../components/TopSales';
import { fetchCatalogItemsThunk, fetchCategoriesThunk, resetCatalogFilters } from '../store/catalogSlice';
import { useAppDispatch } from '../store/hooks';

export function HomePage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(resetCatalogFilters());
    dispatch(fetchCategoriesThunk());
    dispatch(fetchCatalogItemsThunk());
  }, [dispatch]);

  return (
    <>
      <TopSales />
      <CatalogSection />
    </>
  );
}
