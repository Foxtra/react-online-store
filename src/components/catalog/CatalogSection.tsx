import { useState } from 'react';
import { CatalogCategories } from './CatalogCategories';
import { CatalogItems } from './CatalogItems';
import { CatalogSearch } from './CatalogSearch';
import { ALL_CATEGORY } from './constants';

interface CatalogSectionProps {
  showSearch?: boolean;
  query?: string;
}

export function CatalogSection({ showSearch = false, query = '' }: CatalogSectionProps) {
  const [categoryId, setCategoryId] = useState(ALL_CATEGORY.id);

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>
      {showSearch ? <CatalogSearch initialQuery={query} /> : null}
      <CatalogCategories selectedId={categoryId} onSelect={setCategoryId} />
      <CatalogItems categoryId={categoryId} query={query} />
    </section>
  );
}
