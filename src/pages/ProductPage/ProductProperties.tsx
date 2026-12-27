import type { Product } from '../../types';

interface ProductPropertiesProps {
  product: Product;
}

export function ProductProperties({ product }: ProductPropertiesProps) {
  const properties = [
    { label: 'Артикул', value: product.sku },
    { label: 'Производитель', value: product.manufacturer },
    { label: 'Цвет', value: product.color },
    { label: 'Материалы', value: product.material },
    { label: 'Сезон', value: product.season },
    { label: 'Повод', value: product.reason },
  ];

  return (
    <table className="table table-bordered">
      <tbody>
        {properties.map(({ label, value }) => (
          <tr key={label}>
            <td>{label}</td>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
