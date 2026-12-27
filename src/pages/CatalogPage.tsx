import { useSearchParams } from 'react-router-dom';
import { CatalogSection } from '../components/catalog/CatalogSection';

export function CatalogPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  // key сбрасывает выбранную категорию и поле поиска при новом запросе.
  return <CatalogSection key={query} showSearch query={query} />;
}
