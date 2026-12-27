import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface CatalogSearchProps {
  initialQuery: string;
}

export function CatalogSearch({ initialQuery }: CatalogSearchProps) {
  const navigate = useNavigate();
  const [value, setValue] = useState(initialQuery);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();
    navigate(query ? `/catalog.html?q=${encodeURIComponent(query)}` : '/catalog.html');
  };

  return (
    <form className="catalog-search-form form-inline" onSubmit={handleSubmit}>
      <input
        className="form-control"
        placeholder="Поиск"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </form>
  );
}
