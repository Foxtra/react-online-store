const MIN_COUNT = 1;
const MAX_COUNT = 10;

interface QuantityPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export function QuantityPicker({ value, onChange }: QuantityPickerProps) {
  return (
    <p>
      Количество:{' '}
      <span className="btn-group btn-group-sm pl-2">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onChange(Math.max(MIN_COUNT, value - 1))}
        >
          -
        </button>
        <span className="btn btn-outline-primary">{value}</span>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onChange(Math.min(MAX_COUNT, value + 1))}
        >
          +
        </button>
      </span>
    </p>
  );
}
